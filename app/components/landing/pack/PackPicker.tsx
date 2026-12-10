import Image from "next/image";
import type { ProductRecord } from "../../../lib/cms";
import { bundleSavingFor, freeUnitsFor } from "../../../lib/pricing";
import { formatPrice } from "../../../lib/products";
import { Price, PriceText } from "../../Price";
import PackArt from "./PackArt";

type Props = { product: ProductRecord; packs: number[]; qty: number; onPick: (count: number) => void; freeDelivery: boolean };

function tagFor(index: number, total: number, saving: number, count: number) {
  if (total < 2 || saving <= 0 || count === 1) return "";
  if (index === total - 1) return "Best value";
  return "Most popular";
}

/** The "how many?" choice: pack art, what each pack unlocks, the price per piece and any free gift. */
export default function PackPicker({ product, packs, qty, onPick, freeDelivery }: Props) {
  const gift = product.landing.gift;
  const minDelivery = freeDelivery ? 1 : product.freeDeliveryMinUnits ?? 0;
  const minGift = product.giftMinUnits ?? 0;
  return (
    <fieldset className="lp-packs">
      <legend>How many?</legend>
      {packs.map((count, index) => {
        const freeUnits = freeUnitsFor(count, product);
        const saving = bundleSavingFor(count, product);
        const price = product.priceKobo * (count - freeUnits) - saving;
        const selected = qty === count;
        const hasGift = Boolean(minGift && count >= minGift && gift?.name);
        const perks: string[] = [];
        if (saving > 0) perks.push(`Save ${formatPrice(saving)}`);
        if (minDelivery && count >= minDelivery) perks.push("Free delivery");
        const tag = tagFor(index, packs.length, saving + freeUnits, count);
        return (
          <label key={count} className={selected ? "lp-pack is-selected" : "lp-pack"}>
            <input type="radio" name="pack" checked={selected} onChange={() => onPick(count)} />
            <PackArt image={product.image} count={count} alt={product.imageAlt} />
            <span className="lp-pack-main">
              <span className="lp-pack-title">{freeUnits > 0 ? `Buy ${count - freeUnits}, get ${freeUnits} free` : count === 1 ? "Just 1" : `Buy ${count}`}</span>
              {count > 1 && <span className="lp-pack-each"><Price kobo={Math.round(price / count)} /> each</span>}
              {perks.length > 0 && <span className="lp-pack-perks">{perks.map((perk) => <em key={perk}><PriceText text={perk} /></em>)}</span>}
            </span>
            <span className="lp-pack-price"><Price kobo={price} />{(freeUnits > 0 || saving > 0) && <s><Price kobo={product.priceKobo * count} /></s>}</span>
            {tag && <span className="lp-pack-flag">{tag}</span>}
            {hasGift && gift && (
              <span className="lp-pack-gift">
                {gift.image ? <Image src={gift.image} alt="" width={36} height={36} /> : <span className="lp-pack-gift-dot" aria-hidden="true">+</span>}
                <span>Free gift: <strong>{gift.name}</strong></span>
              </span>
            )}
          </label>
        );
      })}
    </fieldset>
  );
}
