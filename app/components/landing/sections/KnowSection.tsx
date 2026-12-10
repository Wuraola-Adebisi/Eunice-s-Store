import type { ProductRecord } from "../../../lib/cms";
import { formatPrice } from "../../../lib/products";
import { PriceText } from "../../Price";
import HowToOrder from "./HowToOrder";

type Props = { product: ProductRecord; title: string; details: string; order: string; steps: string };

function specsOf(product: ProductRecord): [string, string][] {
  const { landing } = product;
  const stock = product.availability === "inStock" ? "In stock" : product.availability === "comingSoon" ? "Coming soon" : "Sold out";
  return [
    ...(landing.specs ?? []),
    ["Price", formatPrice(product.priceKobo)],
    ...landing.options.map((o) => [o.name, o.values.join(", ")] as [string, string]),
    ["Availability", stock],
  ];
}

export default function KnowSection({ product, title, details, order, steps }: Props) {
  return (
    <div className="lp-wrap">
      <h2 className="lp-h2 lp-center">{title}</h2>
      <div className="lp-know">
        <article className="lp-know-card">
          <h3>{details}</h3>
          <dl className="lp-specs">{specsOf(product).map(([k, v]) => <div key={k}><dt>{k}</dt><dd><PriceText text={v} /></dd></div>)}</dl>
        </article>
        <article className="lp-know-card">
          <h3>{order}</h3>
          <HowToOrder steps={steps} />
        </article>
      </div>
    </div>
  );
}
