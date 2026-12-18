import { getDb, nowIso } from "./db";
import type { Review } from "./landing-content";
import { getOrderById, type Order } from "./orders";
import { getSettings } from "./cms";
import { getSiteUrl } from "./site";
import { renderReviewEmail, sendEmail } from "./emails";

type Row = Record<string, unknown>;
export type StoredReview = Review & { id: string; productId: string; orderId: string; status: "pending" | "approved" | "rejected"; createdAt: string };

const fromRow = (row: Row): StoredReview => ({
  id: row.id as string, orderId: row.order_id as string, productId: row.product_id as string, name: row.name as string,
  location: (row.location as string) || undefined, rating: row.rating as number, title: (row.title as string) || undefined, body: row.body as string,
  variant: (row.variant as string) || undefined, photos: JSON.parse((row.photos_json as string) || "[]"), date: (row.created_at as string).slice(0, 10),
  verified: true, status: row.status as StoredReview["status"], createdAt: row.created_at as string,
});

const newToken = () => Array.from(crypto.getRandomValues(new Uint8Array(18)), (b) => b.toString(16).padStart(2, "0")).join("");
const DAY = 86_400_000;

/** The private review link token for an order. Made once, then reused. */
export async function ensureReviewToken(orderId: string) {
  const db = getDb();
  const row = await db.prepare("SELECT review_token FROM orders WHERE id = ?").bind(orderId).first<{ review_token: string | null }>();
  if (!row) return null;
  if (row.review_token) return row.review_token;
  const token = newToken();
  await db.prepare("UPDATE orders SET review_token = ? WHERE id = ? AND review_token IS NULL").bind(token, orderId).run();
  return (await db.prepare("SELECT review_token FROM orders WHERE id = ?").bind(orderId).first<{ review_token: string }>())?.review_token ?? null;
}

/** The delivered order behind a review link, with the products not yet reviewed. */
export async function reviewableOrder(token: string) {
  if (!/^[0-9a-f]{36}$/.test(token)) return null;
  const row = await getDb().prepare("SELECT id FROM orders WHERE review_token = ? AND status = 'delivered'").bind(token).first<{ id: string }>();
  const order = row ? await getOrderById(row.id) : null;
  if (!order) return null;
  const { results } = await getDb().prepare("SELECT product_id FROM reviews WHERE order_id = ?").bind(order.id).all<{ product_id: string }>();
  const done = new Set(results.map((r) => r.product_id));
  const items = order.items.filter((item, i, all) => all.findIndex((x) => x.productId === item.productId) === i);
  return { order, todo: items.filter((item) => !done.has(item.productId)), done: items.filter((item) => done.has(item.productId)) };
}

export type NewReview = { token: string; productId: string; rating: number; title: string; body: string; displayName: string; photos: string[] };

export async function saveReview(input: NewReview): Promise<{ ok: true } | { ok: false; error: string }> {
  const found = await reviewableOrder(input.token);
  const item = found?.todo.find((entry) => entry.productId === input.productId);
  if (!found || !item) return { ok: false, error: "This review link is not valid, or you have already reviewed this item." };
  const rating = Math.round(input.rating);
  const body = input.body.trim().slice(0, 1200);
  if (rating < 1 || rating > 5 || body.length < 10) return { ok: false, error: "Choose a star rating and write at least a sentence." };
  const variant = Object.entries(item.options).map(([k, v]) => `${k}: ${v}`).join(", ");
  await getDb().prepare("INSERT INTO reviews (id, order_id, product_id, name, location, rating, title, body, variant, photos_json, status, created_at) VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9,?10,'pending',?11)")
    .bind(crypto.randomUUID(), found.order.id, item.productId, input.displayName.trim().slice(0, 40) || found.order.name.split(" ")[0], found.order.city ?? "", rating, input.title.trim().slice(0, 80), body, variant, JSON.stringify(input.photos.slice(0, 3)), nowIso()).run();
  return { ok: true };
}

export async function listReviews(status?: StoredReview["status"], limit = 200) {
  const db = getDb();
  const query = status ? db.prepare("SELECT * FROM reviews WHERE status = ? ORDER BY created_at DESC LIMIT ?").bind(status, limit) : db.prepare("SELECT * FROM reviews ORDER BY created_at DESC LIMIT ?").bind(limit);
  return (await query.all<Row>()).results.map(fromRow);
}

/** Approved reviews by product, for the storefront. Quietly empty if the table is not there yet. */
export async function approvedReviews(): Promise<Record<string, Review[]>> {
  try {
    const out: Record<string, Review[]> = {};
    for (const r of await listReviews("approved", 500)) (out[r.productId] ??= []).push({ name: r.name, location: r.location, rating: r.rating, title: r.title, body: r.body, variant: r.variant, photos: r.photos, date: r.date, verified: true });
    return out;
  } catch { return {}; }
}

export async function setReviewStatus(id: string, status: StoredReview["status"] | "delete") {
  const db = getDb();
  if (status === "delete") await db.prepare("DELETE FROM reviews WHERE id = ?").bind(id).run();
  else await db.prepare("UPDATE reviews SET status = ? WHERE id = ?").bind(status, id).run();
}

async function sendRequest(order: Order) {
  if (!order.email) return false;
  const [settings, token] = await Promise.all([getSettings(), ensureReviewToken(order.id)]);
  if (!token) return false;
  const site = getSiteUrl().toString().replace(/\/$/, "");
  const mail = renderReviewEmail(order, settings, site, token);
  const ok = await sendEmail(order.email, mail.subject, mail.html, mail.text);
  if (ok) await getDb().prepare("UPDATE orders SET review_requested_at = ? WHERE id = ?").bind(nowIso(), order.id).run();
  return ok;
}

/** Emails a review request to buyers whose order was delivered a few days ago. Runs from the same cron job as cart reminders. */
export async function sendDueReviewRequests(now = new Date()) {
  const summary = { checked: 0, sent: 0 };
  const settings = await getSettings();
  const cfg = settings.reviewRequests;
  if (!cfg.enabled) return summary;
  const due = new Date(now.getTime() - Math.max(1, cfg.afterDays) * DAY).toISOString();
  const recent = new Date(now.getTime() - 30 * DAY).toISOString();
  const { results } = await getDb().prepare("SELECT id FROM orders WHERE status = 'delivered' AND email != '' AND review_requested_at IS NULL AND delivered_at <= ? AND delivered_at > ? LIMIT 25").bind(due, recent).all<{ id: string }>();
  for (const { id } of results) {
    summary.checked++;
    const order = await getOrderById(id);
    try { if (order && (await sendRequest(order))) summary.sent++; } catch (error) { console.error("Review request failed", id, error); }
  }
  return summary;
}

export async function sendReviewRequestNow(orderId: string) {
  const order = await getOrderById(orderId);
  return order && order.status === "delivered" ? sendRequest(order) : false;
}
