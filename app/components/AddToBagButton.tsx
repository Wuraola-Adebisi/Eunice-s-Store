"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";

export default function AddToBagButton({ productId }: { productId: string }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(productId);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <button className="button-primary add-to-bag" type="button" onClick={handleAdd}>
      {added ? "Added to bag" : "Add to bag"}
    </button>
  );
}
