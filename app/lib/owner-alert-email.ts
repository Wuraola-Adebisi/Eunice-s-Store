import type { Order } from "./orders";
import { formatPrice } from "./products";
import { BLUE, BODY, DEEP, FONT, INK, LINE, MUTED, NEON, SOFT, abs, esc } from "./emails";

/** International digits for a WhatsApp link: 0803... becomes 234803... */
function whatsappDigits(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits.startsWith("0") ? `234${digits.slice(1)}` : digits;
}

const label = (text: string) => `<div style="margin:26px 0 8px;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:${MUTED}">${text}</div>`;
const button = (href: string, text: string, fill: string, ink: string) =>
  `<a href="${esc(href)}" style="display:inline-block;margin:6px 8px 0 0;padding:12px 22px;border-radius:999px;background:${fill};color:${ink};font-weight:800;font-size:14px;text-decoration:none">${text}</a>`;

/** The email the shop owner gets when an order is paid: who bought, what, where to, and the rider code. */
export function renderOwnerAlert(order: Order, siteUrl: string, brandName: string) {
  const site = siteUrl.replace(/\/$/, "");
  const who = order.deliveryType === "park" ? "park agent" : "rider";
  const place = [order.deliveryType === "park" ? order.parkName : order.address, order.city, order.state].filter(Boolean).join(", ");
  const paid = order.paidAt ? new Date(order.paidAt).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Lagos" }) : "";
  const chat = `https://wa.me/${whatsappDigits(order.phone)}?text=${encodeURIComponent(`Hi ${order.name.split(" ")[0]}, this is ${brandName}. Your order ${order.number} is confirmed and we are getting it ready.`)}`;

  const rows = order.items.map((item) => {
    const options = Object.values(item.options).join(" · ");
    const free = item.freeUnits > 0 ? ` · ${item.freeUnits} free` : "";
    return `<tr><td style="width:68px;padding:12px 0;border-bottom:1px solid ${LINE}"><img src="${esc(abs(siteUrl, item.image))}" width="56" height="56" alt="" style="display:block;width:56px;height:56px;object-fit:cover;border-radius:12px;background:${SOFT}"></td>
      <td style="padding:12px 10px;border-bottom:1px solid ${LINE};font-size:15px;color:${INK}"><strong>${esc(item.name)}</strong><div style="margin-top:2px;font-size:13px;color:${MUTED}">${esc(options)}${options ? " · " : ""}Qty ${item.quantity}${free}</div></td>
      <td style="padding:12px 0;border-bottom:1px solid ${LINE};text-align:right;font-size:15px;font-weight:700;color:${INK};white-space:nowrap">${formatPrice(item.totalKobo)}</td></tr>`;
  }).join("");

  const totals = [
    ["Subtotal", formatPrice(order.subtotalKobo)],
    ...(order.discountKobo > 0 ? [[`Discount${order.discountCode ? ` (${esc(order.discountCode)})` : ""}`, `-${formatPrice(order.discountKobo)}`]] : []),
    ["Delivery", order.deliveryFeeKobo === 0 ? "Free" : formatPrice(order.deliveryFeeKobo)],
  ].map(([name, value]) => `<tr><td style="padding:3px 0">${name}</td><td style="text-align:right">${value}</td></tr>`).join("");

  const html = `<!doctype html><html><body style="margin:0;background:#eef2fb;font-family:${FONT};color:${BODY}">
  <div style="display:none;max-height:0;overflow:hidden">${esc(order.name)} paid ${formatPrice(order.totalKobo)}. ${esc(place)}</div>
  <table role="presentation" width="100%" style="background:#eef2fb"><tr><td align="center" style="padding:24px 12px">
  <table role="presentation" width="100%" style="max-width:600px;background:#ffffff;border-radius:24px;overflow:hidden">
    <tr><td style="background:${DEEP};padding:18px 28px;color:#ffffff;font-size:14px;font-weight:700"><span style="color:${NEON}">New order</span> &middot; ${esc(order.number)}</td></tr>
    <tr><td style="background:${NEON};padding:30px 28px;color:${INK}">
      <div style="font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase">Paid${paid ? ` &middot; ${esc(paid)}` : ""}</div>
      <div style="margin-top:6px;font-size:44px;line-height:1.05;font-weight:900;letter-spacing:-.03em">${formatPrice(order.totalKobo)}</div>
      <div style="margin-top:6px;font-size:16px">from ${esc(order.name)}</div>
      <div style="margin-top:14px">${button(`${site}/admin`, "Open in admin", BLUE, "#ffffff")}</div>
    </td></tr>
    <tr><td style="padding:6px 28px 30px">
      ${label("Customer")}
      <div style="padding:16px 18px;border-radius:16px;background:${SOFT};font-size:15px;line-height:1.7;color:${BODY}">
        <strong style="color:${INK}">${esc(order.name)}</strong><br>
        <a href="tel:${esc(order.phone)}" style="color:${BLUE};font-weight:700">${esc(order.phone)}</a><br>
        <a href="mailto:${esc(order.email)}" style="color:${BLUE}">${esc(order.email)}</a>
        <div style="margin-top:8px">${button(chat, "Message on WhatsApp", DEEP, NEON)}</div>
      </div>
      ${label(order.deliveryType === "park" ? "Park pickup" : "Home delivery")}
      <div style="font-size:15px;line-height:1.6;color:${INK}">${esc(place)}</div>
      ${order.notes ? `<div style="margin-top:6px;font-size:14px;color:${MUTED}">Note from buyer: ${esc(order.notes)}</div>` : ""}
      ${label("Items")}
      <table role="presentation" width="100%">${rows}</table>
      ${order.gifts.length ? `<div style="margin-top:14px;padding:12px 14px;border-radius:12px;background:${NEON};color:${INK};font-size:14px"><strong>Pack the free gift:</strong> ${order.gifts.map((gift) => esc(gift.name)).join(", ")}</div>` : ""}
      <table role="presentation" width="100%" style="margin-top:14px;font-size:15px;color:${BODY}">${totals}
        <tr><td style="padding:10px 0 0;border-top:2px solid ${INK};font-size:18px;font-weight:900;color:${INK}">Total paid</td><td style="padding:10px 0 0;border-top:2px solid ${INK};text-align:right;font-size:18px;font-weight:900;color:${INK}">${formatPrice(order.totalKobo)}</td></tr>
      </table>
      ${order.deliveryCode ? `<div style="margin-top:26px;padding:20px;border-radius:18px;background:${BLUE};text-align:center;color:#ffffff"><div style="font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:${NEON}">Code for the ${who}</div><div style="margin-top:8px;font-size:40px;font-weight:900;letter-spacing:.3em;padding-left:.3em;color:#ffffff">${esc(order.deliveryCode)}</div><div style="margin-top:6px;font-size:13px;color:#dbe6ff">Give this to the ${who} so they can check it with the buyer.</div></div>` : ""}
      ${label("Next")}
      <div style="font-size:15px;line-height:1.6;color:${BODY}">Pack the order, then press <strong style="color:${INK}">Mark shipped</strong> on the order in the admin. The buyer gets an email when you do.</div>
    </td></tr>
  </table></td></tr></table></body></html>`;

  const text = [
    `New paid order ${order.number}: ${formatPrice(order.totalKobo)}`,
    ...order.items.map((i) => `- ${i.name} x ${i.quantity}${Object.values(i.options).length ? ` (${Object.values(i.options).join(", ")})` : ""}`),
    order.gifts.length ? `Gifts: ${order.gifts.map((g) => g.name).join(", ")}` : "",
    `${order.name}, ${order.phone}, ${order.email}`,
    `${order.deliveryType === "park" ? "Park" : "Home"}: ${place}`,
    order.deliveryCode ? `Code for the ${who}: ${order.deliveryCode}` : "",
    `Open the admin: ${site}/admin`,
  ].filter(Boolean).join("\n");
  return { subject: `New order ${order.number}: ${formatPrice(order.totalKobo)}`, html, text };
}
