import type { Order } from "./orders";
import type { StoreSettings } from "./settings";
import { formatPrice } from "./products";
import { secret } from "./db";

const BLUE = "#1749b8";
const DEEP = "#0b2868";
const NEON = "#e3f56b";
const INK = "#0b2868";
const BODY = "#34406a";
const MUTED = "#6c7597";
const LINE = "#dfe5f4";
const SOFT = "#f3f7d4";
const FONT = "Inter, 'Segoe UI', Helvetica, Arial, sans-serif";

const esc = (value: string) => value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] as string);
const abs = (siteUrl: string, path: string) => (path.startsWith("http") ? path : siteUrl.replace(/\/$/, "") + path);

export type EmailKind = "confirmation" | "shipped" | "delivered";

const copy: Record<EmailKind, { subject: (n: string) => string; kicker: string; title: (name: string) => string; lead: string; step: number }> = {
  confirmation: { subject: (n) => `Order ${n} is confirmed. Your delivery code is inside`, kicker: "Order confirmed", title: (name) => `Thank you, ${name}.`, lead: "Payment received. We are getting your order ready. Keep the code below safe, you will need it when your order arrives.", step: 0 },
  shipped: { subject: (n) => `Order ${n} is on its way`, kicker: "On its way", title: (name) => `${name}, it has left us.`, lead: "Your order is on the road. Keep your delivery code ready and give it to the rider or park agent only when the order is in your hands.", step: 1 },
  delivered: { subject: (n) => `Order ${n} was delivered`, kicker: "Delivered", title: (name) => `Enjoy it, ${name}.`, lead: "Your code was confirmed and the order is marked as delivered. If anything is not right, reply to this email and we will sort it out.", step: 2 },
};

/** Three steps with numbered circles. Done steps are blue, the current one is blue with a lime ring, the rest are white. */
function tracker(step: number) {
  const labels = ["Paid", "On the way", "Delivered"];
  const cells = labels.map((label, index) => {
    const done = index < step;
    const now = index === step;
    const bg = done || now ? BLUE : "#ffffff";
    const fg = done || now ? "#ffffff" : MUTED;
    const ring = now ? `box-shadow:0 0 0 4px ${DEEP}22;` : "";
    return `<td align="center" style="width:33%;padding:0 2px"><div style="width:34px;height:34px;line-height:34px;border-radius:17px;background:${bg};color:${fg};font-weight:800;font-size:14px;border:2px solid ${BLUE};${ring}text-align:center;margin:0 auto">${done ? "&#10003;" : index + 1}</div><div style="margin-top:8px;font-size:12px;font-weight:${now ? 800 : 600};color:${INK}">${label}</div></td>`;
  });
  return `<table role="presentation" width="100%" style="margin-top:26px"><tr>${cells.join("")}</tr></table>`;
}

function codeBoxes(code: string) {
  const cells = code.split("").map((digit) => `<td style="padding:0 5px"><div style="width:58px;height:72px;line-height:72px;border-radius:14px;background:${NEON};color:${INK};font-size:40px;font-weight:900;text-align:center">${esc(digit)}</div></td>`).join("");
  return `<table role="presentation" align="center" style="margin:16px auto 0"><tr>${cells}</tr></table>`;
}

export function renderOrderEmail(kind: EmailKind, order: Order, settings: StoreSettings, siteUrl: string) {
  const c = copy[kind];
  const site = siteUrl.replace(/\/$/, "");
  const firstName = order.name.split(" ")[0] || "there";
  const lead = order.items[0];
  const who = order.deliveryType === "park" ? "park agent" : "rider";

  const hero = lead
    ? `<tr><td style="padding:0"><img src="${esc(abs(siteUrl, lead.image))}" width="600" alt="${esc(lead.name)}" style="display:block;width:100%;max-width:600px;height:auto;max-height:340px;object-fit:cover;background:${SOFT}"></td></tr>` : "";

  const items = order.items.map((item) => {
    const options = Object.entries(item.options).map(([key, value]) => `${esc(key.replace(/\s*\(.*\)/, ""))}: ${esc(value)}`).join(" · ");
    const free = item.freeUnits > 0 ? `<div style="margin-top:4px"><span style="display:inline-block;padding:2px 10px;border-radius:999px;background:${NEON};color:${INK};font-size:12px;font-weight:800">${item.freeUnits} free</span></div>` : "";
    return `<tr><td style="padding:14px 0;border-bottom:1px solid ${LINE};width:84px"><img src="${esc(abs(siteUrl, item.image))}" width="72" height="72" alt="" style="display:block;width:72px;height:72px;object-fit:cover;border-radius:14px;background:${SOFT}"></td>
      <td style="padding:14px 12px;border-bottom:1px solid ${LINE};font-size:15px;color:${INK}"><strong>${esc(item.name)}</strong><div style="font-size:13px;color:${MUTED};margin-top:2px">${options}${options ? " · " : ""}Qty ${item.quantity}</div>${free}</td>
      <td style="padding:14px 0;border-bottom:1px solid ${LINE};font-size:15px;font-weight:700;color:${INK};text-align:right;white-space:nowrap">${formatPrice(item.totalKobo)}</td></tr>`;
  }).join("");

  const gifts = order.gifts.length
    ? `<div style="margin-top:18px;padding:14px 16px;border-radius:14px;background:${NEON};color:${INK};font-size:14px"><strong>Free gift${order.gifts.length > 1 ? "s" : ""} in your parcel:</strong> ${order.gifts.map((gift) => esc(gift.name)).join(", ")}</div>` : "";

  const deliveryLine = order.deliveryType === "park"
    ? `<strong style="color:${INK}">Park pickup</strong><br>${esc(order.parkName ?? "")}${order.city ? `, ${esc(order.city)}` : ""}`
    : `<strong style="color:${INK}">Home delivery</strong><br>${esc(order.address ?? "")}<br>${esc([order.city, order.state].filter(Boolean).join(", "))}`;

  const code = order.deliveryCode && kind !== "delivered"
    ? `<tr><td style="padding:0 28px"><div style="margin-top:28px;padding:26px 20px;border-radius:20px;background:${BLUE};text-align:center;color:#fff">
        <div style="font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${NEON}">Your delivery code</div>
        ${codeBoxes(order.deliveryCode)}
        <div style="margin-top:16px;font-size:14px;line-height:1.55;color:#dbe6ff">Give this code to the ${who} <strong style="color:#fff">only when your order is in your hands</strong>. Never share it before that.</div></div></td></tr>` : "";

  const next = kind === "confirmation"
    ? ["We pack your order and send you a message when it leaves.", `Choose a time to be reachable. Your ${who} may call you.`, `When it arrives, check it, then give the ${who} your 4-digit code.`]
    : kind === "shipped"
      ? [`Keep your phone close. Your ${who} may call you.`, "Check your order when it arrives.", `Give the ${who} your 4-digit code once you are happy.`]
      : ["Keep the box until you are sure you love it.", `Not right? You have ${settings.returnDays} days to return it unused.`, "Tell us how it went by replying to this email."];
  const nextBlock = `<div style="margin-top:28px"><div style="font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:${MUTED}">What happens next</div>
    <table role="presentation" width="100%" style="margin-top:10px">${next.map((line, i) => `<tr><td style="width:36px;padding:6px 0;vertical-align:top"><div style="width:26px;height:26px;line-height:26px;border-radius:13px;background:${NEON};color:${INK};font-weight:900;font-size:13px;text-align:center">${i + 1}</div></td><td style="padding:6px 0;font-size:15px;line-height:1.5;color:${BODY}">${esc(line)}</td></tr>`).join("")}</table></div>`;

  const trackUrl = `${site}/track-order`;
  const html = `<!doctype html><html><body style="margin:0;background:#eef2fb;font-family:${FONT};color:${BODY}">
  <div style="display:none;max-height:0;overflow:hidden">${esc(c.lead)}</div>
  <table role="presentation" width="100%" style="background:#eef2fb"><tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="100%" style="max-width:600px;background:#ffffff;border-radius:24px;overflow:hidden">
      <tr><td style="padding:22px 28px"><table role="presentation" width="100%"><tr><td style="font-size:22px;font-weight:900;letter-spacing:-.03em;color:${BLUE}">Eunice's Store</td><td align="right" style="font-size:13px;font-weight:700;color:${MUTED}">Order ${esc(order.number)}</td></tr></table></td></tr>
      <tr><td style="background:${NEON};padding:34px 28px 30px;color:${INK}">
        <span style="display:inline-block;padding:5px 14px;border-radius:999px;background:${BLUE};color:#fff;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase">${c.kicker}</span>
        <div style="margin-top:14px;font-size:34px;line-height:1.08;font-weight:900;letter-spacing:-.03em;color:${INK}">${esc(c.title(firstName))}</div>
        <div style="margin-top:12px;font-size:16px;line-height:1.55;color:${INK}">${esc(c.lead)}</div>
        ${tracker(c.step)}
      </td></tr>
      ${hero}
      ${code}
      <tr><td style="padding:8px 28px 28px">
        <div style="margin-top:28px;font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:${MUTED}">Your order</div>
        <table role="presentation" width="100%" style="margin-top:6px">${items}</table>
        ${gifts}
        <table role="presentation" width="100%" style="margin-top:16px;font-size:15px;color:${BODY}">
          <tr><td style="padding:4px 0">Subtotal</td><td style="text-align:right">${formatPrice(order.subtotalKobo)}</td></tr>
          ${order.savingsKobo > 0 ? `<tr><td style="padding:4px 0;color:${BLUE};font-weight:800">You saved</td><td style="text-align:right;color:${BLUE};font-weight:800">${formatPrice(order.savingsKobo)}</td></tr>` : ""}
          <tr><td style="padding:4px 0">Delivery</td><td style="text-align:right">${order.deliveryFeeKobo === 0 ? "Free" : formatPrice(order.deliveryFeeKobo)}</td></tr>
          <tr><td style="padding:12px 0 0;font-size:19px;font-weight:900;color:${INK};border-top:2px solid ${INK}">Total paid</td><td style="padding:12px 0 0;text-align:right;font-size:19px;font-weight:900;color:${INK};border-top:2px solid ${INK}">${formatPrice(order.totalKobo)}</td></tr>
        </table>
        <div style="margin-top:24px;padding:16px 18px;border-radius:16px;background:${SOFT};font-size:14px;line-height:1.6;color:${BODY}">${deliveryLine}<div style="margin-top:8px;color:${MUTED}">Expected ${settings.deliveryDaysMin} to ${settings.deliveryDaysMax} working days from dispatch.</div></div>
        ${nextBlock}
        <div style="margin-top:30px;text-align:center"><a href="${esc(trackUrl)}" style="display:inline-block;padding:16px 34px;border-radius:999px;background:${BLUE};color:#ffffff;font-weight:800;font-size:16px;text-decoration:none">Track your order</a>
        <div style="margin-top:10px;font-size:13px;color:${MUTED}">Use order ${esc(order.number)} and this email address.</div></div>
      </td></tr>
      <tr><td style="background:${DEEP};padding:24px 28px;font-size:13px;line-height:1.7;color:#c9d6f5">
        <strong style="color:${NEON};font-size:15px">Eunice's Store</strong><br>
        ${esc(settings.cac.businessName)} &middot; ${esc(settings.cac.rcNumber)}<br>
        Questions? Reply to this email or write to <a href="mailto:${esc(settings.supportEmail)}" style="color:#fff">${esc(settings.supportEmail)}</a>.<br>
        <a href="${site}/returns" style="color:#fff">Returns</a> &middot; <a href="${site}/shipping" style="color:#fff">Delivery</a> &middot; <a href="${site}/faq" style="color:#fff">FAQs</a> &middot; <a href="${site}/privacy" style="color:#fff">Privacy</a>
      </td></tr>
    </table>
  </td></tr></table></body></html>`;
  const text = [c.title(firstName), c.lead, "", `Order ${order.number}`, ...order.items.map((i) => `- ${i.name} x ${i.quantity}: ${formatPrice(i.totalKobo)}`), `Total paid: ${formatPrice(order.totalKobo)}`, order.deliveryCode && kind !== "delivered" ? `Delivery code: ${order.deliveryCode} (give it to the ${who} only when your order is in your hands)` : "", `Track: ${trackUrl}`].filter(Boolean).join("\n");
  return { subject: c.subject(order.number), html, text };
}

/** Sends through Resend. Without a key it logs and skips, so checkout still works. */
export async function sendEmail(to: string, subject: string, html: string, text?: string) {
  const key = secret("RESEND_API_KEY");
  const from = secret("EMAIL_FROM") || "Eunice's Store <orders@example.com>";
  if (!key) {
    console.warn("RESEND_API_KEY is not set. Email not sent:", subject, to);
    return false;
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, subject, html, text }),
  });
  if (!response.ok) console.error("Email failed", response.status, await response.text());
  return response.ok;
}

export async function sendOrderEmail(kind: EmailKind, order: Order, settings: StoreSettings, siteUrl: string) {
  const { subject, html, text } = renderOrderEmail(kind, order, settings, siteUrl);
  return sendEmail(order.email, subject, html, text);
}
