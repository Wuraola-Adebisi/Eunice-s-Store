"use client";

import { useState } from "react";
import { useCart } from "./useCart";

type Availability = "inStock" | "outOfStock" | "comingSoon";

export default function AddToBagButton({ productId, availability = "inStock" }: { productId: string; availability?: Availability }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const unavailable = availability !== "inStock";

  function handleAdd() {
    if (unavailable) return;
    addItem(productId);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  }

  const label = availability === "outOfStock" ? "Out of stock" : availability === "comingSoon" ? "Coming soon" : added ? "Added to cart ✓" : "Add to cart";
  return <button className={`button-primary add-to-bag ${added ? "is-added" : ""}`} type="button" onClick={handleAdd} disabled={unavailable} aria-live="polite">{label}</button>;
}
