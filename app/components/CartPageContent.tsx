"use client";

import Link from "next/link";
import type { StoreProduct } from "../lib/products";
import { useCart } from "./useCart";
import CartItemRow from "./CartItemRow";
import CartSummary from "./CartSummary";

export default function CartPageContent({ products, offerCode = "FIRST10" }: { products: StoreProduct[]; offerCode?: string }) {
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
          <span className="eyebrow">A little space for good things</span>
          <h2>Your cart is empty.</h2>
          <p>There’s nothing in your cart yet. Take a look through the collection and add a piece that belongs with you.</p>
          <Link className="button-primary" href="/shop">Explore the collection</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-layout">
      <div className="cart-lines">
        {lines.map(({ product, quantity }) => (
          <CartItemRow key={product.id} product={product} quantity={quantity}
            onQuantityChange={(next) => updateQuantity(product.id, next)}
            onRemove={() => removeItem(product.id)} />
        ))}
      </div>
      <CartSummary count={count} subtotal={subtotal} offerCode={offerCode} />
    </section>
  );
}
