"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { formatPrice } from "../lib/products";
import { lineKey } from "../lib/pricing";
import { useCart } from "./useCart";
import { useDialog } from "./useDialog";
import { usePricedCart } from "./StoreData";
import OfferNudge, { nudgeText } from "./OfferNudge";

const HOME = { type: "home" as const };

export default function CartDrawer() {
  const { items, count, updateQuantity, removeItem, drawerOpen, closeDrawer } = useCart();
  const ref = useDialog<HTMLElement>(drawerOpen, closeDrawer);
  
  const priced = usePricedCart(items, HOME);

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
            <p>Your cart is empty.</p>
            <Link className="button-primary" href="/" onClick={closeDrawer}>Keep browsing</Link>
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
                      <span>{formatPrice(line.totalKobo)}{line.freeUnits > 0 && <em className="free-tag">{line.freeUnits} free</em>}</span>
                      <div className="drawer-line-controls">
                        <div className="quantity-stepper is-small">
                          <button type="button" aria-label={`Decrease quantity of ${line.product.name}`} onClick={() => updateQuantity(key, line.quantity - 1)}><Minus size={16} aria-hidden="true" /></button>
                          <output aria-live="polite">{line.quantity}</output>
                          <button type="button" aria-label={`Increase quantity of ${line.product.name}`} onClick={() => updateQuantity(key, line.quantity + 1)}><Plus size={16} aria-hidden="true" /></button>
                        </div>
                        <button type="button" className="remove-link" onClick={() => removeItem(key)}>Remove</button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="drawer-foot">
              {priced.savingsKobo > 0 && <div className="drawer-saved"><span>You saved</span><strong>{formatPrice(priced.savingsKobo)}</strong></div>}
              <div className="drawer-subtotal"><span>Subtotal</span><strong>{formatPrice(priced.subtotalKobo)}</strong></div>
              <p>{priced.freeDelivery ? "Delivery is free on this order." : "Delivery is added at checkout, based on park pickup or home delivery."}</p>
              <Link className="button-primary" href="/checkout" onClick={closeDrawer}>Checkout</Link>
              <Link className="button-secondary" href="/cart" onClick={closeDrawer}>View cart</Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
