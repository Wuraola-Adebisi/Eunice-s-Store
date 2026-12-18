import { getDb } from "./db";
import type { OrderItem, OrderStatus } from "./orders";

/** A sold order, cut down to what the Insights tab needs. */
export type Sale = {
  id: string; number: string; status: OrderStatus; createdAt: string; paidAt: string | null;
  name: string; email: string; phone: string; city: string | null; state: string | null; deliveryType: "home" | "park";
  items: OrderItem[]; discountCode: string | null; discountKobo: number; savingsKobo: number; deliveryFeeKobo: number; totalKobo: number;
  /** "website", or the channel of a sale recorded in admin. */
  source: string;
  /** Where a website buyer came from, and the product page they landed on. */
  visitSource: string | null; visitCampaign: string | null; landing: string | null;
};

type Row = Record<string, unknown>;

/** Every paid, shipped or delivered order, newest first. Pending and cancelled orders are left out. */
export async function listSales(limit = 5000): Promise<Sale[]> {
  const { results } = await getDb().prepare(
    `SELECT id, number, status, created_at, paid_at, name, email, phone, city, state, delivery_type, items_json,
            discount_code, discount_kobo, savings_kobo, delivery_fee_kobo, total_kobo, source, visit_source, visit_campaign, landing_product
     FROM orders WHERE status IN ('paid', 'shipped', 'delivered') ORDER BY COALESCE(paid_at, created_at) DESC LIMIT ?`,
  ).bind(limit).all<Row>();
  return results.map((row) => ({
    id: row.id as string, number: row.number as string, status: row.status as OrderStatus,
    createdAt: row.created_at as string, paidAt: (row.paid_at as string) ?? null,
    name: row.name as string, email: row.email as string, phone: row.phone as string,
    city: (row.city as string) ?? null, state: (row.state as string) ?? null, deliveryType: row.delivery_type as "home" | "park",
    items: JSON.parse((row.items_json as string) || "[]"), discountCode: (row.discount_code as string) ?? null,
    discountKobo: (row.discount_kobo as number) ?? 0, savingsKobo: (row.savings_kobo as number) ?? 0,
    deliveryFeeKobo: (row.delivery_fee_kobo as number) ?? 0, totalKobo: row.total_kobo as number,
    source: (row.source as string) || "website",
    visitSource: (row.visit_source as string) ?? null, visitCampaign: (row.visit_campaign as string) ?? null, landing: (row.landing_product as string) ?? null,
  }));
}

/** Every buyer with an email, with how many orders, when they last ordered and what they bought. Keyed by lowercase email. */
export async function listBuyers(): Promise<Record<string, import("./audiences").BuyerSummary>> {
  const { results } = await getDb().prepare(
    "SELECT email, items_json, COALESCE(paid_at, created_at) AS at FROM orders WHERE status IN ('paid', 'shipped', 'delivered') AND email != '' ORDER BY at",
  ).all<Row>();
  const out: Record<string, import("./audiences").BuyerSummary> = {};
  for (const row of results) {
    const email = (row.email as string).trim().toLowerCase();
    const buyer = (out[email] ??= { orders: 0, lastOrderAt: row.at as string, products: [] });
    buyer.orders += 1;
    buyer.lastOrderAt = row.at as string;
    for (const item of JSON.parse((row.items_json as string) || "[]") as { productId: string }[]) if (!buyer.products.includes(item.productId)) buyer.products.push(item.productId);
  }
  return out;
}
