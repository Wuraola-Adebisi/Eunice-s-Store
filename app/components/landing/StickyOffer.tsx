"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { formatPrice } from "../../lib/products";

export default function StickyOffer({ name, image, priceKobo, arrival, cta }: { name: string; image: string; priceKobo: number; arrival: string; cta: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const anchor = document.querySelector("[data-purchase-anchor]");
    if (!anchor) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    observer.observe(anchor);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("has-buy-bar", visible);
    return () => document.body.classList.remove("has-buy-bar");
  }, [visible]);

  return (
    <div className={visible ? "lp-sticky is-visible" : "lp-sticky"} inert={!visible}>
      <span className="lp-sticky-thumb"><Image src={image} alt="" fill sizes="48px" /></span>
      <div className="lp-sticky-info"><strong>{name}</strong><span>From {formatPrice(priceKobo)}</span></div>
      <span className="lp-sticky-arrival">Get it by <strong>{arrival}</strong></span>
      <button type="button" className="lp-cta lp-cta-small" onClick={() => document.getElementById("buy")?.scrollIntoView({ behavior: "smooth", block: "start" })}>{cta}</button>
    </div>
  );
}
