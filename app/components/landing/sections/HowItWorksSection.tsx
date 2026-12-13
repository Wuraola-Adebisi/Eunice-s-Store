import SectionPhoto from "../SectionPhoto";
import type { ProductRecord } from "../../../lib/cms";
import Timeline from "./Timeline";

export default function HowItWorksSection({ product, photo }: { product: ProductRecord; photo?: string }) {
  const { stepsTitle, steps } = product.landing;
  return (
    <div className={photo ? "lp-wrap sp-split is-flip" : "lp-wrap"}>
      {photo && <SectionPhoto src={photo} alt={product.imageAlt} shape="square" />}
      <div className="sp-body">
        <h2 className={photo ? "lp-h2" : "lp-h2 lp-center"}>{stepsTitle}</h2>
        <Timeline steps={steps} />
      </div>
    </div>
  );
}
