import { getAllProducts, getSettings } from "./cms";
import { getDb, nowIso } from "./db";
import { inAudience, type Audience } from "./audiences";
import { lagosHour, lagosToday, nextSendTime } from "./email-templates";
import { listBuyers } from "./insights";
import { formatPrice, type StoreProduct } from "./products";
import { removeTag, sendToRecipients, subscribe, subscribedRecipients, type NewsletterDraft, type Recipient } from "./subscribers";

export type EmailJob = {
  id: string; kind: "newsletter" | "new-product"; subject: string; draft: NewsletterDraft; audience: Audience; sendAt: string;
  status: "scheduled" | "sending" | "sent" | "cancelled"; createdAt: string; sentAt: string | null; recipients: number; sent: number; failed: number;
};

type Row = Record<string, unknown>;
const DAY = 86_400_000;
/** Automatic emails that are not urgent only go out in daytime, Lagos time. */
const DAYTIME = [8, 21];

const fromRow = (row: Row): EmailJob => ({
  id: row.id as string, kind: row.kind as EmailJob["kind"], subject: row.subject as string, draft: JSON.parse(row.draft_json as string), audience: row.audience as string,
  sendAt: row.send_at as string, status: row.status as EmailJob["status"], createdAt: row.created_at as string, sentAt: (row.sent_at as string) ?? null,
  recipients: (row.recipients as number) ?? 0, sent: (row.sent as number) ?? 0, failed: (row.failed as number) ?? 0,
});

export async function listJobs(): Promise<EmailJob[]> {
  const { results } = await getDb().prepare("SELECT * FROM email_jobs ORDER BY CASE status WHEN 'scheduled' THEN 0 ELSE 1 END, send_at DESC LIMIT 60").all<Row>();
  return results.map(fromRow);
}

export async function scheduleJob(job: { kind: EmailJob["kind"]; draft: NewsletterDraft; audience: Audience; sendAt: string; ref?: string }) {
  await getDb().prepare("INSERT INTO email_jobs (id, kind, subject, draft_json, audience, send_at, status, ref, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, 'scheduled', ?7, ?8)")
    .bind(crypto.randomUUID(), job.kind, job.draft.subject.slice(0, 200), JSON.stringify(job.draft), job.audience.slice(0, 80), job.sendAt, job.ref ?? null, nowIso()).run();
}

export async function cancelJob(id: string) {
  await getDb().prepare("UPDATE email_jobs SET status = 'cancelled' WHERE id = ? AND status = 'scheduled'").bind(id).run();
}

/** Marks a one-off event. Returns false if it was already marked, so the caller can skip it. */
async function mark(key: string) {
  const result = await getDb().prepare("INSERT OR IGNORE INTO email_marks (key, at) VALUES (?, ?)").bind(key, nowIso()).run();
  return (result.meta?.changes ?? 0) > 0;
}

/** Leaves out anyone emailed in the last few days, so automatic emails never pile up on one person. */
const rested = (people: Recipient[], days: number, now = Date.now()) => people.filter((p) => !p.lastSentAt || now - new Date(p.lastSentAt).getTime() >= days * DAY);

/** Everyone on the list in this audience, right now. */
export async function audienceRecipients(audience: Audience) {
  const [people, buyers] = await Promise.all([subscribedRecipients(), listBuyers()]);
  return people.filter((p) => inAudience(p, audience, buyers));
}

/** A product email: its photo, name, price and a button to its page. */
export function productDraft(product: StoreProduct, kind: "new" | "restock"): NewsletterDraft {
  const price = formatPrice(product.priceKobo);
  return kind === "new"
    ? { subject: `New in: ${product.name}`, heading: `Something new, {name}.`, body: `We just added the ${product.name}${product.tagline ? `. ${product.tagline}` : ""}.\n\nIt is ${price}, with secure payment and a delivery code that keeps your parcel safe until it reaches you.`, image: product.image, buttonLabel: "Take a look", buttonLink: `/shop/${product.id}` }
    : { subject: `${product.name} is back in stock`, heading: "It is back, {name}.", body: `You asked us to tell you when the ${product.name} was back. It is in stock now at ${price}, and the last batch went quickly.`, image: product.image, buttonLabel: "Shop it now", buttonLink: `/shop/${product.id}` };
}

/** The email someone gets right after joining from the pop-up or the footer. */
export async function sendWelcome(email: string) {
  const settings = await getSettings();
  if (!settings.emails.welcome.enabled) return false;
  const person = (await subscribedRecipients()).find((p) => p.email === email.trim().toLowerCase());
  if (!person) return false;
  if (!(await getDb().prepare("UPDATE subscribers SET welcomed_at = ? WHERE id = ? AND welcomed_at IS NULL").bind(nowIso(), person.id).run()).meta?.changes) return false;
  const code = settings.emails.welcome.code.trim();
  const draft: NewsletterDraft = {
    subject: `Welcome to ${settings.brand.name}`,
    heading: "You are on the list, {name}.",
    body: [
      `Thank you for joining. You will hear from us when something new lands, when a sold-out favourite is back, and when we have an offer.`,
      code ? `Here is a small welcome gift: use the code ${code} at checkout on your first order.` : "",
      `How we work: you pay securely online, you get an email receipt and a 4-digit delivery code, and the rider only hands over your parcel when you give that code. We are registered with the Corporate Affairs Commission.`,
    ].filter(Boolean).join("\n\n"),
    buttonLabel: "Start shopping",
    buttonLink: "/shop",
  };
  await sendToRecipients([person], draft);
  return true;
}

/** Puts a buyer on the list, so "we miss you" and offer emails reach them. Anyone who unsubscribed stays off. */
export async function addBuyerToList(email: string, name: string) {
  if (!email) return;
  await subscribe(email, { name, source: "order" });
}

/** Sends scheduled emails whose time has come. Newsletters you scheduled go to everyone in the audience; automatic ones skip people emailed recently. */
async function sendDueJobs(minDays: number) {
  const db = getDb();
  const { results } = await db.prepare("SELECT * FROM email_jobs WHERE status = 'scheduled' AND send_at <= ? ORDER BY send_at LIMIT 5").bind(nowIso()).all<Row>();
  let sent = 0;
  for (const job of results.map(fromRow)) {
    const claimed = await db.prepare("UPDATE email_jobs SET status = 'sending' WHERE id = ? AND status = 'scheduled'").bind(job.id).run();
    if (!claimed.meta?.changes) continue;
    try {
      let people = await audienceRecipients(job.audience);
      if (job.kind !== "newsletter") people = rested(people, minDays);
      const result = await sendToRecipients(people, job.draft, job.kind === "newsletter" ? job.subject : `${job.subject} (automatic)`);
      await db.prepare("UPDATE email_jobs SET status = 'sent', sent_at = ?1, recipients = ?2, sent = ?3, failed = ?4 WHERE id = ?5").bind(nowIso(), result.recipients, result.sent, result.failed, job.id).run();
      sent += result.sent;
    } catch (error) {
      console.error("Scheduled email failed", job.id, error);
      await db.prepare("UPDATE email_jobs SET status = 'scheduled' WHERE id = ?").bind(job.id).run();
    }
  }
  return sent;
}

/** Emails each back-in-stock waiting list as soon as its product can be bought again, then clears that list. */
async function sendRestockAlerts() {
  const products = (await getAllProducts()).filter((p) => p.availability !== "outOfStock" && p.availability !== "comingSoon" && (typeof p.stock !== "number" || p.stock > 0));
  if (!products.length) return 0;
  const people = await subscribedRecipients();
  let sent = 0;
  for (const product of products) {
    const tag = `restock:${product.id}`;
    const waiting = people.filter((p) => p.tags.includes(tag));
    if (!waiting.length) continue;
    const result = await sendToRecipients(waiting, productDraft(product, "restock"), `${product.name} is back in stock (automatic)`);
    if (result.sent) await removeTag(waiting.map((p) => p.id), tag);
    sent += result.sent;
  }
  return sent;
}

/**
 * Queues news of each newly published product for the next send hour. You can cancel it in admin before then.
 * The first run only notes the products that already exist, so the current range is not announced as new.
 */
async function queueNewProducts(sendHour: number, enabled: boolean) {
  const products = (await getAllProducts()).filter((p) => p.image);
  const first = await mark("baseline:new-products");
  let queued = 0;
  for (const product of products) {
    // Products published while this is switched off are noted too, so switching it on later does not send old news.
    if (!(await mark(`new-product:${product.id}`)) || first || !enabled) continue;
    await scheduleJob({ kind: "new-product", draft: productDraft(product, "new"), audience: "all", sendAt: nextSendTime(sendHour), ref: product.id });
    queued += 1;
  }
  return queued;
}

/** "We miss you" for buyers who have not ordered in a while. Once a day at the send hour, and at most once every 120 days per person. */
async function sendWinBack(afterDays: number, code: string, minDays: number, brand: string) {
  if (!(await mark(`winback:${lagosToday()}`))) return 0;
  const now = Date.now();
  const people = rested(await audienceRecipients(`lapsed:${afterDays}`), minDays);
  const { results } = await getDb().prepare("SELECT id, winback_at FROM subscribers WHERE winback_at IS NOT NULL").all<Row>();
  const recent = new Set(results.filter((r) => now - new Date(r.winback_at as string).getTime() < 120 * DAY).map((r) => r.id as string));
  const due = people.filter((p) => !recent.has(p.id));
  if (!due.length) return 0;
  const draft: NewsletterDraft = {
    subject: "We have not seen you in a while, {name}",
    heading: "We miss you, {name}.",
    body: [
      `It has been a while since your last order from ${brand}, and we have added new things since then.`,
      code ? `If you would like to come back, use the code ${code} at checkout. It is our way of saying thank you.` : "",
      "If something did not go well last time, reply to this email and tell us. We read every reply.",
    ].filter(Boolean).join("\n\n"),
    buttonLabel: "See what is new",
    buttonLink: "/shop",
  };
  const result = await sendToRecipients(due, draft, "We miss you (automatic)");
  const db = getDb();
  const at = nowIso();
  if (result.sent) await db.batch(due.map((p) => db.prepare("UPDATE subscribers SET winback_at = ? WHERE id = ?").bind(at, p.id)));
  return result.sent;
}

/** Adds every past buyer to the list once, the first time this runs. */
async function addPastBuyers() {
  if (!(await mark("backfill:buyers"))) return 0;
  const { results } = await getDb().prepare("SELECT email, name FROM orders WHERE status IN ('paid', 'shipped', 'delivered') AND email != '' GROUP BY lower(email)").all<Row>();
  for (const row of results) await addBuyerToList(row.email as string, row.name as string).catch(() => undefined);
  return results.length;
}

/** Runs every 30 minutes from the cron job. Each part fails on its own without stopping the others. */
export async function runEmailAutomation(now = new Date()) {
  const settings = await getSettings();
  const e = settings.emails;
  const hour = lagosHour(now);
  const daytime = hour >= DAYTIME[0] && hour < DAYTIME[1];
  const safe = async (name: string, task: () => Promise<number>) => { try { return await task(); } catch (error) { console.error(`Email automation: ${name} failed`, error); return 0; } };
  return {
    buyersAdded: await safe("past buyers", addPastBuyers),
    scheduled: await safe("scheduled emails", () => sendDueJobs(e.minDaysBetween)),
    restock: e.restock.enabled && daytime ? await safe("restock", sendRestockAlerts) : 0,
    newProducts: await safe("new products", () => queueNewProducts(e.sendHour, e.newProducts.enabled)),
    winBack: e.winBack.enabled && hour === e.sendHour ? await safe("win-back", () => sendWinBack(e.winBack.afterDays, e.winBack.code.trim(), e.minDaysBetween, settings.brand.name)) : 0,
  };
}
