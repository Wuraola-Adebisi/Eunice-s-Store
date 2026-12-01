"use client";

import Link from "next/link";
import { products, formatPrice } from "../lib/products";
import { useCart } from "./CartProvider";

export default function CartPageContent() {
  const { items, updateQuantity, removeItem } = useCart();
  const lines = items.map((line) => ({
    ...line,
    product: products.find((product) => product.id === line.productId),
  })).filter((line) => line.product);

  const pricingReady = lines.length > 0 && lines.every((line) => line.product?.priceKobo !== null);
  const subtotal = pricingReady
    ? lines.reduce((sum, line) => sum + (line.product?.priceKobo ?? 0) * line.quantity, 0)
    : null;

  if (!lines.length) {
    return <section className="cart-layout"><div className="cart-empty"><span className="eyebrow">A little space for good things</span><h2>Your bag is waiting.</h2><p>There’s nothing in it yet. Take a look through the collection and add a piece that belongs with you.</p><Link className="button-primary" href="/shop">Explore the collection</Link></div></section>;
  }

  return (
    <section className="cart-layout">
      <div className="cart-lines">
        {lines.map(({ product, quantity }) => product && (
          <article className="cart-line" key={product.id}>
            <div className="cart-line-art"><span>{product.name}</span></div>
            <div className="cart-line-info">
              <span className="eyebrow">{product.category}</span>
              <h2>{product.name}</h2>
              <p>{product.description}</p>
              <div className="cart-controls">
                <label>Quantity
                  <select aria-label={`Quantity for ${product.name}`} value={quantity} onChange={(event) => updateQuantity(product.id, Number(event.target.value))}>
                    {[1,2,3,4,5,6,7,8,9,10].map((number) => <option key={number} value={number}>{number}</option>)}
                  </select>
                </label>
                <button className="remove-link" type="button" onClick={() => removeItem(product.id)}>Remove</button>
              </div>
            </div>
            <strong className="cart-line-price">{product.priceKobo === null ? "Price to be confirmed" : formatPrice(product.priceKobo)}</strong>
          </article>
        ))}
      </div>
      <aside className="cart-summary">
        <span className="eyebrow">Order summary</span>
        <h2>The details.</h2>
        <div className="summary-row"><span>Items</span><strong>{items.reduce((sum, item) => sum + item.quantity, 0)}</strong></div>
        <div className="summary-row"><span>Subtotal</span><strong>{subtotal === null ? "To be confirmed" : formatPrice(subtotal)}</strong></div>
        <p className="summary-note">Delivery and any eligible offers will be shown once the catalogue and delivery rates are confirmed.</p>
        <button className="button-primary checkout-button" type="button" disabled>Checkout opens at launch</button>
        <Link className="text-link" href="/shop">Continue shopping</Link>
      </aside>
    </section>
  );
}
