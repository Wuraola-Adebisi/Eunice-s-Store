import type { ProductRecord } from "../../../lib/cms";
import { bundleSavingFor, freeUnitsFor } from "../../../lib/pricing";
import { offersOf } from "../../../lib/offers";
import { formatPrice } from "../../../lib/products";
import { PriceText } from "../../Price";

/** What this quantity already unlocks, and what one more unit would add. */
export default function OfferNote({ product, qty, freeDelivery }: { product: ProductRecord; qty: number; freeDelivery: boolean }) {
  const gift = product.landing.gift?.name;
  const offers = offersOf(product, gift, freeDelivery);
  const saving = bundleSavingFor(qty, product) + freeUnitsFor(qty, product) * product.priceKobo;
  const got: string[] = [];
  if (saving > 0) got.push(`You save ${formatPrice(saving)}`);
  for (const offer of offers) if ((offer.kind === "delivery" || offer.kind === "gift") && qty >= offer.units) got.push(offer.kind === "gift" && gift ? `Free ${gift.toLowerCase()}` : offer.title);
  const next = offers.filter((offer) => offer.units > qty).sort((a, b) => a.units - b.units)[0];
  if (!got.length && !next) return null;
  return (
    <div className="offer-note">
      {got.length > 0 && <ul>{got.map((item) => <li key={item}><PriceText text={item} /></li>)}</ul>}
      {next && <p>Add {next.units - qty} more: <PriceText text={next.short} /></p>}
    </div>
  );
}
