import { getSiteUrl } from "./site";
import { getAllProducts, getSettings, giftOf } from "./cms";
import { createBachsCheckout, fetchCheckoutPaid } from "./bachs";
import { sendOrderEmail } from "./emails";
import { sendPurchaseEvent } from "./meta-capi";
import { alertOwner } from "./owner-alert";
import { stockLimit, takeFromStock } from "./stock";
import { attachCheckout, createOrder, getOrderById, markPaid, type OrderItem } from "./orders";
import { priceCart, type DeliveryChoice } from "./pricing";
import { checkDiscount, redeemDiscount } from "./discounts";
import { captureCart, markCartsRecovered } from "./carts";
import { newOrderNumber } from "./codes";
import { secret } from "./db";
import { addVisit, cleanSource } from "./visits";
import { addBuyerToList } from "./email-automation";
import { afterPaidOrder, referralAllowedFor } from "./referrals";

export type CheckoutInput = {
  customer: { name: string; email: string; phone: string };
  delivery: { type: "home" | "park"; address?: string; city?: string; state?: string; notes?: string };
  items: { productId: string; quantity: number; options?: Record<string, string> }[];
  discountCode?: string;
  /** Sent by the browser. Used only when marketing is true. */
  tracking?: { marketing?: boolean; fbp?: string; fbc?: string };
  /** Where the buyer came from (a link, an ad or a referrer) and the product page they landed on. No personal data. */
  visit?: { source?: string; medium?: string; campaign?: string; landing?: string };
};

/** What the server sees about the buyer's connection. */
export type ClientInfo = { ip?: string; ua?: string };

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

/** Ad matching details, kept only when the buyer allowed marketing cookies. */
function trackingFrom(sent: CheckoutInput["tracking"], client: ClientInfo) {
  if (!sent?.marketing) return { consent: false, fbp: null, fbc: null, ip: null, ua: null };
  const text = (value: unknown, max: number) => (typeof value === "string" && value.trim() ? value.trim().slice(0, max) : null);
  return { consent: true, fbp: text(sent.fbp, 120), fbc: text(sent.fbc, 200), ip: text(client.ip, 64), ua: text(client.ua, 300) };
}

/** Keeps only short, plain words from the visit details the browser sent. */
function visitFrom(sent: CheckoutInput["visit"], productIds: string[]) {
  const word = (value: unknown, max: number) => (typeof value === "string" ? value.toLowerCase().replace(/[^a-z0-9._-]/g, "").slice(0, max) : "") || null;
  const landing = typeof sent?.landing === "string" && productIds.includes(sent.landing) ? sent.landing : null;
  return { source: word(sent?.source, 40), medium: word(sent?.medium, 40), campaign: word(sent?.campaign, 60), landing };
}

/** Validates the buyer's cart against live product data, prices it on the server and opens Bachs checkout. */
export async function startCheckout(input: CheckoutInput, client: ClientInfo = {}) {
  if (secret("STORE_CHECKOUT_ENABLED") !== "true") throw new HttpError(503, "Checkout is not open yet.");
  const [catalogue, settings] = await Promise.all([getAllProducts(), getSettings()]);
  const name = clean(input.customer?.name, 120);
  const email = clean(input.customer?.email, 254);
  const phone = clean(input.customer?.phone, 40);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || phone.replace(/\D/g, "").length < 7) throw new HttpError(400, "Enter your name, a valid email and a phone number.");

  const delivery: DeliveryChoice = { type: input.delivery?.type === "park" ? "park" : "home" };
  const address = clean(input.delivery?.address, 500).replace(/[.,\s]+$/, "");
  const city = clean(input.delivery?.city, 120);
  const state = clean(input.delivery?.state, 120);
  if (address.length < 5 || !city || !state) throw new HttpError(400, delivery.type === "park" ? "Enter the park name and address, city and state." : "Enter your street address, city and state.");

  const lines = (input.items ?? []).slice(0, 40).map((line) => {
    const product = catalogue.find((item) => item.id === line.productId);
    if (!product || product.availability === "outOfStock" || product.availability === "comingSoon") throw new HttpError(400, "An item in your cart is not available.");
    const quantity = Math.min(Math.max(Math.floor(Number(line.quantity)), 1), 99);
    if (quantity > stockLimit(product)) throw new HttpError(400, `Only ${stockLimit(product)} of ${product.name} left. Lower the quantity and try again.`);
    const options: Record<string, string> = {};
    for (const option of product.landing.options) {
      const chosen = line.options?.[option.name];
      if (!chosen || !option.values.includes(chosen)) throw new HttpError(400, `Choose a ${option.name.toLowerCase()} for ${product.name}.`);
      options[option.name] = chosen;
    }
    return { product, quantity, options };
  });
  if (!lines.length) throw new HttpError(400, "Your cart is empty.");

  let priced = priceCart(lines, settings, delivery, giftOf);
  if (clean(input.discountCode, 40)) {
    const check = await checkDiscount(input.discountCode, priced.subtotalKobo);
    if (!check.ok) throw new HttpError(400, check.message);
    const notAllowed = await referralAllowedFor(check.discount.code, email);
    if (notAllowed) throw new HttpError(400, notAllowed);
    priced = priceCart(lines, settings, delivery, giftOf, check.discount);
  }
  const items: OrderItem[] = priced.lines.map((line) => ({
    productId: line.product.id, name: line.product.name, image: line.product.image, options: line.options,
    quantity: line.quantity, freeUnits: line.freeUnits, unitKobo: line.product.priceKobo, totalKobo: line.totalKobo,
  }));
  const id = crypto.randomUUID();
  const number = newOrderNumber();
  await createOrder({
    id, number, email, name, phone, deliveryType: delivery.type, parkId: null, parkName: delivery.type === "park" ? address : null,
    address: delivery.type === "home" ? address : null, city, state,
    notes: clean(input.delivery?.notes, 500) || null, items, gifts: priced.gifts,
    subtotalKobo: priced.subtotalKobo, savingsKobo: priced.savingsKobo, discountCode: priced.discountCode, discountKobo: priced.discountKobo, deliveryFeeKobo: priced.deliveryFeeKobo, totalKobo: priced.totalKobo,
    tracking: trackingFrom(input.tracking, client), visit: visitFrom(input.visit, catalogue.map((p) => p.id)),
  });
  // Counts the payment page visit for each product, by where the buyer came from.
  const source = cleanSource(input.visit?.source);
  for (const line of priced.lines) await addVisit("checkout", line.product.id, source).catch(() => undefined);
  // Keep the cart on file so a reminder can go out if they leave the payment page. A failure here must never block payment.
  await captureCart(email, name, priced.lines.map((l) => ({ productId: l.product.id, quantity: l.quantity, options: l.options })), priced.totalKobo).catch((e) => console.error("Cart capture failed", e));
  const order = (await getOrderById(id))!;
  const checkout = await createBachsCheckout(order, getSiteUrl().toString().replace(/\/$/, ""));
  await attachCheckout(id, checkout.checkoutId);
  return { orderId: id, url: checkout.url };
}

/** Confirms payment with Bachs, then marks the order paid and sends the confirmation email once. */
export async function settleOrder(orderId: string) {
  let order = await getOrderById(orderId);
  if (!order) return null;
  if (order.status === "pending" && order.bachsCheckoutId) {
    const result = await fetchCheckoutPaid(order.bachsCheckoutId, order.totalKobo);
    if (result.paid && (await markPaid(order.id))) {
      order = (await getOrderById(order.id))!;
      await takeFromStock(order.items, order.number).catch((e) => console.error("Could not update stock", e));
      if (order.discountCode) await redeemDiscount(order.discountCode).catch((e) => console.error("Could not count discount use", e));
      await markCartsRecovered(order.email).catch((e) => console.error("Could not close cart", e));
      await addBuyerToList(order.email, order.name).catch((e) => console.error("Could not add buyer to the list", e));
      await afterPaidOrder(order).catch((e) => console.error("Referral step failed", e));
      const settings = await getSettings();
      await alertOwner(order, settings, getSiteUrl().toString()).catch((e) => console.error("Owner alert failed", e));
      await sendOrderEmail("confirmation", order, settings, getSiteUrl().toString()).catch((e) => console.error("Confirmation email failed", e));
      await sendPurchaseEvent(order, settings, getSiteUrl().toString()).catch((e) => console.error("Meta event failed", e));
    } else {
      order = (await getOrderById(order.id))!;
    }
  }
  return order;
}

export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}
