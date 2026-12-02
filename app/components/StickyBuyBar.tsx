"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { StoreProduct } from "../lib/products";
import { formatPrice } from "../lib/products";
import AddToBagButton from "./AddToBagButton";

/** Keeps the price and Add to cart within thumb reach once the main buy box scrolls away (phones and tablets). */
export default function StickyBuyBar({ product }: { product: StoreProduct }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const anchor = document.querySelector("[data-purchase-anchor]");
    if (!anchor) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(anchor);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("has-buy-bar", visible);
    return () => document.body.classList.remove("has-buy-bar");
  }, [visible]);

  return (
    <div className={visible ? "buy-bar is-visible" : "buy-bar"} inert={!visible} data-tone={product.tone ?? "sky"}>
      <span className="buy-bar-thumb"><Image src={product.image} alt="" fill sizes="48px" /></span>
      <div className="buy-bar-info">
        <strong>{product.name}</strong>
        <span>{formatPrice(product.priceKobo)}</span>
      </div>
      <AddToBagButton productId={product.id} availability={product.availability} />
    </div>
  );
}
