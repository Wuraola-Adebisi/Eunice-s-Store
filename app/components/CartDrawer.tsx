"use client";

import MiniSuggestions from "./MiniSuggestions";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";

import { lineKey } from "../lib/pricing";
import { gaEvent, naira, variantOf } from "../lib/analytics";
import { useEffect } from "react";
import { useCart } from "./useCart";
import { useDialog } from "./useDialog";
import { usePricedCart } from "./StoreData";
import OfferNudge, { nudgeText } from "./OfferNudge";
import { Price } from "./Price";
import DeliveryFeeNote from "./DeliveryFeeNote";
import { KeepBrowsing } from "./HomeLink";

const HOME = { type: "home" as const };

export default function CartDrawer() {
  const { items, count, updateQuantity, removeItem, drawerOpen, closeDrawer } = useCart();
  const ref = useDialog<HTMLElement>(drawerOpen, closeDrawer);
  
  const priced = usePricedCart(items, HOME);

  // GA4: the cart was looked at. Sent each time the drawer opens with something in it.
  useEffect(() => {
    if (drawerOpen && priced.lines.length) gaEvent("view_cart", { currency: "NGN", value: naira(priced.totalKobo), items: priced.lines.map((l) => ({ item_id: l.product.id, item_name: l.product.name, quantity: l.quantity, item_variant: variantOf(l.options) })) });
    // Only when it opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drawerOpen]);

  if (!drawerOpen) return null;

  return (
    <div className="drawer-root">
      <button type="button" className="drawer-backdrop" aria-label="Close cart" tabIndex={-1} onClick={closeDrawer} />
      <aside ref={ref} className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" tabIndex={-1}>
        <span className="sheet-handle" aria-hidden="true" />
        <div className="drawer-head">
          <h2 id="drawer-title">Your cart <span>({count})</span></h2>
          <button type="button" className="icon-button" aria-label="Close cart" onClick={closeDrawer}><X size={22} aria-hidden="true" /></button>
        </div>

        {priced.lines.length === 0 ? (
          <div className="drawer-empty">
            <ShoppingBag className="empty-icon" size={40} aria-hidden="true" />
            <p className="empty-title">Your cart is waiting for something good.</p>
            <p className="empty-text">Start with what people are loving right now.</p>
            <MiniSuggestions title="Popular right now" onPick={closeDrawer} />
            <KeepBrowsing className="button-primary" onClick={closeDrawer} />
          </div>
        ) : (
          <>
            <OfferNudge text={nudgeText(priced.lines)} />
            <ul className="drawer-lines">
              {priced.lines.map((line) => {
                const key = lineKey(line.product.id, line.options);
                const optionText = Object.values(line.options).join(" · ");
                return (
                  <li className="drawer-line" key={key}>
                    <div className="drawer-line-image" data-tone={line.product.tone ?? "sky"}>
                      <Image src={line.product.image} alt={line.product.imageAlt} fill sizes="80px" />
                    </div>
                    <div className="drawer-line-info">
                      <strong>{line.product.name}</strong>
                      {optionText && <span className="drawer-line-options">{optionText}</span>}
                      <span><Price kobo={line.totalKobo}/>{line.freeUnits > 0 && <em className="free-tag">{line.freeUnits} free</em>}</span>
                      <div className="drawer-line-controls">
                        <div className="quantity-stepper is-small">
                          <button type="button" aria-label={`Decrease quantity of ${line.product.name}`} onClick={() => updateQuantity(key, line.quantity - 1)}><Minus size={16} aria-hidden="true" /></button>
                          <output aria-live="polite">{line.quantity}</output>
                          <button type="button" aria-label={`Increase quantity of ${line.product.name}`} onClick={() => updateQuantity(key, line.quantity + 1)}><Plus size={16} aria-hidden="true" /></button>
                        </div>
                        <button type="button" className="remove-link" onClick={() => { gaEvent("remove_from_cart", { currency: "NGN", value: naira(line.totalKobo), items: [{ item_id: line.product.id, item_name: line.product.name, quantity: line.quantity, item_variant: variantOf(line.options) }] }); removeItem(key); }}>Remove</button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <MiniSuggestions title="Pairs well with your order" inCart={priced.lines.map((l) => l.product.id)} limit={2} onPick={closeDrawer} />
            <div className="drawer-foot">
              {priced.savingsKobo > 0 && <div className="drawer-saved"><span>You saved</span><strong><Price kobo={priced.savingsKobo}/></strong></div>}
              <div className="drawer-subtotal"><span>Subtotal</span><strong><Price kobo={priced.subtotalKobo}/></strong></div>
              <DeliveryFeeNote free={priced.freeDelivery} />
              <Link className="button-primary" href="/checkout" onClick={closeDrawer}>Checkout</Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
