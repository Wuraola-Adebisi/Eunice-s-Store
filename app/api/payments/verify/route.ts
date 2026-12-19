import { NextResponse } from "next/server";
import { rateLimit } from "../../../lib/rate-limit";
import { settleOrder } from "../../../lib/order-service";
import { secret } from "../../../lib/db";
import { getReferralSettings, referralCodeFor, referralPromise } from "../../../lib/referrals";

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
    // The buyer's own sharing code, shown on the thank-you page when sharing is switched on.
    const sharing = await getReferralSettings().catch(() => null);
    const referral = sharing?.enabled ? { code: await referralCodeFor(order.email, order.name).catch(() => ""), ...referralPromise(sharing) } : null;
    return NextResponse.json({
      referral: referral?.code ? referral : null,
      status: "paid", orderNumber: order.number, name: order.name, email: order.email, paidAt: order.paidAt,
      deliveryCode: order.deliveryCode, deliveryType: order.deliveryType, parkName: order.parkName, address: order.address, city: order.city, state: order.state,
      items: order.items.map((item) => ({ productId: item.productId, name: item.name, image: item.image, options: item.options, quantity: item.quantity, freeUnits: item.freeUnits, totalKobo: item.totalKobo })),
      gifts: order.gifts.map((gift) => gift.name),
      subtotalKobo: order.subtotalKobo, savingsKobo: order.savingsKobo, discountCode: order.discountCode, discountKobo: order.discountKobo, deliveryFeeKobo: order.deliveryFeeKobo, totalKobo: order.totalKobo,
      // Lets the page promise an email only when email sending is set up.
      emailsOn: Boolean(secret("RESEND_API_KEY")),
    });
  } catch (error) {
    console.error("Verify failed", error);
    return NextResponse.json({ error: "We could not confirm this payment right now." }, { status: 502 });
  }
}
