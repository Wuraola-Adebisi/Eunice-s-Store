"use client";

import MiniSuggestions from "./MiniSuggestions";
import { gaEvent, naira, variantOf } from "../lib/analytics";
import { KeepBrowsing } from "./HomeLink";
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
          <h2>Your bag is waiting for something good.</h2>
          <p>Nothing in here yet. Here are a few pieces people are loving right now.</p>
          <MiniSuggestions title="Popular right now" />
          <KeepBrowsing className="button-primary" />
        </div>
      </section>
    );
  }

  return (
    <section className="cart-layout">
      <div className="cart-lines">
        <div className="cart-lines-heading">
          <h2>{priced.units} {priced.units === 1 ? "item" : "items"} in your bag</h2>
          <KeepBrowsing className="cart-keep-shopping" whenFocused="hide" />
        </div>
        <OfferNudge text={nudgeText(priced.lines)} />
        {priced.lines.map((line) => {
          const key = lineKey(line.product.id, line.options);
          return <CartItemRow key={key} line={line} onQuantityChange={(next) => updateQuantity(key, next)} onRemove={() => { gaEvent("remove_from_cart", { currency: "NGN", value: naira(line.totalKobo), items: [{ item_id: line.product.id, item_name: line.product.name, quantity: line.quantity, item_variant: variantOf(line.options) }] }); removeItem(key); }} />;
        })}
      </div>
      <CartSummary priced={priced} />
    </section>
  );
}
