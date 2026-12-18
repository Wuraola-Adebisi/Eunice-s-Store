import { getAllProducts, getSettings } from "./cms";
import { renderCartEmail, renderOrderEmail, type EmailKind } from "./emails";
import { priceCart } from "./pricing";
import { getSiteUrl } from "./site";
import type { Order } from "./orders";

const emailList = [
  { kind: "confirmation", name: "Order confirmed", when: "Sent to the customer as soon as payment goes through. Includes their delivery code." },
  { kind: "shipped", name: "On its way", when: "Sent when you press Mark shipped on an order." },
  { kind: "delivered", name: "Delivered", when: "Sent when you press Mark delivered, or when the rider code is confirmed on the site." },
  { kind: "reminder1", name: "Cart reminder 1", when: "Sent to someone who left their email at checkout and did not pay (first reminder)." },
  { kind: "reminder2", name: "Cart reminder 2", when: "The second reminder. It includes your recovery discount code if you set one in Settings." },
] as const;

type EmailPreviewKind = (typeof emailList)[number]["kind"];

/** Builds one email with sample details so you can see how it looks. */
export async function buildEmailPreview(kind: string) {
  const [products, settings] = await Promise.all([getAllProducts(), getSettings()]);
  const p = products[0];
  const site = getSiteUrl().toString();
  const k = emailList.some((e) => e.kind === kind) ? (kind as EmailPreviewKind) : "confirmation";
  if (k === "reminder1" || k === "reminder2") {
    const n = k === "reminder1" ? 1 : 2;
    return renderCartEmail({ cart: { id: "preview", email: "buyer@example.com", name: "Ada Okafor", items: [], totalKobo: p.priceKobo * 2, token: "0".repeat(36), status: "open", remindersSent: 0, lastReminderAt: null, createdAt: "", updatedAt: "" }, priced: priceCart([{ product: p, quantity: 2, options: {} }], settings, { type: "home" }), settings, siteUrl: site, number: n, code: n === 2 ? settings.abandonedCarts.recoveryCode || "WELCOME10" : undefined });
  }
  const order: Order = {
    id: "preview", number: "ES-4K7QM2", status: k === "delivered" ? "delivered" : k === "shipped" ? "shipped" : "paid", createdAt: new Date().toISOString(), paidAt: new Date().toISOString(), shippedAt: null, deliveredAt: null,
    email: "buyer@example.com", name: "Ada Okafor", phone: "08000000000", deliveryType: "home", parkId: null, parkName: null, address: "12 Sample Street", city: "Ibadan", state: "Oyo", notes: null,
    items: [{ productId: p.id, name: p.name, image: p.image, options: {}, quantity: 3, freeUnits: 1, unitKobo: p.priceKobo, totalKobo: p.priceKobo * 2 }], gifts: [],
    subtotalKobo: p.priceKobo * 3, savingsKobo: p.priceKobo, discountCode: null, discountKobo: 0, deliveryFeeKobo: 0, totalKobo: p.priceKobo * 2, bachsCheckoutId: null, deliveryCode: "4271", codeAttempts: 0, adminNote: null, tracking: { consent: false, fbp: null, fbc: null, ip: null, ua: null }, source: "website", visit: { source: null, medium: null, campaign: null, landing: null },
  };
  return renderOrderEmail(k as EmailKind, order, settings, site);
}
