import { NextResponse } from "next/server";
import { rateLimit } from "../../../lib/rate-limit";
import { getOrderByNumber } from "../../../lib/orders";
import { ensureReviewToken } from "../../../lib/reviews";

/** Order status for the track page. The buyer must know both the order number and the email on the order. */
export async function GET(request: Request) {
  const limited = await rateLimit(request, "lookup", 20, 600);
  if (limited) return limited;
  const params = new URL(request.url).searchParams;
  const number = params.get("number") ?? "";
  const email = (params.get("email") ?? "").trim().toLowerCase();
  const order = number && email ? await getOrderByNumber(number) : null;
  if (!order || order.email.toLowerCase() !== email) {
    return NextResponse.json({ error: "We could not find an order with those details." }, { status: 404 });
  }
  if (order.status === "pending") return NextResponse.json({ number: order.number, status: "pending" });
  const reviewToken = order.status === "delivered" ? await ensureReviewToken(order.id).catch(() => null) : null;
  return NextResponse.json({
    reviewToken,
    number: order.number, status: order.status, createdAt: order.createdAt, paidAt: order.paidAt, shippedAt: order.shippedAt, deliveredAt: order.deliveredAt,
    deliveryType: order.deliveryType, parkName: order.parkName, items: order.items.map((item) => ({ name: item.name, quantity: item.quantity, options: item.options })),
    totalKobo: order.totalKobo, deliveryCode: order.status === "paid" || order.status === "shipped" ? order.deliveryCode : null,
  });
}
