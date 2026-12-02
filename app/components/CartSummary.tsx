"use client";

import Link from "next/link";
import { formatPrice } from "../lib/products";

export default function CartSummary({ count, subtotal }: { count: number; subtotal: number }) {
  return (
    <aside className="cart-summary">
      <span className="eyebrow">A quick summary</span>
      <h2>Your order.</h2>
      <div className="summary-row"><span>{count} {count === 1 ? "item" : "items"}</span><strong>{count}</strong></div>
      <div className="summary-row summary-total"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
      <p className="summary-note">Delivery is confirmed for your destination before payment, so you can review the full amount before placing your order.</p>
      <Link className="button-primary checkout-button" href="/checkout">Continue to checkout</Link>
      <Link className="text-link" href="/shop">Continue shopping</Link>
    </aside>
  );
}
