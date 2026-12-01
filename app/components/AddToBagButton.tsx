"use client";

import { useId, useState } from "react";
import { useCart } from "./useCart";

type Availability = "inStock" | "outOfStock" | "comingSoon";

type Props = {
  productId: string;
  availability?: Availability;
  /** Show the quantity stepper (product page). Cards and rows add one item. */
  showQuantity?: boolean;
  /** Optional price chip shown between the stepper and the button. */
  price?: string;
  variant?: "primary" | "light";
};

export default function AddToBagButton({ productId, availability = "inStock", showQuantity = false, price, variant = "primary" }: Props) {
  const { addItem } = useCart();
  const labelId = useId();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const unavailable = availability !== "inStock";

  function handleAdd() {
    if (unavailable) return;
    for (let index = 0; index < quantity; index += 1) addItem(productId);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  const label = availability === "outOfStock"
    ? "Out of stock"
    : availability === "comingSoon"
      ? "Coming soon"
      : added
        ? showQuantity ? `${quantity} ${quantity === 1 ? "item" : "items"} added` : "Added to cart"
        : "Add to cart";

  const style = variant === "light" ? "button-light" : "button-primary";

  return (
    <div className={showQuantity ? "product-purchase" : "product-purchase is-compact"}>
      {showQuantity && (
        <div className="product-quantity">
          <span id={labelId}>Quantity</span>
          <div className="quantity-stepper">
            <button type="button" onClick={() => setQuantity((current) => Math.max(1, current - 1))} disabled={unavailable || quantity <= 1} aria-label="Decrease quantity">−</button>
            <output aria-labelledby={labelId} aria-live="polite">{quantity}</output>
            <button type="button" onClick={() => setQuantity((current) => Math.min(99, current + 1))} disabled={unavailable || quantity >= 99} aria-label="Increase quantity">+</button>
          </div>
        </div>
      )}
      {showQuantity && price && <span className="purchase-price">{price}</span>}
      <button className={`${style} add-to-bag ${added ? "is-added" : ""}`} type="button" onClick={handleAdd} disabled={unavailable} aria-live="polite">{label}</button>
      {showQuantity && added && <p className="add-to-cart-feedback" role="status"><a href="/cart">View your cart</a> or keep browsing.</p>}
    </div>
  );
}
