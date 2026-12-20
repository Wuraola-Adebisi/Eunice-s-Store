"use client";

import Image from "next/image";
import type { ProductRecord } from "../../../lib/cms";
import { formatPrice } from "../../../lib/products";
import { freeUnitsFor, perksAt } from "../../../lib/pricing";
import { packList } from "../../../lib/offers";
import { Price } from "../../Price";

type Props = { product: ProductRecord; packs: number[]; qty: number; freeDelivery: boolean; onPick: (units: number) => void };

/** Small square tiles for picking a pack in the buy box. Each shows how many, the price and the one offer that matters most. */
export default function PackTiles({ product, packs, qty, freeDelivery, onPick }: Props) {
  const gift = product.landing.gift?.name;
  const best = packs[packs.length - 1];
  const list = packList(product) ?? [];
  return (
    <fieldset className="pk-tiles" style={{ "--pk-cols": packs.length } as React.CSSProperties}>
      <legend>Choose a pack</legend>
      {packs.map((units) => {
        const perks = perksAt(units, product);
        const full = product.priceKobo * units;
        const pay = product.priceKobo * (units - freeUnitsFor(units, product)) - perks.savingKobo;
        const percent = list.find((pack) => pack.units === units)?.savePercent;
        const tag = pay < full ? `${percent ? `${percent}% off` : `Save ${formatPrice(full - pay)}`}${perks.gift && gift ? " + gift" : ""}` : perks.gift && gift ? "Free gift" : perks.freeDelivery && !freeDelivery ? "Free delivery" : "";
        const selected = qty === units;
        return (
          <label key={units} className={selected ? "pk-tile is-selected" : "pk-tile"}>
            <input type="radio" name="pack" checked={selected} onChange={() => onPick(units)} />
            {units === best && packs.length > 1 && tag && <span className="pk-flag">Best value</span>}
            <span className="pk-stack" aria-hidden="true">
              {Array.from({ length: Math.min(units, 3) }, (_, i) => <Image key={i} src={product.image} alt="" width={64} height={64} />)}
            </span>
            <span className="pk-name">{units === 1 ? "Single" : `Pack of ${units}`}</span>
            <span className="pk-price"><Price kobo={pay} /></span>
            {tag ? <span className="pk-tag">{tag}</span> : <span className="pk-tag is-empty" aria-hidden="true" />}
          </label>
        );
      })}
    </fieldset>
  );
}
