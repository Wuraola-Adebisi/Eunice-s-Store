import type { ProductRecord } from "../../../lib/cms";
import { toClientProduct } from "../../../lib/cms";
import ProductCard from "../../ProductCard";

export default function RelatedSection({ related, title = "You may also like" }: { related: ProductRecord[]; title?: string }) {
  return (
    <div className="lp-wrap">
      <h2 className="lp-h2 lp-center">{title}</h2>
      <div className="product-grid-2 home-grid">{related.map((r) => <ProductCard key={r.id} product={toClientProduct(r)} />)}</div>
    </div>
  );
}
