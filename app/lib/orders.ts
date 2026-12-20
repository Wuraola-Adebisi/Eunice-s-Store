import type { Gift } from "./pricing";
import { getDb, nowIso } from "./db";
import { MAX_CODE_ATTEMPTS, newDeliveryCode, safeEqual } from "./codes";

export type OrderItem = { productId: string; name: string; image: string; options: Record<string, string>; quantity: number; freeUnits: number; unitKobo: number; totalKobo: number };
export type OrderStatus = "pending" | "paid" | "shipped" | "delivered" | "cancelled";

export type Order = {
  id: string; number: string; status: OrderStatus; createdAt: string; paidAt: string | null; shippedAt: string | null; deliveredAt: string | null;
  email: string; name: string; phone: string;
  deliveryType: "home" | "park"; parkId: string | null; parkName: string | null; address: string | null; city: string | null; state: string | null; notes: string | null;
  items: OrderItem[]; gifts: Gift[];
  subtotalKobo: number; savingsKobo: number; discountCode: string | null; discountKobo: number; deliveryFeeKobo: number; totalKobo: number;
  bachsCheckoutId: string | null; deliveryCode: string | null; codeAttempts: number; adminNote: string | null;
  tracking: Tracking;
  /** Where the order came from: "website" for checkout, or the channel of a sale recorded in admin. */
  source: string;
  /** Where a website buyer came from and the product page they landed on. Empty for older orders and recorded sales. */
  visit: Visit;
};

type Visit = { source: string | null; medium: string | null; campaign: string | null; landing: string | null };

/** Ad matching details. Only filled in when the buyer allowed marketing cookies. */
type Tracking = { consent: boolean; fbp: string | null; fbc: string | null; ip: string | null; ua: string | null };

type Row = Record<string, unknown>;

function fromRow(row: Row): Order {
  return {
    id: row.id as string, number: row.number as string, status: row.status as OrderStatus, createdAt: row.created_at as string,
    paidAt: (row.paid_at as string) ?? null, shippedAt: (row.shipped_at as string) ?? null, deliveredAt: (row.delivered_at as string) ?? null,
    email: row.email as string, name: row.name as string, phone: row.phone as string,
    deliveryType: row.delivery_type as "home" | "park", parkId: (row.park_id as string) ?? null, parkName: (row.park_name as string) ?? null,
    address: (row.address as string) ?? null, city: (row.city as string) ?? null, state: (row.state as string) ?? null, notes: (row.notes as string) ?? null,
    items: JSON.parse(row.items_json as string), gifts: JSON.parse((row.gifts_json as string) || "[]"),
    subtotalKobo: row.subtotal_kobo as number, savingsKobo: row.savings_kobo as number, discountCode: (row.discount_code as string) ?? null, discountKobo: (row.discount_kobo as number) ?? 0, deliveryFeeKobo: row.delivery_fee_kobo as number, totalKobo: row.total_kobo as number,
    bachsCheckoutId: (row.bachs_checkout_id as string) ?? null, deliveryCode: (row.delivery_code as string) ?? null,
    codeAttempts: (row.code_attempts as number) ?? 0, adminNote: (row.admin_note as string) ?? null,
    tracking: { consent: row.marketing_consent === 1, fbp: (row.meta_fbp as string) ?? null, fbc: (row.meta_fbc as string) ?? null, ip: (row.client_ip as string) ?? null, ua: (row.client_ua as string) ?? null },
    source: (row.source as string) || "website",
    visit: { source: (row.visit_source as string) ?? null, medium: (row.visit_medium as string) ?? null, campaign: (row.visit_campaign as string) ?? null, landing: (row.landing_product as string) ?? null },
  };
}

export async function createOrder(order: Omit<Order, "status" | "createdAt" | "paidAt" | "shippedAt" | "deliveredAt" | "bachsCheckoutId" | "deliveryCode" | "codeAttempts" | "adminNote" | "source" | "visit"> & { source?: string; visit?: Visit }) {
  await getDb().prepare(
    `INSERT INTO orders (id, number, status, created_at, email, name, phone, delivery_type, park_id, park_name, address, city, state, notes,
      items_json, gifts_json, subtotal_kobo, savings_kobo, delivery_fee_kobo, total_kobo, discount_code, discount_kobo,
      marketing_consent, meta_fbp, meta_fbc, client_ip, client_ua, source,
      visit_source, visit_medium, visit_campaign, landing_product)
     VALUES (?1,?2,'pending',?3,?4,?5,?6,?7,?8,?9,?10,?11,?12,?13,?14,?15,?16,?17,?18,?19,?20,?21,?22,?23,?24,?25,?26,?27,?28,?29,?30,?31)`,
  ).bind(order.id, order.number, nowIso(), order.email, order.name, order.phone, order.deliveryType, order.parkId, order.parkName, order.address, order.city, order.state, order.notes,
    JSON.stringify(order.items), JSON.stringify(order.gifts), order.subtotalKobo, order.savingsKobo, order.deliveryFeeKobo, order.totalKobo, order.discountCode, order.discountKobo,
    order.tracking.consent ? 1 : 0, order.tracking.fbp, order.tracking.fbc, order.tracking.ip, order.tracking.ua, order.source ?? "website",
    order.visit?.source ?? null, order.visit?.medium ?? null, order.visit?.campaign ?? null, order.visit?.landing ?? null).run();
}

export async function attachCheckout(orderId: string, checkoutId: string) {
  await getDb().prepare("UPDATE orders SET bachs_checkout_id = ? WHERE id = ?").bind(checkoutId, orderId).run();
}

export async function getOrderById(id: string) {
  const row = await getDb().prepare("SELECT * FROM orders WHERE id = ?").bind(id).first<Row>();
  return row ? fromRow(row) : null;
}

export async function getOrderByCheckout(checkoutId: string) {
  const row = await getDb().prepare("SELECT * FROM orders WHERE bachs_checkout_id = ?").bind(checkoutId).first<Row>();
  return row ? fromRow(row) : null;
}

export async function getOrderByNumber(number: string) {
  const row = await getDb().prepare("SELECT * FROM orders WHERE number = ?").bind(number.trim().toUpperCase()).first<Row>();
  return row ? fromRow(row) : null;
}

export async function listOrders(limit = 200) {
  const { results } = await getDb().prepare("SELECT * FROM orders ORDER BY created_at DESC LIMIT ?").bind(limit).all<Row>();
  return results.map(fromRow);
}

/** Marks an order paid and creates its delivery code. Safe to call more than once. Returns true only the first time. */
export async function markPaid(orderId: string) {
  const result = await getDb()
    .prepare("UPDATE orders SET status = 'paid', paid_at = ?1, delivery_code = ?2 WHERE id = ?3 AND status = 'pending'")
    .bind(nowIso(), newDeliveryCode(), orderId).run();
  return (result.meta?.changes ?? 0) > 0;
}

export async function setStatus(orderId: string, status: OrderStatus) {
  const column = status === "shipped" ? "shipped_at" : status === "delivered" ? "delivered_at" : null;
  if (!column) {
    await getDb().prepare("UPDATE orders SET status = ?1 WHERE id = ?2").bind(status, orderId).run();
    return;
  }
  await getDb().prepare(`UPDATE orders SET status = ?1, ${column} = ?2 WHERE id = ?3`).bind(status, nowIso(), orderId).run();
}

/** Moves the payment time of a sale recorded by hand to the day it really happened. */
export async function setPaidAt(orderId: string, iso: string) {
  await getDb().prepare("UPDATE orders SET paid_at = ?1, created_at = ?1 WHERE id = ?2").bind(iso, orderId).run();
}

export async function setAdminNote(orderId: string, note: string) {
  await getDb().prepare("UPDATE orders SET admin_note = ? WHERE id = ?").bind(note.slice(0, 500), orderId).run();
}

export async function resetAttempts(orderId: string) {
  await getDb().prepare("UPDATE orders SET code_attempts = 0 WHERE id = ?").bind(orderId).run();
}

export type DeliverResult = { ok: true; order: Order } | { ok: false; reason: "not_found" | "not_ready" | "locked" | "wrong_code"; attemptsLeft?: number };

/** Confirms a delivery. The rider enters the order number and the 4-digit code the buyer holds. */
export async function confirmDelivery(number: string, code: string): Promise<DeliverResult> {
  const order = await getOrderByNumber(number);
  if (!order || !order.deliveryCode) return { ok: false, reason: "not_found" };
  if (order.status !== "paid" && order.status !== "shipped") return { ok: false, reason: "not_ready" };
  if (order.codeAttempts >= MAX_CODE_ATTEMPTS) return { ok: false, reason: "locked" };
  if (!safeEqual(order.deliveryCode, code.trim())) {
    await getDb().prepare("UPDATE orders SET code_attempts = code_attempts + 1 WHERE id = ?").bind(order.id).run();
    return { ok: false, reason: "wrong_code", attemptsLeft: Math.max(0, MAX_CODE_ATTEMPTS - order.codeAttempts - 1) };
  }
  await setStatus(order.id, "delivered");
  return { ok: true, order: { ...order, status: "delivered", deliveredAt: nowIso() } };
}

/** Remembers a webhook event so a repeat delivery is ignored. Returns false when it was already recorded. */
export async function recordWebhookEvent(eventId: string) {
  const result = await getDb().prepare("INSERT OR IGNORE INTO webhook_events (id, received_at) VALUES (?, ?)").bind(eventId, nowIso()).run();
  return (result.meta?.changes ?? 0) > 0;
}

/** Lets Bachs deliver an event again after our handler failed. */
export async function forgetWebhookEvent(eventId: string) {
  await getDb().prepare("DELETE FROM webhook_events WHERE id = ?").bind(eventId).run();
}

/** How many real orders (paid, shipped or delivered) must hold both items before we call them "Frequently bought together". */
export const BOUGHT_TOGETHER_MIN = 10;

/**
 * True only when every given extra has been bought in the same order as the product at least BOUGHT_TOGETHER_MIN times.
 * Any database problem counts as "not yet", so the page falls back to plain wording.
 */
export async function boughtTogether(productId: string, extraIds: string[]): Promise<boolean> {
  if (!extraIds.length) return false;
  try {
    const sql = `SELECT COUNT(*) AS n FROM orders o WHERE o.status IN ('paid', 'shipped', 'delivered')
      AND EXISTS (SELECT 1 FROM json_each(o.items_json) WHERE json_extract(value, '$.productId') = ?1)
      AND EXISTS (SELECT 1 FROM json_each(o.items_json) WHERE json_extract(value, '$.productId') = ?2)`;
    const db = getDb();
    const counts = await Promise.all(extraIds.map((id) => db.prepare(sql).bind(productId, id).first<{ n: number }>()));
    return counts.every((row) => (row?.n ?? 0) >= BOUGHT_TOGETHER_MIN);
  } catch {
    return false;
  }
}
