import type { ProductRecord } from "../../../lib/cms";
import PackCards from "../pack/PackCards";

/** The bundle deals, shown after the buyer knows what the product is. */
export default function OffersSection({ product, packs, freeDelivery, title, lead }: { product: ProductRecord; packs: number[]; freeDelivery: boolean; title: string; lead: string }) {
  return (
    <div className="lp-wrap">
      <h2 className="lp-h2 lp-center">{title}</h2>
      <p className="lp-center lp-lead">{lead}</p>
      <PackCards product={product} packs={packs} freeDelivery={freeDelivery} />
    </div>
  );
}
