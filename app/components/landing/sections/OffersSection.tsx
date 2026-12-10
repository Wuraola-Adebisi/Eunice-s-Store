import type { ProductRecord } from "../../../lib/cms";
import PackCards from "../pack/PackCards";

/** The bundle deals, shown after the buyer knows what the product is. */
export default function OffersSection({ product, packs, freeDelivery }: { product: ProductRecord; packs: number[]; freeDelivery: boolean }) {
  return (
    <div className="lp-wrap">
      <h2 className="lp-h2 lp-center">Buy more, get more</h2>
      <p className="lp-center lp-lead">Pick a pack and we set the quantity for you. The saving comes off at checkout.</p>
      <PackCards product={product} packs={packs} freeDelivery={freeDelivery} />
    </div>
  );
}
