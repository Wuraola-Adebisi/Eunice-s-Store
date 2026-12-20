"use client";

import Link from "next/link";

import type { PricedCart } from "../lib/pricing";
import { Price } from "./Price";
import DeliveryFeeNote from "./DeliveryFeeNote";
import { giftLabel } from "../lib/gift";

export default function CartSummary({ priced }: { priced: PricedCart }) {
  return (
    <aside className="cart-summary">
      <h2>Order summary</h2>
      <div className="summary-row"><span>{priced.units} {priced.units === 1 ? "item" : "items"}</span><strong><Price kobo={priced.subtotalKobo + priced.savingsKobo}/></strong></div>
      {priced.savingsKobo > 0 && <div className="summary-row summary-saved"><span>Free items</span><strong>-<Price kobo={priced.savingsKobo}/></strong></div>}
      <div className="summary-row summary-total"><span>Subtotal</span><strong><Price kobo={priced.subtotalKobo}/></strong></div>
      {priced.gifts.length > 0 && <p className="summary-gifts">Free gift: {priced.gifts.map((gift) => giftLabel(gift)).join(", ")}</p>}
      <DeliveryFeeNote free={priced.freeDelivery} className="summary-note" />
      <Link className="button-primary checkout-button" href="/checkout">Continue to checkout</Link>
      <ul className="summary-trust"><li>Secure online payment</li><li>7-day change of mind on unused items</li></ul>
    </aside>
  );
}
