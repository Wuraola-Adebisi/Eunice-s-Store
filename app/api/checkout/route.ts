import { NextResponse } from "next/server";
import { HttpError, startCheckout, type CheckoutInput } from "../../lib/order-service";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CheckoutInput;
    const result = await startCheckout(body);
    return NextResponse.json({ authorizationUrl: result.url, orderId: result.orderId });
  } catch (error) {
    if (error instanceof HttpError) return NextResponse.json({ error: error.message }, { status: error.status });
    console.error("Checkout failed", error);
    return NextResponse.json({ error: "Checkout could not be started. Please try again." }, { status: 500 });
  }
}
