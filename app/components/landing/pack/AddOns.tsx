"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import type { ProductRecord } from "../../../lib/cms";
import { Price } from "../../Price";

type Props = { items: ProductRecord[]; picked: string[]; onToggle: (id: string) => void; boughtTogether?: boolean };

/**
 * Tick-box extras under the packs, such as storage bags with a pump. Each one goes into the cart at its own price.
 * The heading only says "Frequently bought together" when real orders back it up (worked out on the server).
 */
export default function AddOns({ items, picked, onToggle, boughtTogether = false }: Props) {
  if (!items.length) return null;
  return (
    <fieldset className="lp-addons">
      <legend>{boughtTogether ? "Frequently bought together" : "Complete your set"}</legend>
      {items.map((item) => {
        const on = picked.includes(item.id);
        return (
          <label key={item.id} className={`lp-addon ${on ? "is-on" : ""}`}>
            <input type="checkbox" checked={on} onChange={() => onToggle(item.id)} />
            <span className="lp-addon-box" aria-hidden="true">{on && <Check size={14} strokeWidth={3} />}</span>
            {item.image && <Image className="lp-addon-img" src={item.image} alt="" width={56} height={70} />}
            <span className="lp-addon-text">
              <strong>{item.name}</strong>
              {(item.addOnNote || item.tagline) && <small>{item.addOnNote || item.tagline}</small>}
            </span>
            <span className="lp-addon-price">+<Price kobo={item.priceKobo} /></span>
          </label>
        );
      })}
    </fieldset>
  );
}
