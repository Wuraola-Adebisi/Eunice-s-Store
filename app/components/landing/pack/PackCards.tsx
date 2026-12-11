"use client";

import Image from "next/image";
import type { ProductRecord } from "../../../lib/cms";
import { freeUnitsFor, perksAt } from "../../../lib/pricing";
import { formatPrice } from "../../../lib/products";
import { Price, PriceText } from "../../Price";
import PackArt from "./PackArt";

type Props = { product: ProductRecord; packs: number[]; freeDelivery: boolean };

function tagFor(index: number, total: number, saving: number, count: number) {
  if (total < 2 || saving <= 0 || count === 1) return "";
  if (index === total - 1) return "Best value";
  return "Most popular";
}

/** The bundle offers as cards. Choosing one sets the quantity in the buy box at the top of the page. */
export default function PackCards({ product, packs, freeDelivery }: Props) {
  const gift = product.landing.gift;
  const choose = (count: number) => {
    window.dispatchEvent(new CustomEvent("pick-pack", { detail: count }));
    document.getElementById("buy")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <div className="pack-cards">
      {packs.map((count, index) => {
        const freeUnits = freeUnitsFor(count, product);
        const perks = perksAt(count, product);
        const saving = perks.savingKobo;
        const price = product.priceKobo * (count - freeUnits) - saving;
        const hasGift = Boolean(perks.gift && gift?.name);
        const tags: string[] = [];
        if (saving > 0) tags.push(`Save ${formatPrice(saving)}`);
        if (freeDelivery || perks.freeDelivery) tags.push("Free delivery");
        const tag = tagFor(index, packs.length, saving + freeUnits, count);
        return (
          <button type="button" key={count} className="lp-pack" onClick={() => choose(count)}>
            <PackArt image={product.image} count={count} alt={product.imageAlt} />
            <span className="lp-pack-main">
              <span className="lp-pack-title">{freeUnits > 0 ? `Buy ${count - freeUnits}, get ${freeUnits} free` : count === 1 ? "Just 1" : `Buy ${count}`}</span>
              {count > 1 && <span className="lp-pack-each"><Price kobo={Math.round(price / count)} /> each</span>}
              {tags.length > 0 && <span className="lp-pack-perks">{tags.map((tag) => <em key={tag}><PriceText text={tag} /></em>)}</span>}
            </span>
            <span className="lp-pack-price"><Price kobo={price} />{(freeUnits > 0 || saving > 0) && <s><Price kobo={product.priceKobo * count} /></s>}</span>
            {tag && <span className="lp-pack-flag">{tag}</span>}
            {hasGift && gift && (
              <span className="lp-pack-gift">
                {gift.image ? <Image src={gift.image} alt="" width={36} height={36} /> : <span className="lp-pack-gift-dot" aria-hidden="true">+</span>}
                <span>Free gift: <strong>{gift.name}</strong></span>
              </span>
            )}
            <span className="pack-pick">Choose this pack</span>
          </button>
        );
      })}
    </div>
  );
}
