import type { ProductRecord } from "../../../lib/cms";

export default function FeaturesSection({ product }: { product: ProductRecord }) {
  const { benefits } = product.landing;
  return (
    <div className="lp-wrap">
      <h2 className="lp-h2 lp-center">What you get</h2>
      <ul className="lp-features">
        {benefits.slice(0, 4).map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.body}</p></li>)}
      </ul>
    </div>
  );
}
