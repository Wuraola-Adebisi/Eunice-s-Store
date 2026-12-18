import { getAdminProducts, getSettings, writeKey } from "./cms";
import { readKey } from "./content-store";
import { getDb, nowIso } from "./db";
import { sendEmail } from "./emails";
import type { OrderItem } from "./orders";
import { getSiteUrl } from "./site";
import { renderStockAlert } from "./stock-alert-email";

export { stockLimit } from "./stock-limits";

/** Why a stock count changed. Sales and returns come from orders, the rest from admin. */
export type StockReason = "sale" | "return" | "restock" | "count" | "damaged";

export type StockMovement = {
  id: number; productId: string; productName: string; change: number; stockAfter: number;
  reason: StockReason; note: string | null; orderNumber: string | null; createdAt: string;
};

/** A product's count fell to its warning level or ran out. */
export type StockWarning = { id: string; name: string; stock: number; lowStockAt: number };

/** The default warning level when a product does not set its own. */
export const DEFAULT_LOW_STOCK_AT = 5;
export const lowStockAt = (product: { lowStockAt?: number }) => (typeof product.lowStockAt === "number" && product.lowStockAt >= 0 ? Math.floor(product.lowStockAt) : DEFAULT_LOW_STOCK_AT);

type Change = { reason: StockReason; note?: string | null; orderNumber?: string | null };

/** The product as saved right now, read fresh so a change made a moment ago is not missed. */
async function freshProduct(id: string) {
  const base = (await getAdminProducts()).find((p) => p.id === id);
  if (!base) return null;
  const saved = (await readKey<Record<string, unknown>>(`product:${id}`)) ?? {};
  const stock = typeof saved.stock === "number" ? saved.stock : base.stock;
  return { saved, name: (typeof saved.name === "string" && saved.name) || base.name, stock, lowStockAt: lowStockAt({ lowStockAt: (saved.lowStockAt as number | undefined) ?? base.lowStockAt }) };
}

async function logMovement(productId: string, productName: string, change: number, stockAfter: number, info: Change) {
  await getDb().prepare(
    "INSERT INTO stock_movements (product_id, product_name, change, stock_after, reason, note, order_number, created_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)",
  ).bind(productId, productName, change, stockAfter, info.reason, info.note?.trim().slice(0, 300) || null, info.orderNumber ?? null, nowIso()).run();
}

/**
 * Moves one product's count to a new number and writes it in the stock log.
 * Products that do not count stock are left alone, unless startCounting is set.
 * Returns a warning when the count has just fallen to the product's warning level.
 */
async function applyStock(id: string, next: (current: number) => number, info: Change, startCounting = false): Promise<{ stock: number; warning: StockWarning | null } | null> {
  const product = await freshProduct(id);
  if (!product) return null;
  if (typeof product.stock !== "number" && !startCounting) return null;
  const before = typeof product.stock === "number" ? product.stock : 0;
  const after = Math.max(0, Math.floor(next(before)));
  await writeKey(`product:${id}`, { ...product.saved, stock: after });
  if (after !== before || typeof product.stock !== "number") await logMovement(id, product.name, after - before, after, info);
  const crossed = after < before && after <= product.lowStockAt && (before > product.lowStockAt || after === 0);
  return { stock: after, warning: crossed ? { id, name: product.name, stock: after, lowStockAt: product.lowStockAt } : null };
}

/** Emails the shop owner about products that are running low. Never throws. */
export async function sendStockWarnings(warnings: StockWarning[]) {
  if (!warnings.length) return;
  try {
    const settings = await getSettings();
    const mail = renderStockAlert(warnings, getSiteUrl().toString(), settings.brand.name);
    await sendEmail(settings.supportEmail, mail.subject, mail.html, mail.text);
  } catch (error) {
    console.error("Low stock email failed", error);
  }
}

const unitsByProduct = (items: OrderItem[]) => {
  const totals = new Map<string, number>();
  for (const item of items) totals.set(item.productId, (totals.get(item.productId) ?? 0) + item.quantity);
  return totals;
};

/**
 * Takes the units of a paid order off the shelf and logs each change. Called once per order, right after it is marked paid.
 * It reads and writes the saved product, so two orders paid in the same instant could in rare cases count one sale twice.
 * Any such drift shows in the stock log and is fixed with Correct count in admin.
 */
export async function takeFromStock(items: OrderItem[], orderNumber?: string) {
  const warnings: StockWarning[] = [];
  for (const [id, units] of unitsByProduct(items)) {
    const result = await applyStock(id, (n) => n - units, { reason: "sale", orderNumber });
    if (result?.warning) warnings.push(result.warning);
  }
  await sendStockWarnings(warnings);
}

/** Puts the units of a cancelled order back on the shelf. */
export async function returnToStock(items: OrderItem[], orderNumber: string) {
  for (const [id, units] of unitsByProduct(items)) await applyStock(id, (n) => n + units, { reason: "return", orderNumber, note: "Order cancelled" });
}

/** A change made in admin: new stock arrived, a recount, or units that were damaged or lost. */
export async function adjustStock(id: string, mode: "add" | "remove" | "set", units: number, reason: StockReason, note?: string) {
  const amount = Math.max(0, Math.floor(units));
  const result = await applyStock(id, (n) => (mode === "set" ? amount : mode === "add" ? n + amount : n - amount), { reason, note }, mode === "set");
  if (result?.warning) await sendStockWarnings([result.warning]);
  return result;
}

/**
 * Called when a product is saved from its admin page. If the count in the form is the one the page loaded with,
 * any sale made since then is kept. If it was changed, the new number counts as a recount and is logged.
 */
export async function stockFromProductSave(id: string, incoming: unknown, loadedWith: unknown): Promise<number | undefined> {
  const product = await freshProduct(id);
  const current = product?.stock;
  if (typeof incoming !== "number") return undefined;
  const wanted = Math.max(0, Math.floor(incoming));
  if (loadedWith === incoming && typeof current === "number") return current;
  if (product && wanted !== current) await logMovement(id, product.name, wanted - (current ?? 0), wanted, { reason: "count", note: "Changed on the product page" });
  return wanted;
}

type Row = Record<string, unknown>;

/** The newest stock changes first. */
export async function listMovements(limit = 500): Promise<StockMovement[]> {
  const { results } = await getDb().prepare("SELECT * FROM stock_movements ORDER BY id DESC LIMIT ?").bind(limit).all<Row>();
  return results.map((row) => ({
    id: row.id as number, productId: row.product_id as string, productName: row.product_name as string,
    change: row.change as number, stockAfter: row.stock_after as number, reason: row.reason as StockReason,
    note: (row.note as string) ?? null, orderNumber: (row.order_number as string) ?? null, createdAt: row.created_at as string,
  }));
}
