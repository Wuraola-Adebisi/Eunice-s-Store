import { getAdminProducts, getSettings } from "./cms";
import { newOrderNumber } from "./codes";
import { sendOrderEmail } from "./emails";
import { createOrder, getOrderById, markPaid, setPaidAt, setStatus, type OrderItem } from "./orders";
import { getSiteUrl } from "./site";
import { SALE_SOURCES } from "./sources";
import { takeFromStock } from "./stock";
import { addBuyerToList } from "./email-automation";

export type ManualSaleInput = {
  source?: string;
  customer?: { name?: string; phone?: string; email?: string };
  delivery?: { type?: string; address?: string; city?: string; state?: string };
  items?: { productId?: string; quantity?: number; unitKobo?: number; options?: Record<string, string> }[];
  deliveryFeeKobo?: number;
  discountKobo?: number;
  /** YYYY-MM-DD in Lagos. Empty means now. */
  paidOn?: string;
  delivered?: boolean;
  note?: string;
  emailReceipt?: boolean;
};

export class SaleError extends Error {}

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");
const kobo = (value: unknown) => Math.max(0, Math.round(Number(value) || 0));
const todayInLagos = () => new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" });

/**
 * Records a sale that was paid outside the website, for example over WhatsApp.
 * It becomes a normal paid order: it gets a number and a delivery code, takes units off stock and counts in Insights.
 * No Meta purchase event is sent and the owner alert is skipped, since you made the sale yourself.
 */
export async function recordManualSale(input: ManualSaleInput) {
  const source = SALE_SOURCES.some((s) => s.id === input.source) ? (input.source as string) : "other";
  const name = text(input.customer?.name, 120);
  const phone = text(input.customer?.phone, 40);
  const email = text(input.customer?.email, 254);
  if (!name) throw new SaleError("Add the customer's name.");
  if (phone.replace(/\D/g, "").length < 7) throw new SaleError("Add the customer's phone number. It is how repeat customers are matched.");
  if (email && !/^\S+@\S+\.\S+$/.test(email)) throw new SaleError("That email does not look right. Fix it or leave it empty.");

  const catalogue = await getAdminProducts();
  const lines = (input.items ?? []).filter((line) => line.productId).slice(0, 30);
  if (!lines.length) throw new SaleError("Add at least one product.");
  const wanted = new Map<string, number>();
  const items: OrderItem[] = lines.map((line) => {
    const product = catalogue.find((p) => p.id === line.productId);
    if (!product) throw new SaleError("One of the products no longer exists. Reload the page.");
    const quantity = Math.min(Math.max(Math.floor(Number(line.quantity) || 0), 1), 999);
    wanted.set(product.id, (wanted.get(product.id) ?? 0) + quantity);
    const unitKobo = line.unitKobo === undefined ? product.priceKobo : kobo(line.unitKobo);
    const options: Record<string, string> = {};
    for (const option of product.landing.options) {
      const chosen = line.options?.[option.name];
      if (chosen && option.values.includes(chosen)) options[option.name] = chosen;
    }
    return { productId: product.id, name: product.name, image: product.image, options, quantity, freeUnits: 0, unitKobo, totalKobo: unitKobo * quantity };
  });
  for (const [id, units] of wanted) {
    const product = catalogue.find((p) => p.id === id)!;
    if (typeof product.stock === "number" && units > product.stock) {
      throw new SaleError(`The count says only ${product.stock} of ${product.name} ${product.stock === 1 ? "is" : "are"} in stock. If you have more, add them in Stock first.`);
    }
  }

  const paidOn = /^\d{4}-\d{2}-\d{2}$/.test(input.paidOn ?? "") ? (input.paidOn as string) : "";
  if (paidOn && paidOn > todayInLagos()) throw new SaleError("The sale date cannot be in the future.");

  const subtotalKobo = items.reduce((sum, item) => sum + item.totalKobo, 0);
  const discountKobo = Math.min(kobo(input.discountKobo), subtotalKobo);
  const deliveryFeeKobo = kobo(input.deliveryFeeKobo);
  const park = input.delivery?.type === "park";
  const place = text(input.delivery?.address, 500);
  const id = crypto.randomUUID();
  const number = newOrderNumber();
  await createOrder({
    id, number, email, name, phone, deliveryType: park ? "park" : "home", parkId: null,
    parkName: park ? place || null : null, address: park ? null : place || null,
    city: text(input.delivery?.city, 120) || null, state: text(input.delivery?.state, 120) || null,
    notes: text(input.note, 500) || null, items, gifts: [],
    subtotalKobo, savingsKobo: 0, discountCode: null, discountKobo, deliveryFeeKobo, totalKobo: subtotalKobo - discountKobo + deliveryFeeKobo,
    tracking: { consent: false, fbp: null, fbc: null, ip: null, ua: null }, source,
  });
  await markPaid(id);
  // A past date is kept at midday Lagos time so it lands on the right day in Insights.
  if (paidOn && paidOn !== todayInLagos()) await setPaidAt(id, `${paidOn}T11:00:00.000Z`);
  if (input.delivered) await setStatus(id, "delivered");
  await takeFromStock(items, number);

  if (email) await addBuyerToList(email, name).catch(() => undefined);
  const order = (await getOrderById(id))!;
  let emailed = false;
  if (input.emailReceipt && email && !input.delivered) {
    emailed = await sendOrderEmail("confirmation", order, await getSettings(), getSiteUrl().toString()).catch(() => false);
  }
  return { order, emailed };
}
