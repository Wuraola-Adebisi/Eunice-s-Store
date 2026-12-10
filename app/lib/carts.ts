import { getDb, nowIso } from "./db";
import { getAllProducts, getSettings } from "./cms";
import { checkDiscount, getDiscount } from "./discounts";
import { priceCart } from "./pricing";
import { sendEmail, renderCartEmail } from "./emails";
import { getSiteUrl } from "./site";
import { giftOf } from "./cms";

export type CartItem = { productId: string; quantity: number; options?: Record<string, string> };
export type SavedCart = {
  id: string; email: string; name: string; items: CartItem[]; totalKobo: number; token: string; status: "open" | "recovered" | "unsubscribed";
  remindersSent: number; lastReminderAt: string | null; createdAt: string; updatedAt: string;
};
type Row = Record<string, unknown>;

const fromRow = (row: Row): SavedCart => ({
  id: row.id as string, email: row.email as string, name: (row.name as string) ?? "", items: JSON.parse(row.items_json as string), totalKobo: row.total_kobo as number,
  token: row.token as string, status: row.status as SavedCart["status"], remindersSent: (row.reminders_sent as number) ?? 0,
  lastReminderAt: (row.last_reminder_at as string) ?? null, createdAt: row.created_at as string, updatedAt: row.updated_at as string,
});

const newToken = () => Array.from(crypto.getRandomValues(new Uint8Array(18)), (b) => b.toString(16).padStart(2, "0")).join("");
const HOUR = 3_600_000;
const MAX_AGE_DAYS = 7;

export const isEmail = (value: string) => /^\S+@\S+\.\S+$/.test(value) && value.length <= 254;

/** Saves or refreshes the open cart for an email address. Buyers who opted out are not stored. */
export async function captureCart(emailRaw: string, name: string, items: CartItem[], totalKobo: number) {
  const email = emailRaw.trim().toLowerCase();
  if (!isEmail(email) || !items.length) return;
  const db = getDb();
  const optedOut = await db.prepare("SELECT 1 AS x FROM email_optouts WHERE email = ?").bind(email).first();
  if (optedOut) return;
  const now = nowIso();
  const open = await db.prepare("SELECT id FROM abandoned_carts WHERE email = ? AND status = 'open' ORDER BY updated_at DESC LIMIT 1").bind(email).first<{ id: string }>();
  if (open) {
    // A changed cart restarts the reminder clock, so nobody is nagged about a cart they are still working on.
    await db.prepare("UPDATE abandoned_carts SET items_json = ?1, total_kobo = ?2, name = ?3, updated_at = ?4, reminders_sent = 0, last_reminder_at = NULL WHERE id = ?5")
      .bind(JSON.stringify(items), totalKobo, name.slice(0, 120), now, open.id).run();
  } else {
    await db.prepare("INSERT INTO abandoned_carts (id, email, name, items_json, total_kobo, token, status, created_at, updated_at) VALUES (?1,?2,?3,?4,?5,?6,'open',?7,?7)")
      .bind(crypto.randomUUID(), email, name.slice(0, 120), JSON.stringify(items), totalKobo, newToken(), now).run();
  }
}

export async function markCartsRecovered(emailRaw: string) {
  await getDb().prepare("UPDATE abandoned_carts SET status = 'recovered' WHERE email = ? AND status = 'open'").bind(emailRaw.trim().toLowerCase()).run();
}

export async function listCarts(limit = 200) {
  const { results } = await getDb().prepare("SELECT * FROM abandoned_carts ORDER BY updated_at DESC LIMIT ?").bind(limit).all<Row>();
  return results.map(fromRow);
}

export async function getCartByToken(token: string) {
  if (!/^[0-9a-f]{36}$/.test(token)) return null;
  const row = await getDb().prepare("SELECT * FROM abandoned_carts WHERE token = ?").bind(token).first<Row>();
  return row ? fromRow(row) : null;
}

export async function deleteCart(id: string) {
  await getDb().prepare("DELETE FROM abandoned_carts WHERE id = ?").bind(id).run();
}

/** Stops all reminder emails to this address. */
export async function unsubscribe(token: string) {
  const cart = await getCartByToken(token);
  if (!cart) return false;
  const db = getDb();
  await db.prepare("INSERT OR IGNORE INTO email_optouts (email, created_at) VALUES (?, ?)").bind(cart.email, nowIso()).run();
  await db.prepare("UPDATE abandoned_carts SET status = 'unsubscribed' WHERE email = ? AND status = 'open'").bind(cart.email).run();
  return true;
}

async function sendReminder(cart: SavedCart, number: 1 | 2) {
  const [products, settings] = await Promise.all([getAllProducts(), getSettings()]);
  const input = cart.items.flatMap((item) => {
    const product = products.find((p) => p.id === item.productId);
    return product ? [{ product, quantity: item.quantity, options: item.options }] : [];
  });
  if (!input.length) return false;
  const priced = priceCart(input, settings, { type: "home" }, giftOf);
  // The second reminder can carry a discount code you choose in the admin. It is left out if the code stopped being valid.
  let code: string | undefined;
  const wanted = settings.abandonedCarts.recoveryCode;
  if (number === 2 && wanted && (await checkDiscount(wanted, priced.subtotalKobo)).ok) code = (await getDiscount(wanted))?.code;
  const site = getSiteUrl().toString().replace(/\/$/, "");
  const email = renderCartEmail({ cart, priced, settings, siteUrl: site, number, code });
  const delivered = await sendEmail(cart.email, email.subject, email.html, email.text, { "List-Unsubscribe": `<${site}/unsubscribe?token=${cart.token}>` });
  if (!delivered) return false; // Not counted as sent, so it is tried again on the next run.
  await getDb().prepare("UPDATE abandoned_carts SET reminders_sent = reminders_sent + 1, last_reminder_at = ? WHERE id = ?").bind(nowIso(), cart.id).run();
  return true;
}

/** Sends the reminders that are due. Runs from the Cloudflare cron trigger, and from the admin "Send now" button. */
export async function sendDueReminders(now = new Date()) {
  const settings = await getSettings();
  const cfg = settings.abandonedCarts;
  const summary = { checked: 0, sent: 0, skipped: 0 };
  if (!cfg.enabled) return summary;
  const db = getDb();
  const oldest = new Date(now.getTime() - MAX_AGE_DAYS * 24 * HOUR).toISOString();
  const { results } = await db.prepare("SELECT * FROM abandoned_carts WHERE status = 'open' AND reminders_sent < 2 AND updated_at > ? ORDER BY updated_at ASC LIMIT 50").bind(oldest).all<Row>();
  for (const cart of results.map(fromRow)) {
    summary.checked++;
    const ageHours = (now.getTime() - new Date(cart.updatedAt).getTime()) / HOUR;
    const number = (cart.remindersSent + 1) as 1 | 2;
    const dueAfter = number === 1 ? cfg.firstAfterHours : cfg.secondAfterHours;
    if (ageHours < dueAfter) { summary.skipped++; continue; }
    const optedOut = await db.prepare("SELECT 1 AS x FROM email_optouts WHERE email = ?").bind(cart.email).first();
    const paid = await db.prepare("SELECT 1 AS x FROM orders WHERE email = ? AND status IN ('paid','shipped','delivered') AND paid_at > ?").bind(cart.email, cart.createdAt).first();
    if (optedOut || paid) { await db.prepare("UPDATE abandoned_carts SET status = ? WHERE id = ?").bind(optedOut ? "unsubscribed" : "recovered", cart.id).run(); summary.skipped++; continue; }
    try { const sent = await sendReminder(cart, number); if (sent) summary.sent++; else summary.skipped++; } catch (error) { console.error("Reminder failed", cart.id, error); summary.skipped++; }
  }
  return summary;
}

export async function sendReminderNow(id: string) {
  const row = await getDb().prepare("SELECT * FROM abandoned_carts WHERE id = ?").bind(id).first<Row>();
  if (!row) return false;
  const cart = fromRow(row);
  return sendReminder(cart, cart.remindersSent >= 1 ? 2 : 1);
}
