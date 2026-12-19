import SectionPhoto, { type SectionPicture } from "../SectionPhoto";
import type { ProductRecord } from "../../../lib/cms";
import FeatureIcon from "./FeatureIcon";

/** A row of icon circles, one per benefit. */
export default function FeaturesSection({ product, title, media }: { product: ProductRecord; title: string; media?: SectionPicture }) {
  const { benefits } = product.landing;
  return (
    <div className={media ? "lp-wrap sp-split" : "lp-wrap"}>
      {media && <SectionPhoto {...media} />}
      <div className="sp-body">
      <h2 className={media ? "lp-h2" : "lp-h2 lp-center"}>{title}</h2>
      <ul className={media ? "lp-circles is-grid" : "lp-circles"}>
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
