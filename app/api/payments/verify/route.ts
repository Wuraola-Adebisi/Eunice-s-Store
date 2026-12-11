import { NextResponse } from "next/server";
import { rateLimit } from "../../../lib/rate-limit";
import { settleOrder } from "../../../lib/order-service";
import { secret } from "../../../lib/db";

export async function GET(request: Request) {
  const limited = await rateLimit(request, "verify", 60, 600);
  if (limited) return limited;
  const orderId = new URL(request.url).searchParams.get("order") ?? "";
  if (!/^[0-9a-f-]{36}$/.test(orderId)) return NextResponse.json({ error: "Missing order reference." }, { status: 400 });
  try {
    const order = await settleOrder(orderId);
    if (!order) return NextResponse.json({ error: "We could not find this order." }, { status: 404 });
    if (order.status === "pending") return NextResponse.json({ message: "Payment is not confirmed yet. This can take a minute." }, { status: 409 });
    if (order.status === "cancelled") return NextResponse.json({ error: "This order was cancelled." }, { status: 410 });
    return NextResponse.json({
      status: "paid", orderNumber: order.number, deliveryCode: order.deliveryCode, deliveryType: order.deliveryType, parkName: order.parkName, email: order.email, totalKobo: order.totalKobo,
      // Lets the page promise an email only when email sending is set up.
      emailsOn: Boolean(secret("RESEND_API_KEY")),
    });
  } catch (error) {
    console.error("Verify failed", error);
    return NextResponse.json({ error: "We could not confirm this payment right now." }, { status: 502 });
  }
}
