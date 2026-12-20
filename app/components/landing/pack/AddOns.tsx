"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import type { ProductRecord } from "../../../lib/cms";
import { Price } from "../../Price";

type Props = { items: ProductRecord[]; picked: string[]; onToggle: (id: string) => void };

/** Tick-box extras under the packs, such as storage bags with a pump. Each one goes into the cart at its own price. */
export default function AddOns({ items, picked, onToggle }: Props) {
  if (!items.length) return null;
  return (
    <fieldset className="lp-addons">
      <legend>Complete your set</legend>
      {items.map((item) => {
        const on = picked.includes(item.id);
        return (
          <label key={item.id} className={`lp-addon ${on ? "is-on" : ""}`}>
            <input type="checkbox" checked={on} onChange={() => onToggle(item.id)} />
            <span className="lp-addon-box" aria-hidden="true">{on && <Check size={14} strokeWidth={3} />}</span>
            {item.image && <Image className="lp-addon-img" src={item.image} alt="" width={56} height={70} />}
            <span className="lp-addon-text">
              <strong>{item.name}</strong>
              {item.tagline && <small>{item.tagline}</small>}
            </span>
            <span className="lp-addon-price">+<Price kobo={item.priceKobo} /></span>
          </label>
        );
      })}
    </fieldset>
  );
}
