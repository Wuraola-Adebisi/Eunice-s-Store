"use client";

import Link from "next/link";
import { formatPrice } from "../lib/products";
import type { PricedCart } from "../lib/pricing";

export default function CartSummary({ priced }: { priced: PricedCart }) {
  return (
    <aside className="cart-summary">
      <h2>Order summary</h2>
      <div className="summary-row"><span>{priced.units} {priced.units === 1 ? "item" : "items"}</span><strong>{formatPrice(priced.subtotalKobo + priced.savingsKobo)}</strong></div>
      {priced.savingsKobo > 0 && <div className="summary-row summary-saved"><span>Free items</span><strong>-{formatPrice(priced.savingsKobo)}</strong></div>}
      <div className="summary-row summary-total"><span>Subtotal</span><strong>{formatPrice(priced.subtotalKobo)}</strong></div>
      {priced.gifts.length > 0 && <p className="summary-gifts">Free gift: {priced.gifts.map((gift) => gift.name).join(", ")}</p>}
      <p className="summary-note">{priced.freeDelivery ? "Delivery is free on this order." : "You choose park pickup or home delivery at checkout, and the fee is shown before you pay."}</p>
      <Link className="button-primary checkout-button" href="/checkout">Continue to checkout</Link>
      <ul className="summary-trust"><li>Secure online payment</li><li>7-day change of mind on unused items</li></ul>
    </aside>
  );
}
