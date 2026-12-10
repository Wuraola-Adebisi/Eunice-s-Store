"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Price } from "../Price";
import { Stars } from "./Graphics";

type Props = { name: string; image: string; priceKobo: number; arrival: string; rating: { average: number; count: number } | null; cta: string };

/** Shows once the buy box has scrolled away, and steps aside when the footer comes into view so it never covers it. */
export default function StickyOffer({ name, image, priceKobo, arrival, rating, cta }: Props) {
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
    <div className={visible ? "lp-sticky is-visible" : "lp-sticky"} inert={!visible}>
      <span className="lp-sticky-thumb"><Image src={image} alt="" fill sizes="48px" /></span>
      <div className="lp-sticky-info">
        {rating && <span className="lp-sticky-rating"><Stars rating={rating.average} /> {rating.average} ({rating.count})</span>}
        <strong>{name}</strong><span>From <Price kobo={priceKobo} /></span>
      </div>
      <span className="lp-sticky-arrival">Get it by <strong>{arrival}</strong></span>
      <button type="button" className="lp-cta lp-cta-small" onClick={() => document.getElementById("buy")?.scrollIntoView({ behavior: "smooth", block: "start" })}>{cta}</button>
    </div>
  );
}
