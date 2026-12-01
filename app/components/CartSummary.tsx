"use client";

import Link from "next/link";
import { formatPrice } from "../lib/products";

export default function CartSummary({ count, subtotal }: { count: number; subtotal: number }) {
  return (
    <aside className="cart-summary">
      <span className="eyebrow">Order summary</span>
      <h2>The details.</h2>
      <div className="summary-row"><span>Items</span><strong>{count}</strong></div>
      <div className="summary-row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
      <div className="summary-row summary-total"><span>Estimated total</span><strong>{formatPrice(subtotal)}</strong></div>
      <p className="summary-note">Delivery is calculated for your destination at checkout. Final charges are shown before you continue to payment.</p>
      <Link className="button-primary checkout-button" href="/checkout">Continue to checkout</Link>
      <Link className="text-link" href="/shop">Continue shopping</Link>
    </aside>
  );
}
