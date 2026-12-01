"use client";

import { useState } from "react";
import Link from "next/link";
import { formatPrice } from "../lib/products";

export default function CartSummary({ count, subtotal, offerCode = "FIRST10" }: { count: number; subtotal: number; offerCode?: string }) {
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState(false);
  const [message, setMessage] = useState("");
  const discount = applied ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal - discount);

  function applyCode() {
    if (code.trim().toUpperCase() !== offerCode.trim().toUpperCase()) {
      setApplied(false);
      setMessage("That code is not recognised. Check it and try again.");
      return;
    }
    setApplied(true);
    setMessage(`${offerCode} applied: 10% off your sample subtotal.`);
  }

  function removeCode() {
    setApplied(false);
    setCode("");
    setMessage("Offer removed.");
  }

  return (
    <aside className="cart-summary">
      <span className="eyebrow">Order summary</span>
      <h2>The details.</h2>
      <div className="summary-row"><span>Items</span><strong>{count}</strong></div>
      <div className="summary-row"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
      <div className="promo-entry">
        <label htmlFor="promo-code">Offer code</label>
        <div className="promo-controls">
          <input id="promo-code" value={code} onChange={(event) => setCode(event.target.value)} placeholder="Enter code" autoComplete="off" disabled={applied} />
          {applied ? <button type="button" onClick={removeCode} className="promo-button promo-remove">Remove</button> : <button type="button" onClick={applyCode} className="promo-button">Apply</button>}
        </div>
        {message && <p className={applied ? "promo-message is-success" : "promo-message"} role="status">{message}</p>}
      </div>
      {applied && <div className="summary-row"><span>{offerCode} discount</span><strong>−{formatPrice(discount)}</strong></div>}
      <div className="summary-row summary-total"><span>Estimated total</span><strong>{formatPrice(total)}</strong></div>
      <p className="summary-note">Sample prices only. The offer is calculated on this cart for design review. Delivery and final prices will be confirmed before checkout opens.</p>
      <button className="button-primary checkout-button" type="button" disabled>Checkout opens at launch</button>
      <Link className="text-link" href="/shop">Continue shopping</Link>
    </aside>
  );
}
