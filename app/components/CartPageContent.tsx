"use client";

import Link from "next/link";
import { lineKey } from "../lib/pricing";
import { useCart } from "./useCart";
import CartItemRow from "./CartItemRow";
import CartSummary from "./CartSummary";
import { usePricedCart } from "./StoreData";
import OfferNudge, { nudgeText } from "./OfferNudge";

const HOME = { type: "home" as const };

export default function CartPageContent() {
  const { items, updateQuantity, removeItem } = useCart();
  
  const priced = usePricedCart(items, HOME);

  if (!priced.lines.length) {
    return (
      <section className="cart-layout">
        <div className="cart-empty">
          <h2>Your bag is empty.</h2>
          <p>You have not added anything yet.</p>
          <Link className="button-primary" href="/">Keep browsing</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-layout">
      <div className="cart-lines">
        <div className="cart-lines-heading">
          <h2>{priced.units} {priced.units === 1 ? "item" : "items"} in your bag</h2>
          <Link className="cart-keep-shopping" href="/">Keep browsing</Link>
        </div>
        <OfferNudge text={nudgeText(priced.lines)} />
        {priced.lines.map((line) => {
          const key = lineKey(line.product.id, line.options);
          return <CartItemRow key={key} line={line} onQuantityChange={(next) => updateQuantity(key, next)} onRemove={() => removeItem(key)} />;
        })}
      </div>
      <CartSummary priced={priced} />
    </section>
  );
}
