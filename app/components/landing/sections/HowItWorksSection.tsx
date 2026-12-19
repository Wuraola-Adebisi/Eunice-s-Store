import SectionPhoto, { type SectionPicture } from "../SectionPhoto";
import type { ProductRecord } from "../../../lib/cms";
import Timeline from "./Timeline";

export default function HowItWorksSection({ product, media }: { product: ProductRecord; media?: SectionPicture }) {
  const { stepsTitle, steps } = product.landing;
  return (
    <div className={media ? "lp-wrap sp-split is-flip" : "lp-wrap"}>
      {media && <SectionPhoto {...media} />}
      <div className="sp-body">
        <h2 className={media ? "lp-h2" : "lp-h2 lp-center"}>{stepsTitle}</h2>
        <Timeline steps={steps} />
      </div>
    </div>
  );
}
