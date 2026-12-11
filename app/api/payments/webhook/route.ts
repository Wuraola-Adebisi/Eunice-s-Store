import { NextResponse } from "next/server";
import { BachsWebhookError, verifyWebhook } from "../../../lib/bachs";
import { forgetWebhookEvent, getOrderByCheckout, recordWebhookEvent } from "../../../lib/orders";
import { settleOrder } from "../../../lib/order-service";

/** Finds a value by key anywhere in the event, because the payload shape differs between event types. */
function findDeep(value: unknown, key: string): string | undefined {
  if (!value || typeof value !== "object") return undefined;
  const record = value as Record<string, unknown>;
  if (typeof record[key] === "string") return record[key] as string;
  for (const child of Object.values(record)) {
    const found = findDeep(child, key);
    if (found) return found;
  }
  return undefined;
}

export async function POST(request: Request) {
  const raw = await request.text();
  let event;
  try {
    event = verifyWebhook(raw, request.headers);
  } catch (error) {
    if (error instanceof BachsWebhookError) return new NextResponse("Invalid signature", { status: 400 });
    console.error("Webhook configuration error", error);
    return new NextResponse("Webhook not configured", { status: 500 });
  }
  if (!(await recordWebhookEvent(event.id))) return new NextResponse(null, { status: 200 });
  if (!/succeeded|completed/.test(event.type)) return new NextResponse(null, { status: 200 });

  const orderId = findDeep(event.data, "order_id");
  const checkoutId = findDeep(event.data, "checkout_id");
  const order = orderId ? { id: orderId } : checkoutId ? await getOrderByCheckout(checkoutId) : null;
  if (!order) return new NextResponse(null, { status: 200 });
  try {
    await settleOrder(order.id);
  } catch (error) {
    console.error("Could not settle order from webhook", error);
    await forgetWebhookEvent(event.id).catch(() => {});
    return new NextResponse("Retry", { status: 500 });
  }
  return new NextResponse(null, { status: 200 });
}
