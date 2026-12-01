"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { products, formatPrice } from "../lib/products";
import { useCart } from "./useCart";

export default function CheckoutForm() {
  const { items } = useCart();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const lines = items.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId);
    return product ? [{ product, quantity: line.quantity }] : [];
  });
  const subtotal = lines.reduce((sum, line) => sum + line.product.priceKobo * line.quantity, 0);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!lines.length) {
      setError("Your cart is empty. Add an item before checking out.");
      return;
    }
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const payload = {
      customer: { name: form.get("name"), email: form.get("email"), phone: form.get("phone") },
      delivery: { address: form.get("address"), city: form.get("city"), state: form.get("state"), postcode: form.get("postcode"), notes: form.get("notes") },
      items: lines.map(({ product, quantity }) => ({ productId: product.id, quantity })),
    };
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok || !result.authorizationUrl) throw new Error(result.error || "Checkout could not be started.");
      window.location.assign(result.authorizationUrl);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Checkout could not be started. Please try again.");
      setBusy(false);
    }
  }

  if (!lines.length) {
    return <section className="checkout-layout"><div className="checkout-empty"><h2>Your cart is empty.</h2><p>Add something from the collection before continuing.</p><Link className="button-primary" href="/shop">Explore the collection</Link></div></section>;
  }

  return (
    <section className="checkout-layout">
      <form className="checkout-form" onSubmit={submit}>
        <div className="checkout-form-section">
          <span className="eyebrow">01 / Your details</span>
          <h2>Who are we sending it to?</h2>
          <div className="checkout-fields">
            <label>Full name<input name="name" autoComplete="name" required maxLength={120} /></label>
            <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            <label>Phone number<input name="phone" type="tel" autoComplete="tel" required maxLength={40} /></label>
          </div>
        </div>
        <div className="checkout-form-section">
          <span className="eyebrow">02 / Delivery</span>
          <h2>Where should it go?</h2>
          <div className="checkout-fields">
            <label className="field-wide">Street address<input name="address" autoComplete="street-address" required maxLength={500} /></label>
            <label>City<input name="city" autoComplete="address-level2" required maxLength={120} /></label>
            <label>State<input name="state" autoComplete="address-level1" required maxLength={120} /></label>
            <label>Postcode <span>(optional)</span><input name="postcode" autoComplete="postal-code" maxLength={24} /></label>
            <label className="field-wide">Delivery notes <span>(optional)</span><textarea name="notes" rows={3} maxLength={500} placeholder="Landmarks, access instructions or anything we should know" /></label>
          </div>
        </div>
        {error && <p className="checkout-error" role="alert">{error}</p>}
        <button className="button-primary checkout-submit" type="submit" disabled={busy}>
          {busy ? "Preparing your order…" : "Continue to secure payment"}
        </button>
        <p className="checkout-legal">Your payment will be handled securely by Paystack. We never collect or store card details.</p>
      </form>
      <aside className="checkout-order">
        <span className="eyebrow">Your selection</span>
        <h2>Order summary.</h2>
        {lines.map(({ product, quantity }) => (
          <div className="checkout-order-line" key={product.id}>
            <span>{product.name} <small>× {quantity}</small></span>
            <strong>{formatPrice(product.priceKobo * quantity)}</strong>
          </div>
        ))}
        <div className="checkout-order-total"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
        <p>Delivery is calculated for your destination before payment. If delivery pricing or payment setup is incomplete, checkout will remain safely closed.</p>
        <Link className="text-link" href="/cart">Return to cart</Link>
      </aside>
    </section>
  );
}
