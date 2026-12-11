import { Bachs, BachsApiError, webhooks, BachsWebhookError } from "@bachs/sdk";
import type { Order } from "./orders";
import { secret } from "./db";
import { nairaString } from "./pricing";

export { BachsWebhookError };

function client() {
  const apiKey = secret("BACHS_API_KEY");
  if (!apiKey) throw new Error("BACHS_API_KEY is not set");
  const baseURL = secret("BACHS_API_BASE_URL") || undefined;
  return new Bachs({ apiKey, ...(baseURL ? { baseURL } : {}) });
}

/** Writes what Bachs said to the worker log (view with wrangler tail). No keys or card data are involved. */
function logBachsFailure(label: string, error: unknown) {
  if (error instanceof BachsApiError) {
    console.error(label, { status: error.statusCode, code: error.errorCode, fields: error.fieldErrors, requestId: error.requestId, body: error.body });
  } else {
    console.error(label, error);
  }
}

/** Opens a hosted Bachs checkout for the exact order total. Returns the page to send the buyer to. */
export async function createBachsCheckout(order: Order, siteUrl: string) {
  const bachs = client();
  const session = await bachs.checkoutSessions
    .create(
      {
        pricing: { currency: "NGN", price_type: "fixed", amount: nairaString(order.totalKobo) },
        customer: { email: order.email, name: order.name, phone_number: order.phone },
        reference: order.number,
        metadata: { order_id: order.id, order_number: order.number },
        success_url: `${siteUrl}/checkout/confirmation?order=${encodeURIComponent(order.id)}`,
        cancel_url: `${siteUrl}/checkout`,
      },
      { idempotencyKey: `checkout-${order.id}` },
    )
    .catch((error: unknown) => {
      logBachsFailure("Could not open Bachs checkout", error);
      throw error;
    });
  return { checkoutId: session.checkout_id, url: session.checkout_url };
}

/** Asks Bachs directly whether a checkout was paid. The result is the source of truth, not the redirect. */
export async function fetchCheckoutPaid(checkoutId: string, expectedKobo: number) {
  const session = await client().checkoutSessions.get(checkoutId);
  const status = String(session.status ?? "").toLowerCase();
  const paymentStatus = String(session.payment_status ?? "").toLowerCase();
  const paid = ["completed", "succeeded", "paid"].includes(status) || ["succeeded", "paid"].includes(paymentStatus);
  const receivedKobo = session.amount ? Math.round(parseFloat(session.amount) * 100) : 0;
  const amountOk = receivedKobo >= expectedKobo && (!session.currency || session.currency === "NGN");
  return { paid: paid && amountOk, status, paymentStatus };
}

export function verifyWebhook(rawBody: string, headers: Headers) {
  const webhookSecret = secret("BACHS_WEBHOOK_SECRET");
  if (!webhookSecret) throw new Error("BACHS_WEBHOOK_SECRET is not set");
  return webhooks.constructEvent(rawBody, headers, webhookSecret);
}
