"use client";

import { useState } from "react";
import { useCart } from "./useCart";

export default function AddToBagButton({ productId }: { productId: string }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(productId);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  }

  return <button className={`button-primary add-to-bag ${added ? "is-added" : ""}`} type="button" onClick={handleAdd} aria-live="polite">{added ? "Added to cart ✓" : "Add to cart"}</button>;
}
