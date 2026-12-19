"use client";

import { Price } from "../Price";

/**
 * A buy button at the end of a product page section, so the shopper never has to scroll back up.
 * It asks the buy box to add, so size and colour are still checked there. When the product can't be
 * bought, it takes the shopper up to the buy box instead, where the restock form is.
 */
export default function SectionCta({ section, label, note, priceKobo, available }: { section: string; label: string; note?: string; priceKobo: number; available: boolean }) {
  const onClick = () => {
    if (available) window.dispatchEvent(new Event("buy-box-add"));
    else document.getElementById("buy")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <div className="lp-wrap lp-sec-cta">
      <button type="button" className="lp-cta lp-cta-inline" onClick={onClick} data-track="section_cta_click" data-track-label={section}>
        {available ? <>{label}<span className="lp-sec-cta-price" aria-hidden="true">·</span><Price kobo={priceKobo} /></> : "See when it is back"}
      </button>
      {available && note && <p>{note}</p>}
    </div>
  );
}
