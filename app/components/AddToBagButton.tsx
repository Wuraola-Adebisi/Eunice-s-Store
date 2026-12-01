"use client";

import { useState } from "react";
import { useCart } from "./useCart";

type Availability = "inStock" | "outOfStock" | "comingSoon";

export default function AddToBagButton({ productId, availability = "inStock" }: { productId: string; availability?: Availability }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const unavailable = availability !== "inStock";

  function handleAdd() {
    if (unavailable) return;
    for (let index = 0; index < quantity; index += 1) addItem(productId);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  const label = availability === "outOfStock" ? "Out of stock" : availability === "comingSoon" ? "Coming soon" : added ? `${quantity} ${quantity === 1 ? "item" : "items"} added to cart ✓` : "Add to cart";

  return (
    <div className="product-purchase">
      <div className="product-quantity">
        <span id="product-quantity-label">Quantity</span>
        <div className="quantity-stepper">
          <button type="button" onClick={() => setQuantity((current) => Math.max(1, current - 1))} disabled={unavailable || quantity <= 1} aria-label="Decrease quantity">−</button>
          <output aria-labelledby="product-quantity-label" aria-live="polite">{quantity}</output>
          <button type="button" onClick={() => setQuantity((current) => Math.min(99, current + 1))} disabled={unavailable || quantity >= 99} aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button className={`button-primary add-to-bag ${added ? "is-added" : ""}`} type="button" onClick={handleAdd} disabled={unavailable} aria-live="polite">{label}</button>
      {added && <p className="add-to-cart-feedback" role="status"><a href="/cart">View your cart</a> or keep browsing.</p>}
    </div>
  );
}
