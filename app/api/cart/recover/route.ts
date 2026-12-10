import { NextResponse } from "next/server";
import { getCartByToken } from "../../../lib/carts";
import { priceBrowserCart } from "../../../lib/cart-input";

/** Turns the link in a reminder email back into a cart. Anything sold out in the meantime is left out. */
export async function GET(request: Request) {
  const cart = await getCartByToken(new URL(request.url).searchParams.get("token") ?? "");
  if (!cart || cart.status === "unsubscribed") return NextResponse.json({ error: "This link is no longer valid." }, { status: 404 });
  const { items } = await priceBrowserCart(cart.items);
  return NextResponse.json({ items, email: cart.email, name: cart.name });
}
