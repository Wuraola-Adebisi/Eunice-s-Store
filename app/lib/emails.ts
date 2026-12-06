import type { Order } from "./orders";
import type { StoreSettings } from "./settings";
import { formatPrice } from "./products";
import { secret } from "./db";

const BLUE = "#1749b8";
const NEON = "#dcf84a";
const INK = "#101828";
const MUTED = "#6b7280";
const LINE = "#e5e7e4";
const FONT = "Inter, 'Segoe UI', Helvetica, Arial, sans-serif";

const esc = (value: string) => value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] as string);
const abs = (siteUrl: string, path: string) => (path.startsWith("http") ? path : siteUrl.replace(/\/$/, "") + path);

export type EmailKind = "confirmation" | "shipped" | "delivered";

const copy: Record<EmailKind, { subject: (n: string) => string; kicker: string; title: (name: string) => string; lead: string; step: number }> = {
  confirmation: { subject: (n) => `Your order ${n} is confirmed`, kicker: "Order confirmed", title: (name) => `Thank you, ${name}.`, lead: "We have your payment and we are getting your order ready. Keep your delivery code below. You will need it when your order arrives.", step: 0 },
  shipped: { subject: (n) => `Your order ${n} is on its way`, kicker: "On its way", title: (name) => `${name}, your order has left us.`, lead: "Your order is on its way. Keep your delivery code ready and give it to the rider or park agent only when you have your order in your hands.", step: 1 },
  delivered: { subject: (n) => `Your order ${n} was delivered`, kicker: "Delivered", title: (name) => `Enjoy it, ${name}.`, lead: "Your delivery code was confirmed and your order is marked as delivered. If anything is not right, reply to this email and we will help.", step: 2 },
};

function tracker(step: number) {
  const labels = ["Placed", "On its way", "Delivered"];
  const cells = labels.map((label, index) => {
    const on = index <= step;
    return `<td style="padding:0 4px;width:33%"><div style="height:6px;border-radius:6px;background:${on ? NEON : "rgba(255,255,255,.25)"}"></div><div style="margin-top:8px;font-size:12px;font-weight:${on ? 700 : 500};color:${on ? "#fff" : "rgba(255,255,255,.6)"}">${label}</div></td>`;
  });
  return `<table role="presentation" width="100%" style="margin-top:24px"><tr>${cells.join("")}</tr></table>`;
}

export function renderOrderEmail(kind: EmailKind, order: Order, settings: StoreSettings, siteUrl: string) {
  const c = copy[kind];
  const firstName = order.name.split(" ")[0] || "there";
  const items = order.items.map((item) => {
    const options = Object.entries(item.options).map(([key, value]) => `${esc(key)}: ${esc(value)}`).join(" · ");
    const free = item.freeUnits > 0 ? `<div style="font-size:13px;color:${BLUE};font-weight:700">${item.freeUnits} free</div>` : "";
    return `<tr><td style="padding:14px 0;border-bottom:1px solid ${LINE};width:84px"><img src="${esc(abs(siteUrl, item.image))}" width="72" height="72" alt="" style="display:block;width:72px;height:72px;object-fit:cover;border-radius:10px;background:#f6f6f4"></td>
      <td style="padding:14px 12px;border-bottom:1px solid ${LINE};font-size:15px;color:${INK}"><strong>${esc(item.name)}</strong><div style="font-size:13px;color:${MUTED}">${options}${options ? " · " : ""}Qty ${item.quantity}</div>${free}</td>
      <td style="padding:14px 0;border-bottom:1px solid ${LINE};font-size:15px;color:${INK};text-align:right;white-space:nowrap">${formatPrice(item.totalKobo)}</td></tr>`;
  }).join("");
  const gifts = order.gifts.length
    ? `<div style="margin-top:16px;padding:14px 16px;border-radius:12px;background:${NEON};color:${INK};font-size:14px"><strong>Free gift${order.gifts.length > 1 ? "s" : ""}:</strong> ${order.gifts.map((gift) => esc(gift.name)).join(", ")}</div>` : "";
  const deliveryLine = order.deliveryType === "park"
    ? `<strong>Park pickup</strong><br>${esc(order.parkName ?? "")}${order.city ? `, ${esc(order.city)}` : ""}`
    : `<strong>Home delivery</strong><br>${esc(order.address ?? "")}<br>${esc([order.city, order.state].filter(Boolean).join(", "))}`;
  const code = order.deliveryCode
    ? `<div style="margin-top:28px;padding:24px;border-radius:16px;background:${NEON};text-align:center;color:${INK}">
        <div style="font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase">Your delivery code</div>
        <div style="margin:10px 0;font-size:48px;font-weight:800;letter-spacing:.3em;padding-left:.3em">${esc(order.deliveryCode)}</div>
        <div style="font-size:14px;line-height:1.5">Give this code to the ${order.deliveryType === "park" ? "park agent" : "rider"} <strong>only when your order is in your hands</strong>. Never share it before that.</div></div>` : "";
  const trackUrl = `${siteUrl.replace(/\/$/, "")}/track-order?order=${encodeURIComponent(order.number)}`;
  const html = `<!doctype html><html><body style="margin:0;background:#f6f6f4;font-family:${FONT};color:${INK}">
  <div style="display:none;max-height:0;overflow:hidden">${esc(c.lead)}</div>
  <table role="presentation" width="100%" style="background:#f6f6f4"><tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="100%" style="max-width:600px;background:#fff;border-radius:20px;overflow:hidden">
      <tr><td style="padding:22px 28px;font-size:22px;font-weight:800;letter-spacing:-.03em;color:${INK}">Eunice's Store</td></tr>
      <tr><td style="background:${BLUE};padding:32px 28px;color:#fff">
        <div style="font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${NEON}">${c.kicker}</div>
        <div style="margin-top:10px;font-size:30px;line-height:1.15;font-weight:800;letter-spacing:-.02em">${esc(c.title(firstName))}</div>
        <div style="margin-top:12px;font-size:15px;line-height:1.55;color:rgba(255,255,255,.9)">${esc(c.lead)}</div>
        ${tracker(c.step)}
      </td></tr>
      <tr><td style="padding:8px 28px 28px">
        ${kind === "delivered" ? "" : code}
        <div style="margin-top:28px;font-size:13px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${MUTED}">Order ${esc(order.number)}</div>
        <table role="presentation" width="100%" style="margin-top:6px">${items}</table>
        ${gifts}
        <table role="presentation" width="100%" style="margin-top:16px;font-size:15px">
          <tr><td style="padding:4px 0;color:${MUTED}">Subtotal</td><td style="text-align:right">${formatPrice(order.subtotalKobo)}</td></tr>
          ${order.savingsKobo > 0 ? `<tr><td style="padding:4px 0;color:${BLUE};font-weight:700">You saved</td><td style="text-align:right;color:${BLUE};font-weight:700">${formatPrice(order.savingsKobo)}</td></tr>` : ""}
          <tr><td style="padding:4px 0;color:${MUTED}">Delivery</td><td style="text-align:right">${order.deliveryFeeKobo === 0 ? "Free" : formatPrice(order.deliveryFeeKobo)}</td></tr>
          <tr><td style="padding:10px 0 0;font-size:18px;font-weight:800;border-top:1px solid ${LINE}">Total</td><td style="padding:10px 0 0;text-align:right;font-size:18px;font-weight:800;border-top:1px solid ${LINE}">${formatPrice(order.totalKobo)}</td></tr>
        </table>
        <div style="margin-top:24px;padding:16px;border:1px solid ${LINE};border-radius:12px;font-size:14px;line-height:1.55">${deliveryLine}<div style="margin-top:8px;color:${MUTED}">Estimated arrival: ${settings.deliveryDaysMin} to ${settings.deliveryDaysMax} working days from dispatch.</div></div>
        <div style="margin-top:28px;text-align:center"><a href="${esc(trackUrl)}" style="display:inline-block;padding:14px 28px;border-radius:999px;background:${INK};color:#fff;font-weight:700;font-size:15px;text-decoration:none">Track your order</a></div>
      </td></tr>
      <tr><td style="padding:20px 28px;background:#f6f6f4;font-size:13px;line-height:1.6;color:${MUTED}">Questions? Reply to this email or write to ${esc(settings.supportEmail)}. You can return unused items in their original packaging within ${settings.returnDays} days of delivery.</td></tr>
    </table>
  </td></tr></table></body></html>`;
  return { subject: c.subject(order.number), html };
}

/** Sends through Resend. Without a key it logs and skips, so checkout still works. */
export async function sendEmail(to: string, subject: string, html: string) {
  const key = secret("RESEND_API_KEY");
  const from = secret("EMAIL_FROM") || "Eunice's Store <orders@example.com>";
  if (!key) {
    console.warn("RESEND_API_KEY is not set. Email not sent:", subject, to);
    return false;
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, subject, html }),
  });
  if (!response.ok) console.error("Email failed", response.status, await response.text());
  return response.ok;
}

export async function sendOrderEmail(kind: EmailKind, order: Order, settings: StoreSettings, siteUrl: string) {
  const { subject, html } = renderOrderEmail(kind, order, settings, siteUrl);
  return sendEmail(order.email, subject, html);
}
