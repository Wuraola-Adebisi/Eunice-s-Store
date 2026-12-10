import { formatPrice } from "./products";
import { sendEmail } from "./emails";
import type { Order } from "./orders";
import type { StoreSettings } from "./settings";

/** Tells the shop owner a paid order has arrived, so it is never missed. Skipped quietly if email is not set up. */
export async function alertOwner(order: Order, settings: StoreSettings, siteUrl: string) {
  const where = order.deliveryType === "park" ? `Park: ${order.parkName}` : `Home: ${order.address}`;
  const lines = [
    `New paid order ${order.number}: ${formatPrice(order.totalKobo)}`,
    ...order.items.map((i) => `- ${i.name} x ${i.quantity}${Object.values(i.options).length ? ` (${Object.values(i.options).join(", ")})` : ""}`),
    `${order.name}, ${order.phone}, ${order.email}`,
    `${where}, ${[order.city, order.state].filter(Boolean).join(", ")}`,
    `Open the admin: ${siteUrl.replace(/\/$/, "")}/admin`,
  ];
  const html = lines.map((line) => `<p style="margin:0 0 8px;font-family:Arial,sans-serif">${line.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)}</p>`).join("");
  await sendEmail(settings.supportEmail, `New order ${order.number}`, html, lines.join("\n"));
}
