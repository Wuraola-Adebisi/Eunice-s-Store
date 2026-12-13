import SectionPhoto from "../SectionPhoto";
import type { ProductRecord } from "../../../lib/cms";
import FeatureIcon from "./FeatureIcon";

/** A row of icon circles, one per benefit. */
export default function FeaturesSection({ product, title, photo }: { product: ProductRecord; title: string; photo?: string }) {
  const { benefits } = product.landing;
  return (
    <div className={photo ? "lp-wrap sp-split" : "lp-wrap"}>
      {photo && <SectionPhoto src={photo} alt={product.imageAlt} />}
      <div className="sp-body">
      <h2 className={photo ? "lp-h2" : "lp-h2 lp-center"}>{title}</h2>
      <ul className={photo ? "lp-circles is-grid" : "lp-circles"}>
        {benefits.slice(0, 4).map((item) => (
          <li key={item.title}>
            <span className="lp-circle"><FeatureIcon name={item.icon} /></span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ul>
      </div>
    </div>
  );
}
