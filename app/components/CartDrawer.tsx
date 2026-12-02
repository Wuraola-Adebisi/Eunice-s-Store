"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { formatPrice } from "../lib/products";
import { getStoreProducts } from "../lib/store-content";
import { useCart } from "./useCart";
import { useDialog } from "./useDialog";

export default function CartDrawer() {
  const { items, count, updateQuantity, removeItem, drawerOpen, closeDrawer } = useCart();
  const ref = useDialog<HTMLElement>(drawerOpen, closeDrawer);

  if (!drawerOpen) return null;

  const catalogue = getStoreProducts();
  const lines = items.flatMap((line) => {
    const product = catalogue.find((item) => item.id === line.productId);
    return product ? [{ ...line, product }] : [];
  });
  const subtotal = lines.reduce((total, line) => total + line.product.priceKobo * line.quantity, 0);

  return (
    <div className="drawer-root">
      <button type="button" className="drawer-backdrop" aria-label="Close cart" tabIndex={-1} onClick={closeDrawer} />
      <aside ref={ref} className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" tabIndex={-1}>
        <span className="sheet-handle" aria-hidden="true" />
        <div className="drawer-head">
          <h2 id="drawer-title">Your cart <span>({count})</span></h2>
          <button type="button" className="icon-button" aria-label="Close cart" onClick={closeDrawer}><X size={22} aria-hidden="true" /></button>
        </div>

        {lines.length === 0 ? (
          <div className="drawer-empty">
            <p>Your cart is empty.</p>
            <Link className="button-primary" href="/shop" onClick={closeDrawer}>Explore the collection</Link>
          </div>
        ) : (
          <>
            <ul className="drawer-lines">
              {lines.map(({ product, quantity }) => (
                <li className="drawer-line" key={product.id}>
                  <div className="drawer-line-image" data-tone={product.tone ?? "sky"}>
                    <Image src={product.image} alt={product.imageAlt} fill sizes="80px" />
                  </div>
                  <div className="drawer-line-info">
                    <strong>{product.name}</strong>
                    <span>{formatPrice(product.priceKobo * quantity)}</span>
                    <div className="drawer-line-controls">
                      <div className="quantity-stepper is-small">
                        <button type="button" aria-label={`Decrease quantity of ${product.name}`} onClick={() => updateQuantity(product.id, quantity - 1)}><Minus size={16} aria-hidden="true" /></button>
                        <output aria-live="polite">{quantity}</output>
                        <button type="button" aria-label={`Increase quantity of ${product.name}`} onClick={() => updateQuantity(product.id, quantity + 1)}><Plus size={16} aria-hidden="true" /></button>
                      </div>
                      <button type="button" className="remove-link" onClick={() => removeItem(product.id)}>Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="drawer-foot">
              <div className="drawer-subtotal"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
              <p>Delivery and offer codes are added in your cart.</p>
              <Link className="button-primary" href="/cart" onClick={closeDrawer}>View cart</Link>
              <button type="button" className="button-secondary" onClick={closeDrawer}>Keep shopping</button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
