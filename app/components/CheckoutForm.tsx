"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { formatPrice } from "../lib/products";
import { useCart } from "./useCart";
import { usePricedCart, useStoreData } from "./StoreData";
import type { DeliveryChoice } from "../lib/pricing";

export default function CheckoutForm() {
  const { items } = useCart();
  const { settings } = useStoreData();
  const [type, setType] = useState<"park" | "home">("park");
  const [parkId, setParkId] = useState(settings.parks[0]?.id ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const delivery = useMemo<DeliveryChoice>(() => ({ type, parkId }), [type, parkId]);
  const priced = usePricedCart(items, delivery);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!priced.lines.length) {
      setError("Your cart is empty. Add an item before checking out.");
      return;
    }
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const payload = {
      customer: { name: form.get("name"), email: form.get("email"), phone: form.get("phone") },
      delivery: { type, parkId: type === "park" ? parkId : undefined, address: form.get("address"), city: form.get("city"), state: form.get("state"), notes: form.get("notes") },
      items: priced.lines.map((line) => ({ productId: line.product.id, quantity: line.quantity, options: line.options })),
    };
    try {
      const response = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok || !result.authorizationUrl) throw new Error(result.error || "Checkout could not be started.");
      window.location.assign(result.authorizationUrl);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Checkout could not be started. Please try again.");
      setBusy(false);
    }
  }

  if (!priced.lines.length) {
    return <section className="checkout-layout"><div className="checkout-empty"><h2>Your cart is empty.</h2><p>Add something before continuing.</p><Link className="button-primary" href="/">Keep browsing</Link></div></section>;
  }

  const feeText = priced.freeDelivery ? "Free" : formatPrice(priced.deliveryFeeKobo);

  return (
    <section className="checkout-layout">
      <form className="checkout-form" onSubmit={submit}>
        <div className="checkout-form-section">
          <h2>1. Your details</h2>
          <div className="checkout-fields">
            <label>Full name<input name="name" autoComplete="name" required maxLength={120} /></label>
            <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            <label className="field-wide">Phone number<input name="phone" type="tel" autoComplete="tel" required maxLength={40} /></label>
          </div>
        </div>

        <div className="checkout-form-section">
          <h2>2. How do you want to get it?</h2>
          <div className="delivery-choice" role="radiogroup" aria-label="Delivery method">
            <label className={type === "park" ? "is-selected" : ""}>
              <input type="radio" name="deliveryType" checked={type === "park"} onChange={() => setType("park")} />
              <span className="choice-title">Park pickup</span>
              <span className="choice-note">Collect at a motor park near you</span>
              <span className="choice-fee">{priced.freeDelivery ? "Free" : "From " + formatPrice(Math.min(...settings.parks.map((park) => park.feeKobo)))}</span>
            </label>
            <label className={type === "home" ? "is-selected" : ""}>
              <input type="radio" name="deliveryType" checked={type === "home"} onChange={() => setType("home")} />
              <span className="choice-title">Home delivery</span>
              <span className="choice-note">A rider brings it to your door</span>
              <span className="choice-fee">{priced.freeDelivery ? "Free" : formatPrice(settings.homeDeliveryFeeKobo)}</span>
            </label>
          </div>

          {type === "park" ? (
            <div className="checkout-fields">
              <label className="field-wide">Pickup park
                <select name="park" value={parkId} onChange={(event) => setParkId(event.target.value)} required>
                  {settings.parks.map((park) => <option key={park.id} value={park.id}>{park.name}, {park.city}</option>)}
                </select>
              </label>
            </div>
          ) : (
            <div className="checkout-fields">
              <label className="field-wide">Street address<input name="address" autoComplete="street-address" required maxLength={500} /></label>
              <label>City<input name="city" autoComplete="address-level2" required maxLength={120} /></label>
              <label>State<input name="state" autoComplete="address-level1" required maxLength={120} /></label>
            </div>
          )}
          <div className="checkout-fields">
            <label className="field-wide">Delivery notes <span>(optional)</span><textarea name="notes" rows={2} maxLength={500} placeholder="Landmarks or anything the rider should know" /></label>
          </div>
          <p className="code-note">After you pay, you get a 4-digit delivery code by email. Give it to the {type === "park" ? "park agent" : "rider"} when your order is in your hands.</p>
        </div>

        {error && <p className="checkout-error" role="alert">{error}</p>}
        <button className="button-primary checkout-submit" type="submit" disabled={busy}>
          {busy ? "Preparing your order…" : `Pay ${formatPrice(priced.totalKobo)}`}
        </button>
        <p className="checkout-legal">You will pay on a secure Bachs page. We never see or store your card details.</p>
      </form>

      <aside className="checkout-order">
        <h2>Order summary</h2>
        {priced.lines.map((line) => (
          <div className="checkout-order-line" key={line.product.id + JSON.stringify(line.options)}>
            <span>{line.product.name} <small>x {line.quantity}{line.freeUnits > 0 ? `, ${line.freeUnits} free` : ""}</small>{Object.keys(line.options).length > 0 && <small className="order-options">{Object.values(line.options).join(" · ")}</small>}</span>
            <strong>{formatPrice(line.totalKobo)}</strong>
          </div>
        ))}
        {priced.gifts.length > 0 && <p className="summary-gifts">Free gift: {priced.gifts.map((gift) => gift.name).join(", ")}</p>}
        <div className="checkout-order-line"><span>Delivery</span><strong>{feeText}</strong></div>
        <div className="checkout-order-total"><span>Total</span><strong>{formatPrice(priced.totalKobo)}</strong></div>
        <Link className="text-link" href="/cart">Return to cart</Link>
      </aside>
    </section>
  );
}
