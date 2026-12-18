import { getDb, nowIso } from "./db";
import { getSettings } from "./cms";
import { getSiteUrl } from "./site";
import { abs, BLUE, BODY, DEEP, esc, FONT, INK, logo as brandLogo, MUTED, NEON, sendBatch } from "./emails";
import { isEmail } from "./carts";

export type Subscriber = {
  id: string; email: string; name: string; source: string; tags: string[]; status: "subscribed" | "unsubscribed";
  createdAt: string; unsubscribedAt: string | null; lastSentAt: string | null;
};
export type Newsletter = { id: string; subject: string; recipients: number; sent: number; failed: number; createdAt: string };
/** What the admin writes. `body` is plain text: a blank line starts a new paragraph, and {name} becomes the first name. */
export type NewsletterDraft = { subject: string; heading?: string; body: string; image?: string; buttonLabel?: string; buttonLink?: string };

type Row = Record<string, unknown>;
const fromRow = (row: Row): Subscriber => ({
  id: row.id as string, email: row.email as string, name: (row.name as string) ?? "", source: row.source as string,
  tags: JSON.parse((row.tags as string) || "[]"), status: row.status as Subscriber["status"],
  createdAt: row.created_at as string, unsubscribedAt: (row.unsubscribed_at as string) ?? null, lastSentAt: (row.last_sent_at as string) ?? null,
});
const newToken = () => Array.from(crypto.getRandomValues(new Uint8Array(18)), (b) => b.toString(16).padStart(2, "0")).join("");
const cleanTag = (tag?: string) => (tag ?? "").trim().toLowerCase().replace(/[^a-z0-9:_-]/g, "").slice(0, 80);

/**
 * Adds an email to the list, or updates it. Someone who unsubscribed is only added back when they sign up
 * again themselves (a form), never by an import or a checkout box they ticked long ago.
 */
export async function subscribe(emailRaw: string, options: { name?: string; source: string; tag?: string; resubscribe?: boolean }) {
  const email = emailRaw.trim().toLowerCase();
  if (!isEmail(email)) return { ok: false as const, error: "Enter a valid email address." };
  const db = getDb();
  const tag = cleanTag(options.tag);
  const name = (options.name ?? "").trim().slice(0, 120);
  const existing = await db.prepare("SELECT * FROM subscribers WHERE email = ?").bind(email).first<Row>();
  if (!existing) {
    await db.prepare("INSERT INTO subscribers (id, email, name, source, tags, status, token, created_at) VALUES (?1, ?2, ?3, ?4, ?5, 'subscribed', ?6, ?7)")
      .bind(crypto.randomUUID(), email, name, options.source.slice(0, 40), JSON.stringify(tag ? [tag] : []), newToken(), nowIso()).run();
    return { ok: true as const, created: true };
  }
  const current = fromRow(existing);
  const tags = tag && !current.tags.includes(tag) ? [...current.tags, tag] : current.tags;
  const status = current.status === "unsubscribed" && options.resubscribe ? "subscribed" : current.status;
  await db.prepare("UPDATE subscribers SET tags = ?1, status = ?2, name = CASE WHEN name = '' THEN ?3 ELSE name END, unsubscribed_at = CASE WHEN ?2 = 'subscribed' THEN NULL ELSE unsubscribed_at END WHERE id = ?4")
    .bind(JSON.stringify(tags), status, name, current.id).run();
  return { ok: true as const, created: false };
}

export async function listSubscribers(): Promise<Subscriber[]> {
  const { results } = await getDb().prepare("SELECT * FROM subscribers ORDER BY created_at DESC LIMIT 5000").all<Row>();
  return results.map(fromRow);
}

export async function listNewsletters(): Promise<Newsletter[]> {
  const { results } = await getDb().prepare("SELECT * FROM newsletters ORDER BY created_at DESC LIMIT 50").all<Row>();
  return results.map((row) => ({ id: row.id as string, subject: row.subject as string, recipients: row.recipients as number, sent: row.sent as number, failed: row.failed as number, createdAt: row.created_at as string }));
}

export async function unsubscribeByToken(token: string) {
  const result = await getDb().prepare("UPDATE subscribers SET status = 'unsubscribed', unsubscribed_at = ?1 WHERE token = ?2").bind(nowIso(), token).run() as { meta?: { changes?: number } };
  return (result.meta?.changes ?? 0) > 0;
}

export async function setStatus(ids: string[], status: Subscriber["status"]) {
  const db = getDb();
  await db.batch(ids.map((id) => db.prepare("UPDATE subscribers SET status = ?1, unsubscribed_at = ?2 WHERE id = ?3").bind(status, status === "unsubscribed" ? nowIso() : null, id)));
}

export async function removeSubscribers(ids: string[]) {
  const db = getDb();
  await db.batch(ids.map((id) => db.prepare("DELETE FROM subscribers WHERE id = ?").bind(id)));
}

/** Removes one list tag (for example a back-in-stock list once the alert has gone out). */
export async function removeTag(ids: string[], tag: string) {
  const db = getDb();
  const rows = await Promise.all(ids.map((id) => db.prepare("SELECT id, tags FROM subscribers WHERE id = ?").bind(id).first<Row>()));
  await db.batch(rows.filter(Boolean).map((row) => {
    const tags = (JSON.parse((row!.tags as string) || "[]") as string[]).filter((t) => t !== tag);
    return db.prepare("UPDATE subscribers SET tags = ? WHERE id = ?").bind(JSON.stringify(tags), row!.id);
  }));
}

/** The newsletter in the store's email style, with a one-click unsubscribe link in the footer. */
export function renderNewsletter(draft: NewsletterDraft, recipient: { name: string; token: string; source?: string }, brand: { name: string; short: string; tag: string }, siteUrl: string) {
  const site = siteUrl.replace(/\/$/, "");
  const first = recipient.name.split(" ")[0] || "there";
  const fill = (text: string) => text.replace(/\{name\}/g, first);
  const unsubscribe = `${site}/unsubscribe?list=${recipient.token}`;
  const paragraphs = fill(draft.body).split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const logo = brandLogo(brand);
  const button = draft.buttonLabel?.trim() && draft.buttonLink?.trim()
    ? `<div style="margin-top:28px;text-align:center"><a href="${esc(abs(site, draft.buttonLink.trim()))}" style="display:inline-block;padding:16px 36px;border-radius:999px;background:${BLUE};color:#ffffff;font-weight:800;font-size:16px;text-decoration:none">${esc(draft.buttonLabel.trim())}</a></div>` : "";
  const image = draft.image ? `<tr><td><img src="${esc(abs(site, draft.image))}" width="600" alt="" style="display:block;width:100%;height:auto"></td></tr>` : "";
  const html = `<!doctype html><html><body style="margin:0;background:#eef2fb;font-family:${FONT};color:${BODY}">
  <table role="presentation" width="100%" style="background:#eef2fb"><tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="100%" style="max-width:600px;background:#ffffff;border-radius:24px;overflow:hidden">
      <tr><td style="padding:22px 28px">${logo}</td></tr>
      ${image}
      <tr><td style="padding:28px 28px 32px">
        ${draft.heading?.trim() ? `<div style="font-size:30px;line-height:1.15;font-weight:900;letter-spacing:-.03em;color:${INK};margin-bottom:16px">${esc(fill(draft.heading.trim()))}</div>` : ""}
        ${paragraphs.map((p) => `<p style="margin:0 0 14px;font-size:16px;line-height:1.6">${esc(p).replace(/\n/g, "<br>")}</p>`).join("")}
        ${button}
      </td></tr>
      <tr><td style="background:${DEEP};padding:22px 28px;font-size:13px;line-height:1.7;color:#c9d6f5">
        <strong style="color:${NEON}">${esc(brand.name)}</strong><br>
        ${recipient.source === "order" ? "You got this because you ordered from us." : "You got this because you joined our email list."} <a href="${esc(unsubscribe)}" style="color:#fff">Unsubscribe</a> &middot; <a href="${site}/privacy" style="color:#fff">Privacy</a>
      </td></tr>
    </table>
  </td></tr></table><p style="display:none;color:${MUTED}"></p></body></html>`;
  const text = [draft.heading ? fill(draft.heading) : "", ...paragraphs, button ? `${draft.buttonLabel}: ${abs(site, draft.buttonLink!.trim())}` : "", "", `Unsubscribe: ${unsubscribe}`].filter((line, i, all) => line || all[i - 1]).join("\n\n");
  return { html, text, unsubscribe };
}

export type Recipient = { id: string; email: string; name: string; token: string; source: string; tags: string[]; createdAt: string; status: string; lastSentAt: string | null };

/** Everyone still subscribed, with the token their unsubscribe link needs. */
export async function subscribedRecipients(): Promise<Recipient[]> {
  const { results } = await getDb().prepare("SELECT * FROM subscribers WHERE status = 'subscribed' LIMIT 20000").all<Row>();
  return results.map((row) => ({ ...fromRow(row), token: row.token as string }));
}

/**
 * Sends one email to each recipient, 100 at a time through Resend, and notes when each was last emailed.
 * With a label it is also written to the send history.
 */
export async function sendToRecipients(recipients: Recipient[], draft: NewsletterDraft, label?: string) {
  const db = getDb();
  const [settings, siteUrl] = [await getSettings(), getSiteUrl().toString()];
  let sent = 0;
  let failed = 0;
  for (let i = 0; i < recipients.length; i += 100) {
    const chunk = recipients.slice(i, i + 100);
    const emails = chunk.map((s) => {
      const { html, text, unsubscribe } = renderNewsletter(draft, s, settings.brand, siteUrl);
      return { to: s.email, subject: draft.subject.replace(/\{name\}/g, s.name.split(" ")[0] || "there"), html, text, headers: { "List-Unsubscribe": `<${unsubscribe}>` } };
    });
    if (await sendBatch(emails)) {
      sent += chunk.length;
      const now = nowIso();
      await db.batch(chunk.map((s) => db.prepare("UPDATE subscribers SET last_sent_at = ? WHERE id = ?").bind(now, s.id)));
    } else failed += chunk.length;
  }
  if (label !== undefined) {
    await db.prepare("INSERT INTO newsletters (id, subject, recipients, sent, failed, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6)")
      .bind(crypto.randomUUID(), (label || draft.subject).slice(0, 200), recipients.length, sent, failed, nowIso()).run();
  }
  return { recipients: recipients.length, sent, failed };
}

/** Sends a newsletter to the chosen subscribers (only those still subscribed) and records the send. */
export async function sendNewsletter(ids: string[], draft: NewsletterDraft) {
  const chosen = new Set(ids);
  return sendToRecipients((await subscribedRecipients()).filter((s) => chosen.has(s.id)), draft, draft.subject);
}

/** One copy to the store's own address, to check how it looks before sending to everyone. */
export async function sendTest(draft: NewsletterDraft) {
  const settings = await getSettings();
  const { html, text } = renderNewsletter(draft, { name: "Test", token: "test" }, settings.brand, getSiteUrl().toString());
  return sendBatch([{ to: settings.supportEmail, subject: `[Test] ${draft.subject}`, html, text }]);
}
