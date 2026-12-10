import type { ProductRecord } from "../../../lib/cms";
import FeatureIcon from "./FeatureIcon";

/** A row of icon circles, one per benefit. */
export default function FeaturesSection({ product, title }: { product: ProductRecord; title: string }) {
  const { benefits } = product.landing;
  return (
    <div className="lp-wrap">
      <h2 className="lp-h2 lp-center">{title}</h2>
      <ul className="lp-circles">
        {benefits.slice(0, 4).map((item) => (
          <li key={item.title}>
            <span className="lp-circle"><FeatureIcon name={item.icon} /></span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
