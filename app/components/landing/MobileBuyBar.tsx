"use client";

import { useEffect, useState } from "react";
import { Price } from "../Price";

/**
 * Phones only: once the add to cart button scrolls out of view, a slim bar keeps it in reach.
 * Its button asks the buy box to add, so size and colour are still checked there.
 */
export default function MobileBuyBar({ name, priceKobo, disabled }: { name: string; priceKobo: number; disabled: boolean }) {
  const [pastButton, setPastButton] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const visible = pastButton && !atFooter;

  useEffect(() => {
    const button = document.querySelector("[data-buy-row]");
    const footer = document.querySelector(".lp-footer");
    const onButton = new IntersectionObserver(([entry]) => setPastButton(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    const onFooter = new IntersectionObserver(([entry]) => setAtFooter(entry.isIntersecting));
    if (button) onButton.observe(button);
    if (footer) onFooter.observe(footer);
    return () => { onButton.disconnect(); onFooter.disconnect(); };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("has-mobile-buy", visible);
    return () => document.body.classList.remove("has-mobile-buy");
  }, [visible]);

  return (
    <div className={visible ? "mb-bar is-visible" : "mb-bar"} inert={!visible}>
      <p className="mb-info"><strong>{name}</strong><span><Price kobo={priceKobo} /></span></p>
      <button type="button" className="lp-cta mb-cta" disabled={disabled} onClick={() => window.dispatchEvent(new Event("buy-box-add"))}>Add to cart</button>
    </div>
  );
}
