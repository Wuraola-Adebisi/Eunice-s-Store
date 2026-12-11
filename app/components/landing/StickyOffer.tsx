"use client";

import { useEffect, useState } from "react";
import { Price } from "../Price";

type Props = { name: string; priceKobo: number; cta: string };

/** A floating bar that appears once the buy box has scrolled away, and steps aside when the footer comes into view so it never covers it. */
export default function StickyOffer({ name, priceKobo, cta }: Props) {
  const [pastBuyBox, setPastBuyBox] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const visible = pastBuyBox && !atFooter;

  useEffect(() => {
    const anchor = document.querySelector("[data-purchase-anchor]");
    const footer = document.querySelector(".lp-footer");
    const anchorObserver = new IntersectionObserver(([entry]) => setPastBuyBox(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    const footerObserver = new IntersectionObserver(([entry]) => setAtFooter(entry.isIntersecting));
    if (anchor) anchorObserver.observe(anchor);
    if (footer) footerObserver.observe(footer);
    return () => { anchorObserver.disconnect(); footerObserver.disconnect(); };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("has-buy-bar", visible);
    return () => document.body.classList.remove("has-buy-bar");
  }, [visible]);

  return (
    <div className={visible ? "lp-dock is-visible" : "lp-dock"} inert={!visible}>
      <p className="lp-dock-info"><strong>{name}</strong><span><Price kobo={priceKobo} /></span></p>
      <button type="button" className="lp-dock-cta" onClick={() => document.getElementById("buy")?.scrollIntoView({ behavior: "smooth", block: "start" })}>{cta}</button>
    </div>
  );
}
