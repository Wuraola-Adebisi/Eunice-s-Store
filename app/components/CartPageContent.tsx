"use client";

import Link from "next/link";
import type { StoreProduct } from "../lib/products";
import { useCart } from "./useCart";
import CartItemRow from "./CartItemRow";
import CartSummary from "./CartSummary";

export default function CartPageContent({ products }: { products: StoreProduct[] }) {
  const { items, updateQuantity, removeItem } = useCart();
  const lines = items.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId);
    return product ? [{ ...line, product }] : [];
  });
  const count = lines.reduce((total, line) => total + line.quantity, 0);
  const subtotal = lines.reduce((total, line) => total + line.product.priceKobo * line.quantity, 0);

  if (!lines.length) {
    return (
      <section className="cart-layout">
        <div className="cart-empty">
          <span className="eyebrow">Your next favourite might be here</span>
          <h2>Your bag is empty.</h2>
          <p>You haven’t added anything just yet. Browse the collection and find something that feels right for your space.</p>
          <Link className="button-primary" href="/shop">Explore the collection</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-layout">
      <div className="cart-lines">
        <div className="cart-lines-heading">
          <div>
            <span className="eyebrow">Your selection</span>
            <h2>{count} {count === 1 ? "item" : "items"} in your bag</h2>
          </div>
          <Link className="cart-keep-shopping" href="/shop">Keep browsing <span aria-hidden="true">↗</span></Link>
        </div>
        {lines.map(({ product, quantity }) => (
          <CartItemRow
            key={product.id}
            product={product}
            quantity={quantity}
            onQuantityChange={(next) => updateQuantity(product.id, next)}
            onRemove={() => removeItem(product.id)}
          />
        ))}
      </div>
      <CartSummary count={count} subtotal={subtotal} />
    </section>
  );
}
