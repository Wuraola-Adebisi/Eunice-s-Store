import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { isStoreBackendConfigured, storeDb } from "../../../lib/server-store";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret || !isStoreBackendConfigured()) return NextResponse.json({ error: "Webhook is not configured." }, { status: 503 });

  const rawBody = await request.text();
  const signature = request.headers.get("x-paystack-signature") || "";
  const expected = createHmac("sha512", secret).update(rawBody).digest("hex");
  const suppliedBuffer = Buffer.from(signature, "hex");
  const expectedBuffer = Buffer.from(expected, "hex");
  if (suppliedBuffer.length !== expectedBuffer.length || !timingSafeEqual(suppliedBuffer, expectedBuffer)) {
    return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
  }

  let event: { event?: string; data?: { id?: number; reference?: string; status?: string; amount?: number; currency?: string; channel?: string; paid_at?: string } };
  try { event = JSON.parse(rawBody); } catch { return NextResponse.json({ error: "Invalid webhook payload." }, { status: 400 }); }
  if (event.event !== "charge.success" || !event.data?.reference || !event.data.id) {
    return NextResponse.json({ received: true });
  }

  const payment = event.data;
  if (typeof payment.reference !== "string" || !payment.reference) return NextResponse.json({ received: true });
  try {
    const orders = await storeDb(`store_orders?payment_reference=eq.${encodeURIComponent(payment.reference)}&select=order_number,total_kobo,payment_status`);
    const order = Array.isArray(orders) ? orders[0] : null;
    if (!order || payment.status !== "success" || payment.currency !== "NGN" || Number(payment.amount) !== Number(order.total_kobo)) {
      return NextResponse.json({ error: "Payment does not match an order." }, { status: 400 });
    }

    await storeDb("store_payment_events?on_conflict=event_id", {
      method: "POST",
      headers: { Prefer: "resolution=ignore-duplicates,return=minimal" },
      body: JSON.stringify({
        provider: "paystack",
        event_id: `charge.success:${payment.id}`,
        event_type: "charge.success",
        payment_reference: payment.reference,
        payload: event,
      }),
    });

    if (order.payment_status !== "paid") {
      await storeDb(`store_orders?payment_reference=eq.${encodeURIComponent(payment.reference)}&payment_status=neq.paid`, {
        method: "PATCH",
        body: JSON.stringify({
          payment_status: "paid",
          payment_channel: payment.channel || null,
          paystack_transaction_id: String(payment.id),
          paid_at: payment.paid_at || new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }),
      });
    }
    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: "Webhook processing failed." }, { status: 500 });
  }
}
