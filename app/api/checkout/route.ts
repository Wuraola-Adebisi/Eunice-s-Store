import { NextResponse } from "next/server";
import { rateLimit } from "../../lib/rate-limit";
import { HttpError, startCheckout, type CheckoutInput } from "../../lib/order-service";

export async function POST(request: Request) {
  const limited = await rateLimit(request, "checkout", 10, 600);
  if (limited) return limited;
  try {
    const body = (await request.json()) as CheckoutInput;
    const result = await startCheckout(body, { ip: request.headers.get("cf-connecting-ip") ?? undefined, ua: request.headers.get("user-agent") ?? undefined });
    return NextResponse.json({ authorizationUrl: result.url, orderId: result.orderId });
  } catch (error) {
    if (error instanceof HttpError) return NextResponse.json({ error: error.message }, { status: error.status });
    console.error("Checkout failed", error);
    return NextResponse.json({ error: "Checkout could not be started. Please try again." }, { status: 500 });
  }
}
