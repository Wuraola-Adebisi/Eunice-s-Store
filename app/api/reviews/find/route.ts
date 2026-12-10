import { NextResponse } from "next/server";
import { rateLimit } from "../../../lib/rate-limit";
import { getOrderByNumber } from "../../../lib/orders";
import { ensureReviewToken } from "../../../lib/reviews";

/** Turns an order number and email into a review link, for buyers who reach the review page from a packaging card. */
export async function POST(request: Request) {
  const limited = await rateLimit(request, "review-find", 10, 600);
  if (limited) return limited;
  const body = (await request.json().catch(() => ({}))) as { number?: string; email?: string };
  const order = body.number && body.email ? await getOrderByNumber(body.number.trim()) : null;
  if (!order || order.email.toLowerCase() !== body.email!.trim().toLowerCase()) return NextResponse.json({ error: "We could not find an order with those details." }, { status: 404 });
  if (order.status !== "delivered") return NextResponse.json({ error: "You can review an order once it has been delivered." }, { status: 409 });
  return NextResponse.json({ token: await ensureReviewToken(order.id) });
}
