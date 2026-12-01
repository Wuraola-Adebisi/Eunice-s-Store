import { NextResponse } from "next/server";
import { isStoreBackendConfigured, storeDb } from "../../../../lib/server-store";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const reference = new URL(request.url).searchParams.get("reference")?.trim();
  if (!reference || !/^[a-zA-Z0-9_-]{8,100}$/.test(reference)) {
    return NextResponse.json({ error: "A valid payment reference is required." }, { status: 400 });
  }
  if (!process.env.PAYSTACK_SECRET_KEY || !isStoreBackendConfigured()) {
    return NextResponse.json({ error: "Payment verification is not configured." }, { status: 503 });
  }

  try {
    const result = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
      headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}` },
      cache: "no-store",
    });
    const verification = await result.json();
    if (!result.ok || !verification.status || !verification.data) {
      return NextResponse.json({ error: "We could not verify this payment yet." }, { status: 502 });
    }

    const payment = verification.data;
    const orders = await storeDb(`store_orders?payment_reference=eq.${encodeURIComponent(reference)}&select=order_number,total_kobo,payment_status`);
    const order = Array.isArray(orders) ? orders[0] : null;
    if (!order) return NextResponse.json({ error: "We could not find this order." }, { status: 404 });

    const valid = payment.status === "success" && payment.currency === "NGN" && Number(payment.amount) === Number(order.total_kobo);
    if (!valid) {
      return NextResponse.json({ status: order.payment_status, orderNumber: order.order_number, message: "Payment has not been confirmed. Do not place another order yet." }, { status: 409 });
    }

    await storeDb(`store_orders?payment_reference=eq.${encodeURIComponent(reference)}&payment_status=neq.paid`, {
      method: "PATCH",
      body: JSON.stringify({
        payment_status: "paid",
        payment_channel: payment.channel || null,
        paystack_transaction_id: String(payment.id),
        paid_at: payment.paid_at || new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }),
    });

    return NextResponse.json({ status: "paid", orderNumber: order.order_number });
  } catch {
    return NextResponse.json({ error: "Payment verification is temporarily unavailable." }, { status: 503 });
  }
}
