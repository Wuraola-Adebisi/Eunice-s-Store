"use client";

import { Heart } from "lucide-react";
import { useState } from "react";
import { useWishlist } from "./WishlistProvider";

export default function WishlistButton({ productId, name, label }: { productId: string; name: string; label?: string }) {
  const { has, toggle } = useWishlist();
  const [pop, setPop] = useState(false);
  const saved = has(productId);

  function handleClick() {
    toggle(productId);
    setPop(true);
    window.setTimeout(() => setPop(false), 450);
  }

  return (
    <button
      type="button"
      className={`wishlist-button ${label ? "has-label" : ""} ${pop ? "is-pop" : ""}`}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from saved items` : `Save ${name}`}
      onClick={handleClick}
    >
      <Heart size={20} strokeWidth={1.9} fill={saved ? "currentColor" : "none"} aria-hidden="true" />
      {label && <span>{saved ? "Saved" : label}</span>}
    </button>
  );
}
