"use client";

import Image from "next/image";
import { Check, Minus } from "lucide-react";
import type { ProductRecord } from "../../../lib/cms";
import { freeUnitsFor, perksAt } from "../../../lib/pricing";
import { formatPrice } from "../../../lib/products";
import { Price } from "../../Price";
import PackArt from "./PackArt";
import { giftLabel, lowerFirst } from "../../../lib/gift";

type Props = { product: ProductRecord; packs: number[]; freeDelivery: boolean };
type Row = { key: string; on: boolean; text: string; isNew: boolean };

/**
 * The packs side by side as a ladder: every perk row lines up across the columns, ticked where the pack
 * has it and dashed where it does not, so it is easy to see what each step up adds.
 * Choosing one sets the pack in the buy box at the top of the page.
 */
export default function PackCards({ product, packs, freeDelivery }: Props) {
  const gift = product.landing.gift;
  const columns = packs.map((count) => {
    const freeUnits = freeUnitsFor(count, product);
    const perks = perksAt(count, product);
    const full = product.priceKobo * count;
    const price = product.priceKobo * (count - freeUnits) - perks.savingKobo;
    return { count, freeUnits, price, full, saving: full - price, delivery: freeDelivery || perks.freeDelivery, gift: perks.gift && !!gift?.name };
  });
  const showDelivery = columns.some((c) => c.delivery);
  const showGift = columns.some((c) => c.gift);
  const showSaving = columns.some((c) => c.saving > 0);
  const best = columns.length > 1 && columns[columns.length - 1].saving > 0 ? columns[columns.length - 1].count : 0;

  const choose = (count: number) => {
    window.dispatchEvent(new CustomEvent("pick-pack", { detail: count }));
    document.getElementById("buy")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="ld-ladder" style={{ "--ld-cols": columns.length } as React.CSSProperties}>
      {columns.map((column, index) => {
        const before = columns[index - 1];
        const rows: Row[] = [];
        if (showDelivery) rows.push({ key: "delivery", on: column.delivery, text: "Free delivery", isNew: column.delivery && !!before && !before.delivery });
        if (showGift) rows.push({ key: "gift", on: column.gift, text: gift?.name ? `Free ${lowerFirst(giftLabel(gift)!)}` : "Free gift", isNew: column.gift && !!before && !before.gift });
        if (showSaving) rows.push({ key: "saving", on: column.saving > 0, text: column.saving > 0 ? `${formatPrice(column.saving)} off` : "Money off", isNew: column.saving > (before?.saving ?? 0) && !!before });
        const name = column.freeUnits > 0 ? `Buy ${column.count - column.freeUnits}, get ${column.freeUnits} free` : column.count === 1 ? "Single" : `Pack of ${column.count}`;
        return (
          <article key={column.count} className={column.count === best ? "ld-col is-best" : "ld-col"}>
            {column.count === best && <span className="ld-flag">Best value</span>}
            <PackArt image={product.image} count={column.count} alt={product.imageAlt} />
            <h3>{name}</h3>
            <p className="ld-price"><Price kobo={column.price} />{column.saving > 0 && <s><Price kobo={column.full} /></s>}</p>
            <p className="ld-each">{column.count > 1 ? <><Price kobo={Math.round(column.price / column.count)} /> each</> : "One piece"}</p>
            {rows.length > 0 && (
              <ul className="ld-perks">
                {rows.map((row) => (
                  <li key={row.key} className={row.on ? (row.isNew ? "is-on is-new" : "is-on") : "is-off"}>
                    {row.on ? <Check size={16} strokeWidth={2.6} aria-hidden="true" /> : <Minus size={16} aria-hidden="true" />}
                    <span>{!row.on && <span className="sr-only">Not included: </span>}{row.text}</span>
                    {row.key === "gift" && row.on && gift?.image && <Image className="ld-gift" src={gift.image} alt="" width={40} height={40} />}
                  </li>
                ))}
              </ul>
            )}
            <button type="button" className="lp-cta ld-pick" onClick={() => choose(column.count)}>{column.count === 1 ? "Get one" : `Get the ${column.count}-pack`}</button>
          </article>
        );
      })}
    </div>
  );
}
