import type { Order } from "./orders";
import type { StoreSettings } from "./settings";
import { secret } from "./db";

const GRAPH_VERSION = "v23.0";

/** Meta asks for personal details as lowercase, trimmed, SHA-256 hashes. */
async function sha256(value: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value.trim().toLowerCase()));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** Nigerian numbers in international form without the plus sign: 0803... and +234803... both become 234803... */
function phoneDigits(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("234")) return digits;
  return digits.startsWith("0") ? `234${digits.slice(1)}` : digits;
}

/**
 * Tells Meta about a paid order from the server, so the sale still counts when the browser blocks the pixel.
 * It uses the order id as the event id, which is also the id the browser pixel sends, so Meta counts the sale once.
 * Sent only when a pixel id and the META_CAPI_TOKEN secret are set and the buyer allowed marketing cookies.
 */
export async function sendPurchaseEvent(order: Order, settings: StoreSettings, siteUrl: string) {
  const token = secret("META_CAPI_TOKEN");
  const pixelId = settings.metaPixelId.trim();
  if (!token || !/^\d{6,20}$/.test(pixelId) || !order.tracking.consent) return;

  const [first, ...rest] = order.name.trim().split(/\s+/);
  const hashed = async (value: string | null | undefined) => (value && value.trim() ? [await sha256(value)] : undefined);
  const userData = {
    em: await hashed(order.email),
    ph: await hashed(phoneDigits(order.phone)),
    fn: await hashed(first),
    ln: await hashed(rest.join(" ")),
    ct: await hashed(order.city?.replace(/\s+/g, "")),
    st: await hashed(order.state?.replace(/\s+/g, "")),
    country: await hashed("ng"),
    client_ip_address: order.tracking.ip ?? undefined,
    client_user_agent: order.tracking.ua ?? undefined,
    fbp: order.tracking.fbp ?? undefined,
    fbc: order.tracking.fbc ?? undefined,
  };
  const event = {
    event_name: "Purchase",
    event_time: Math.floor(new Date(order.paidAt ?? Date.now()).getTime() / 1000),
    event_id: order.id,
    action_source: "website",
    event_source_url: new URL("checkout/confirmation", siteUrl).toString(),
    user_data: userData,
    custom_data: {
      currency: "NGN",
      value: order.totalKobo / 100,
      order_id: order.number,
      content_type: "product",
      content_ids: order.items.map((item) => item.productId),
      contents: order.items.map((item) => ({ id: item.productId, quantity: item.quantity })),
      num_items: order.items.reduce((sum, item) => sum + item.quantity, 0),
    },
  };
  const testCode = secret("META_TEST_EVENT_CODE");
  const response = await fetch(`https://graph.facebook.com/${GRAPH_VERSION}/${pixelId}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ data: [event], access_token: token, ...(testCode ? { test_event_code: testCode } : {}) }),
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) console.error("Meta Conversions API refused the event", response.status, (await response.text()).slice(0, 300));
}
