import Link from "next/link";
import { formatPrice } from "../lib/products";

export default function CartSummary({ count, subtotal }: { count: number; subtotal: number }) {
  return (
    <aside className="cart-summary">
      <span className="eyebrow">Order summary</span>
      <h2>The details.</h2>
      <div className="summary-row"><span>Items</span><strong>{count}</strong></div>
      <div className="summary-row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
      <p className="summary-note">These are sample prices for design review. Delivery and eligible offers will be calculated once store settings are finalised.</p>
      <button className="button-primary checkout-button" type="button" disabled>Checkout opens at launch</button>
      <Link className="text-link" href="/shop">Continue shopping</Link>
    </aside>
  );
}
