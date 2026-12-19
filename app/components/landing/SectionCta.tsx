"use client";

import Image from "next/image";
import { Price } from "../Price";

type Props = {
  section: string; label: string; note?: string; name: string; image: string;
  rating: { average: number; count: number } | null; priceKobo: number; available: boolean;
};

/**
 * The buy point at the end of a section: the product itself, its price and rating, and one button, so the product stays the hero.
 * It asks the buy box to add, so size and colour are still checked there. When the product can't be bought,
 * it takes the shopper up to the buy box instead, where the restock form is.
 */
export default function SectionCta({ section, label, note, name, image, rating, priceKobo, available }: Props) {
  const onClick = () => {
    if (available) window.dispatchEvent(new Event("buy-box-add"));
    else document.getElementById("buy")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <div className="lp-wrap lp-sec-cta">
      <div className="lp-buycard">
        <span className="lp-buycard-img"><Image src={image} alt="" fill sizes="88px" /></span>
        <span className="lp-buycard-info">
          <strong>{name}</strong>
          <span className="lp-buycard-meta"><b><Price kobo={priceKobo} /></b>{rating && <span className="lp-buycard-stars" aria-label={`Rated ${rating.average.toFixed(1)} out of 5 by ${rating.count} buyers`}>★ {rating.average.toFixed(1)} <em>({rating.count})</em></span>}</span>
        </span>
        <button type="button" className="lp-cta lp-cta-inline lp-buycard-btn" onClick={onClick} data-track="section_cta_click" data-track-label={section}>
          {available ? label : "See when it is back"}
        </button>
      </div>
      {available && note && <p>{note}</p>}
    </div>
  );
}
