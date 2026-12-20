import type { ProductRecord } from "../../../lib/cms";
import { freeUnitsFor, perksAt } from "../../../lib/pricing";
import { offersOf } from "../../../lib/offers";
import { formatPrice } from "../../../lib/products";
import { PriceText } from "../../Price";
import { giftLabel, lowerFirst } from "../../../lib/gift";

/** What this quantity already unlocks, and what one more unit would add. */
export default function OfferNote({ product, qty, freeDelivery }: { product: ProductRecord; qty: number; freeDelivery: boolean }) {
  const gift = giftLabel(product.landing.gift);
  const offers = offersOf(product, gift, freeDelivery);
  const perks = perksAt(qty, product);
  const saving = perks.savingKobo + freeUnitsFor(qty, product) * product.priceKobo;
  const got: string[] = [];
  if (saving > 0) got.push(`You save ${formatPrice(saving)}`);
  if (freeDelivery || perks.freeDelivery) got.push("Free delivery");
  if (perks.gift && gift) got.push(`Free ${lowerFirst(gift)}`);
  const next = offers.filter((offer) => offer.units > qty).sort((a, b) => a.units - b.units)[0];
  if (!got.length && !next) return null;
  return (
    <div className="offer-note">
      {got.length > 0 && <ul>{got.map((item) => <li key={item}><PriceText text={item} /></li>)}</ul>}
      {next && <p>Add {next.units - qty} more: <PriceText text={next.short} /></p>}
    </div>
  );
}
