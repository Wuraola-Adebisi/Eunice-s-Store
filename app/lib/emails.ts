import { splitBrandName } from "./brand-name";
import type { Order } from "./orders";
import type { StoreSettings } from "./settings";
import type { PricedCart } from "./pricing";
import type { SavedCart } from "./carts";
import { formatPrice } from "./products";
import { secret } from "./db";
import { giftLabel } from "./gift";

export const BLUE = "#1749b8";
export const DEEP = "#0b2868";
export const NEON = "#e3f56b";
export const INK = "#0b2868";
export const BODY = "#34406a";
export const MUTED = "#6c7597";
export const LINE = "#dfe5f4";
export const SOFT = "#f3f7d4";
export const FONT = "Inter, 'Segoe UI', Helvetica, Arial, sans-serif";

export const esc = (value: string) => value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] as string);
export const abs = (siteUrl: string, path: string) => (path.startsWith("http") ? path : siteUrl.replace(/\/$/, "") + path);

export type EmailKind = "confirmation" | "shipped" | "delivered";

const copy: Record<EmailKind, { subject: (n: string) => string; kicker: string; title: (name: string) => string; lead: string; step: number }> = {
  confirmation: { subject: (n) => `Order ${n} is confirmed. Your delivery code is inside`, kicker: "Order confirmed", title: (name) => `Thank you, ${name}.`, lead: "Payment received. We are getting your order ready. Your 4-digit delivery code is below. You will say it to the rider when your order arrives.", step: 0 },
  shipped: { subject: (n) => `Order ${n} is on its way`, kicker: "On its way", title: (name) => `${name}, it has left us.`, lead: "Your order is on the road. Keep your delivery code ready and say it to the rider or park agent when they arrive.", step: 1 },
  delivered: { subject: (n) => `Order ${n} was delivered`, kicker: "Delivered", title: (name) => `Enjoy it, ${name}.`, lead: "Your order was handed over and is marked as delivered. If anything is not right, reply to this email and we will sort it out.", step: 2 },
};

/** Three steps with numbered circles. Done steps are blue, the current one is blue with a lime ring, the rest are white. */
/** The wordmark in plain HTML, so it shows even when images are blocked. */
export const logo = (brand: StoreSettings["brand"]) => {
  const { pre, main } = splitBrandName(brand.name);
  const small = pre ? `<span style="display:inline-block;vertical-align:top;font-size:11px;font-weight:700;line-height:1;margin:3px 3px 0 0">${esc(pre)}</span>` : "";
  return `<span style="color:${DEEP}">${small}<span style="font-size:26px;font-weight:800;letter-spacing:-.035em;line-height:1">${esc(main)}</span></span>`;
};

function tracker(step: number, date: string) {
  const labels = ["Paid", "On the way", "Delivered"];
  const cells = labels.map((label, index) => {
    const reached = index <= step;
    return `<td style="width:33%;padding:0 3px;vertical-align:top"><div style="height:5px;border-radius:3px;background:${reached ? BLUE : LINE}"></div><div style="margin-top:8px;font-size:12px;font-weight:${index === step ? 800 : 600};color:${reached ? INK : MUTED};text-align:left">${label}</div>${index === step ? `<div style="font-size:12px;color:${MUTED};text-align:left">${esc(date)}</div>` : ""}</td>`;
  });
  return `<table role="presentation" width="100%" style="margin-top:26px"><tr>${cells.join("")}</tr></table>`;
}

function codeBoxes(code: string) {
  const cells = code.split("").map((digit) => `<td style="padding:0 3px 0 0"><div style="width:38px;height:50px;line-height:50px;border-radius:10px;background:${NEON};color:${INK};font-size:28px;font-weight:900;text-align:center">${esc(digit)}</div></td>`).join("");
  return `<table role="presentation" style="margin:10px 0 0"><tr>${cells}</tr></table>`;
}

export function renderOrderEmail(kind: EmailKind, order: Order, settings: StoreSettings, siteUrl: string) {
  const c = copy[kind];
  const site = siteUrl.replace(/\/$/, "");
  const firstName = order.name.split(" ")[0] || "there";
  const stepIso = kind === "delivered" ? order.deliveredAt : kind === "shipped" ? order.shippedAt : order.paidAt ?? order.createdAt;
  const stepDate = new Date(stepIso ?? order.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "Africa/Lagos" });
  const etaLine = `Expected ${settings.deliveryDaysMin} to ${settings.deliveryDaysMax} working days from dispatch.`;
  const who = order.deliveryType === "park" ? "park agent" : "rider";

  const items = order.items.map((item) => {
    const options = Object.entries(item.options).map(([key, value]) => `${esc(key.replace(/\s*\(.*\)/, ""))}: ${esc(value)}`).join(" · ");
    const free = item.freeUnits > 0 ? `<div style="margin-top:4px"><span style="display:inline-block;padding:2px 10px;border-radius:999px;background:${NEON};color:${INK};font-size:12px;font-weight:800">${item.freeUnits} free</span></div>` : "";
    return `<tr><td style="padding:14px 0;border-bottom:1px solid ${LINE};width:84px"><img src="${esc(abs(siteUrl, item.image))}" width="72" height="72" alt="" style="display:block;width:72px;height:72px;object-fit:cover;border-radius:14px;background:${SOFT}"></td>
      <td style="padding:14px 12px;border-bottom:1px solid ${LINE};font-size:15px;color:${INK}"><strong>${esc(item.name)}</strong><div style="font-size:13px;color:${MUTED};margin-top:2px">${options}${options ? " · " : ""}Qty ${item.quantity}</div>${free}</td>
      <td style="padding:14px 0;border-bottom:1px solid ${LINE};font-size:15px;font-weight:700;color:${INK};text-align:right;white-space:nowrap">${formatPrice(item.totalKobo)}</td></tr>`;
  }).join("");

  const gifts = order.gifts.length
    ? `<div style="margin-top:18px;padding:14px 16px;border-radius:14px;background:${NEON};color:${INK};font-size:14px"><strong>Free gift${order.gifts.length > 1 ? "s" : ""} in your parcel:</strong> ${order.gifts.map((gift) => esc(giftLabel(gift) ?? gift.name)).join(", ")}</div>` : "";

  const deliveryLine = order.deliveryType === "park"
    ? `<strong style="color:${INK}">Park pickup</strong><br>${esc(order.parkName ?? "")}<br>${esc([order.city, order.state].filter(Boolean).join(", "))}`
    : `<strong style="color:${INK}">Home delivery</strong><br>${esc(order.address ?? "")}<br>${esc([order.city, order.state].filter(Boolean).join(", "))}`;

  const code = order.deliveryCode && kind !== "delivered"
    ? `<div style="font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:${MUTED}">Delivery code</div>${codeBoxes(order.deliveryCode)}<div style="margin-top:8px;font-size:13px;line-height:1.5;color:${BODY}">Say it to the ${who} when your order arrives.</div>`
    : "";

  const next = kind === "confirmation"
    ? ["We pack your order and send you a message when it leaves.", `Keep your phone close. Your ${who} may call you.`, `When it arrives, say your 4-digit code to the ${who}.`]
    : kind === "shipped"
      ? [`Keep your phone close. Your ${who} may call you.`, "Check your order when it arrives.", `Say your 4-digit code to the ${who} so they know the parcel is yours.`]
      : ["Keep the box until you are sure you love it.", `Not right? You have ${settings.returnDays} days to return it unused.`, "Tell us how it went by replying to this email."];
  const nextBlock = `<div style="margin-top:28px"><div style="font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:${MUTED}">What happens next</div>
    <table role="presentation" width="100%" style="margin-top:10px">${next.map((line, i) => `<tr><td style="width:36px;padding:6px 0;vertical-align:top"><div style="width:26px;height:26px;line-height:26px;border-radius:13px;background:${NEON};color:${INK};font-weight:900;font-size:13px;text-align:center">${i + 1}</div></td><td style="padding:6px 0;font-size:15px;line-height:1.5;color:${BODY}">${esc(line)}</td></tr>`).join("")}</table></div>`;

  const trackUrl = `${site}/track-order?number=${encodeURIComponent(order.number)}`;
  const html = `<!doctype html><html><body style="margin:0;background:#eef2fb;font-family:${FONT};color:${BODY}">
  <div style="display:none;max-height:0;overflow:hidden">${esc(c.lead)}</div>
  <table role="presentation" width="100%" style="background:#eef2fb"><tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="100%" style="max-width:600px;background:#ffffff;border-radius:24px;overflow:hidden">
      <tr><td align="center" style="padding:30px 28px 0">${logo(settings.brand)}</td></tr>
      <tr><td align="center" style="padding:34px 28px 0">
        <span style="display:inline-block;padding:5px 14px;border-radius:999px;background:${NEON};color:${INK};font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase">${c.kicker}</span>
        <div style="margin-top:16px;font-size:34px;line-height:1.1;font-weight:900;letter-spacing:-.03em;color:${INK}">${esc(c.title(firstName))}</div>
        <div style="margin-top:12px;font-size:16px;line-height:1.55;color:${BODY}">${esc(c.lead)}</div>
        <div style="margin-top:10px;font-size:13px;font-weight:700;color:${MUTED}">Order ${esc(order.number)}</div>
      </td></tr>
      <tr><td style="padding:0 28px">${tracker(c.step, stepDate)}</td></tr>
      <tr><td style="padding:0 28px 32px">
        <div style="margin-top:28px;font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:${MUTED}">Your order</div>
        <table role="presentation" width="100%" style="margin-top:6px">${items}</table>
        ${gifts}
        <table role="presentation" width="100%" style="margin-top:16px;font-size:15px;color:${BODY}">
          <tr><td style="padding:4px 0">Subtotal</td><td style="text-align:right">${formatPrice(order.subtotalKobo)}</td></tr>
          ${order.savingsKobo > 0 ? `<tr><td style="padding:4px 0;color:${BLUE};font-weight:800">You saved</td><td style="text-align:right;color:${BLUE};font-weight:800">${formatPrice(order.savingsKobo)}</td></tr>` : ""}
          ${order.discountKobo > 0 ? `<tr><td style="padding:4px 0;color:${BLUE};font-weight:800">Discount${order.discountCode ? ` (${esc(order.discountCode)})` : ""}</td><td style="text-align:right;color:${BLUE};font-weight:800">-${formatPrice(order.discountKobo)}</td></tr>` : ""}
          <tr><td style="padding:4px 0">Delivery</td><td style="text-align:right">${order.deliveryFeeKobo === 0 ? "Free" : formatPrice(order.deliveryFeeKobo)}</td></tr>
          <tr><td style="padding:12px 0 0;font-size:19px;font-weight:900;color:${INK};border-top:2px solid ${INK}">Total paid</td><td style="padding:12px 0 0;text-align:right;font-size:19px;font-weight:900;color:${INK};border-top:2px solid ${INK}">${formatPrice(order.totalKobo)}</td></tr>
        </table>
        <table role="presentation" width="100%" style="margin-top:28px;border-top:1px solid ${LINE}"><tr>
          <td style="width:${code ? "50%" : "100%"};padding:20px 12px 0 0;vertical-align:top;font-size:14px;line-height:1.6;color:${BODY}"><div style="font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:${MUTED}">Delivering to</div><div style="margin-top:6px">${esc(order.name)}<br>${deliveryLine}<div style="margin-top:6px;color:${MUTED}">${esc(etaLine)}</div></div></td>
          ${code ? `<td style="width:50%;padding:20px 0 0 12px;vertical-align:top">${code}</td>` : ""}
        </tr></table>
        <table role="presentation" width="100%" style="margin-top:22px;border-top:1px solid ${LINE}"><tr><td style="padding:16px 0 0;font-size:14px;line-height:1.5;color:${BODY}"><strong style="color:${INK}">${settings.returnDays}-day return guarantee</strong><br>Not for you? Send it back within ${settings.returnDays} days of delivery.</td></tr></table>
        ${nextBlock}
        <div style="margin-top:30px;text-align:center"><a href="${esc(trackUrl)}" style="display:inline-block;padding:16px 34px;border-radius:999px;background:${BLUE};color:#ffffff;font-weight:800;font-size:16px;text-decoration:none">Track your order</a>
        <div style="margin-top:10px;font-size:13px;color:${MUTED}">Use order ${esc(order.number)} and this email address.</div></div>
      </td></tr>
      <tr><td align="center" style="padding:22px 28px 30px;border-top:1px solid ${LINE};font-size:13px;line-height:1.7;color:${MUTED}">
        ${helpLine(settings, `Hi, I have a question about order ${order.number}`, true)}<br>
        ${settings.cac.isPlaceholder ? "" : `${esc(settings.cac.businessName)} &middot; ${esc(settings.cac.rcNumber)}<br>`}
        <a href="${site}/returns" style="color:${MUTED}">Returns</a> &middot; <a href="${site}/shipping" style="color:${MUTED}">Delivery</a> &middot; <a href="${site}/faq" style="color:${MUTED}">FAQs</a> &middot; <a href="${site}/privacy" style="color:${MUTED}">Privacy</a>
      </td></tr>
    </table>
  </td></tr></table></body></html>`;
  const text = [c.title(firstName), c.lead, "", `Order ${order.number}`, ...order.items.map((i) => `- ${i.name} x ${i.quantity}: ${formatPrice(i.totalKobo)}`), `Total paid: ${formatPrice(order.totalKobo)}`, order.deliveryCode && kind !== "delivered" ? `Delivery code: ${order.deliveryCode} (say it to the ${who} when your order arrives)` : "", `Track: ${trackUrl}`].filter(Boolean).join("\n");
  return { subject: c.subject(order.number), html, text };
}

/** The help line in the footer of every email: WhatsApp first, because buyers want a quick answer. */
function helpLine(settings: StoreSettings, message: string, light = false) {
  const wa = settings.whatsappNumber.replace(/\D/g, "");
  const mail = `<a href="mailto:${esc(settings.supportEmail)}" style="color:${light ? BLUE : "#fff"}">${esc(settings.supportEmail)}</a>`;
  return wa
    ? `Questions? <a href="https://wa.me/${wa}?text=${encodeURIComponent(message)}" style="color:${light ? BLUE : NEON};font-weight:800">Chat with us on WhatsApp</a> or write to ${mail}.`
    : `Questions? Reply to this email or write to ${mail}.`;
}

/** Sends through Resend. Without a key it logs and skips, so checkout still works. */
export async function sendEmail(to: string, subject: string, html: string, text?: string, headers?: Record<string, string>) {
  const key = secret("RESEND_API_KEY");
  const from = secret("EMAIL_FROM") || "Store <orders@example.com>";
  if (!key) {
    console.warn("RESEND_API_KEY is not set. Email not sent:", subject, to);
    return false;
  }
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to, subject, html, text, ...(headers ? { headers } : {}) }),
  });
  if (!response.ok) console.error("Email failed", response.status, await response.text());
  return response.ok;
}

/** Sends up to 100 different emails in one request through Resend's batch endpoint. */
export async function sendBatch(emails: { to: string; subject: string; html: string; text?: string; headers?: Record<string, string> }[]) {
  const key = secret("RESEND_API_KEY");
  const from = secret("EMAIL_FROM") || "Store <orders@example.com>";
  if (!key) {
    console.warn("RESEND_API_KEY is not set. Batch not sent:", emails.length);
    return false;
  }
  const response = await fetch("https://api.resend.com/emails/batch", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(emails.slice(0, 100).map((email) => ({ from, ...email }))),
  });
  if (!response.ok) console.error("Batch email failed", response.status, await response.text());
  return response.ok;
}

export async function sendOrderEmail(kind: EmailKind, order: Order, settings: StoreSettings, siteUrl: string) {
  // Sales recorded by hand may have no email.
  if (!order.email) return false;
  const { subject, html, text } = renderOrderEmail(kind, order, settings, siteUrl);
  return sendEmail(order.email, subject, html, text);
}

type CartEmailInput = { cart: SavedCart; priced: PricedCart; settings: StoreSettings; siteUrl: string; number: 1 | 2; code?: string };

/** The reminder sent when someone left without paying. The second one can carry a discount code. */
export function renderCartEmail({ cart, priced, settings, siteUrl, number, code }: CartEmailInput) {
  const site = siteUrl.replace(/\/$/, "");
  const firstName = (cart.name || "").split(" ")[0] || "there";
  const link = `${site}/cart/recover?token=${cart.token}${code ? `&code=${encodeURIComponent(code)}` : ""}`;
  const unsubscribe = `${site}/unsubscribe?token=${cart.token}`;
  const title = number === 1 ? `${firstName}, you left something behind.` : `Still thinking it over, ${firstName}?`;
  const lead = number === 1
    ? "Your cart is saved and ready. Finish in a minute, and delivery is on us."
    : code ? "Here is a little something to help you decide. Your cart is still saved." : "Your cart is still saved, and your items are still in stock.";
  const lines = priced.lines.map((line) => {
    const options = Object.values(line.options).join(" · ");
    return `<tr><td style="padding:14px 0;border-bottom:1px solid ${LINE};width:84px"><img src="${esc(abs(siteUrl, line.product.image))}" width="72" height="72" alt="" style="display:block;width:72px;height:72px;object-fit:cover;border-radius:14px;background:${SOFT}"></td>
      <td style="padding:14px 12px;border-bottom:1px solid ${LINE};font-size:15px;color:${INK}"><strong>${esc(line.product.name)}</strong><div style="font-size:13px;color:${MUTED};margin-top:2px">${esc(options)}${options ? " · " : ""}Qty ${line.quantity}</div></td>
      <td style="padding:14px 0;border-bottom:1px solid ${LINE};font-size:15px;font-weight:700;color:${INK};text-align:right;white-space:nowrap">${formatPrice(line.totalKobo)}</td></tr>`;
  }).join("");
  const offer = priced.freeDelivery ? "Free delivery on every order" : `Delivery ${settings.deliveryDaysMin} to ${settings.deliveryDaysMax} working days`;
  const codeBlock = code ? `<div style="margin-top:22px;padding:20px;border-radius:18px;background:${BLUE};text-align:center;color:#fff"><div style="font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${NEON}">Your discount code</div><div style="margin-top:8px;font-size:30px;font-weight:900;letter-spacing:.08em;color:${NEON}">${esc(code)}</div><div style="margin-top:6px;font-size:14px;color:#dbe6ff">It is added for you when you open your cart.</div></div>` : "";
  const html = `<!doctype html><html><body style="margin:0;background:#eef2fb;font-family:${FONT};color:${BODY}">
  <div style="display:none;max-height:0;overflow:hidden">${esc(lead)}</div>
  <table role="presentation" width="100%" style="background:#eef2fb"><tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="100%" style="max-width:600px;background:#ffffff;border-radius:24px;overflow:hidden">
      <tr><td style="padding:22px 28px">${logo(settings.brand)}</td></tr>
      <tr><td style="background:${NEON};padding:32px 28px;color:${INK}"><div style="font-size:32px;line-height:1.1;font-weight:900;letter-spacing:-.03em">${esc(title)}</div><div style="margin-top:12px;font-size:16px;line-height:1.55">${esc(lead)}</div></td></tr>
      <tr><td style="padding:8px 28px 28px">
        <table role="presentation" width="100%" style="margin-top:12px">${lines}</table>
        <table role="presentation" width="100%" style="margin-top:14px;font-size:17px;font-weight:900;color:${INK}"><tr><td>Total</td><td style="text-align:right">${formatPrice(priced.subtotalKobo)}</td></tr></table>
        <div style="margin-top:6px;font-size:13px;color:${MUTED}">${esc(offer)}</div>
        ${codeBlock}
        <div style="margin-top:28px;text-align:center"><a href="${esc(link)}" style="display:inline-block;padding:16px 36px;border-radius:999px;background:${BLUE};color:#ffffff;font-weight:800;font-size:16px;text-decoration:none">Complete my order</a></div>
        
      </td></tr>
      <tr><td style="background:${DEEP};padding:22px 28px;font-size:13px;line-height:1.7;color:#c9d6f5">
        <strong style="color:${NEON}">${esc(settings.brand.name)}</strong><br>
        ${helpLine(settings, "Hi, I have a question about my cart")}<br>
        You got this because you started an order with this email address. <a href="${esc(unsubscribe)}" style="color:#fff">Stop these reminders</a> &middot; <a href="${site}/privacy" style="color:#fff">Privacy</a>
      </td></tr>
    </table>
  </td></tr></table></body></html>`;
  const text = [title, lead, "", ...priced.lines.map((l) => `- ${l.product.name} x ${l.quantity}: ${formatPrice(l.totalKobo)}`), `Total: ${formatPrice(priced.subtotalKobo)}`, code ? `Discount code: ${code}` : "", `Complete your order: ${link}`, `Stop these reminders: ${unsubscribe}`].filter(Boolean).join("\n");
  return { subject: number === 1 ? "You left something in your cart" : code ? `A little something for your cart (${code})` : "Your cart is still waiting", html, text };
}


/** The review request sent a few days after delivery. Any rating is welcome, and the thank-you code does not depend on it. */
export function renderReviewEmail(order: Order, settings: StoreSettings, siteUrl: string, token: string) {
  const site = siteUrl.replace(/\/$/, "");
  const firstName = order.name.split(" ")[0] || "there";
  const link = `${site}/review?token=${token}`;
  const first = order.items[0];
  const code = settings.reviewRequests.thanksCode;
  const subject = `How is your ${first ? first.name.toLowerCase() : "order"}, ${firstName}?`;
  const lead = "It takes a minute, and your honest words help the next person decide. Photos are welcome.";
  const items = order.items.slice(0, 3).map((item) => `<td align="center" style="padding:0 6px"><img src="${esc(abs(siteUrl, item.image))}" width="84" height="84" alt="" style="display:block;width:84px;height:84px;object-fit:cover;border-radius:16px;background:${SOFT}"><div style="margin-top:6px;font-size:12px;color:${MUTED};max-width:96px">${esc(item.name)}</div></td>`).join("");
  const stars = [1, 2, 3, 4, 5].map((n) => `<a href="${esc(link)}&rating=${n}" style="text-decoration:none;font-size:34px;color:#f0a500;padding:0 3px">&#9733;</a>`).join("");
  const html = `<!doctype html><html><body style="margin:0;background:#eef2fb;font-family:${FONT};color:${BODY}">
  <div style="display:none;max-height:0;overflow:hidden">${esc(lead)}</div>
  <table role="presentation" width="100%" style="background:#eef2fb"><tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="100%" style="max-width:600px;background:#ffffff;border-radius:24px;overflow:hidden">
      <tr><td style="padding:22px 28px">${logo(settings.brand)}</td></tr>
      <tr><td style="background:${NEON};padding:32px 28px;color:${INK}"><div style="font-size:32px;line-height:1.1;font-weight:900;letter-spacing:-.03em">${esc(`How is it, ${firstName}?`)}</div><div style="margin-top:12px;font-size:16px;line-height:1.55">${esc(lead)}</div></td></tr>
      <tr><td style="padding:24px 28px 28px;text-align:center">
        <table role="presentation" align="center"><tr>${items}</tr></table>
        <div style="margin-top:22px;font-size:15px;color:${INK};font-weight:800">Tap a star to rate it</div>
        <div style="margin-top:6px">${stars}</div>
        ${code ? `<div style="margin-top:18px;font-size:14px;color:${BODY}">Leave a review of any rating and we will give you <strong style="color:${INK}">${esc(code)}</strong> for your next order.</div>` : ""}
        <div style="margin-top:24px"><a href="${esc(link)}" style="display:inline-block;padding:16px 36px;border-radius:999px;background:${BLUE};color:#ffffff;font-weight:800;font-size:16px;text-decoration:none">Write my review</a></div>
        <div style="margin-top:14px;font-size:13px;color:${MUTED}">Something wrong with your order? Tell us first and we will put it right.</div>
      </td></tr>
      <tr><td style="background:${DEEP};padding:22px 28px;font-size:13px;line-height:1.7;color:#c9d6f5">
        <strong style="color:${NEON}">${esc(settings.brand.name)}</strong><br>
        ${helpLine(settings, `Hi, I have a question about order ${order.number}`)}<br>
        <a href="${site}/privacy" style="color:#fff">Privacy</a>
      </td></tr>
    </table>
  </td></tr></table></body></html>`;
  const text = [`How is it, ${firstName}?`, lead, "", `Write your review: ${link}`, code ? `Leave a review of any rating and get ${code} for your next order.` : ""].filter(Boolean).join("\n");
  return { subject, html, text };
}
