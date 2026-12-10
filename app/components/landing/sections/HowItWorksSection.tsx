import type { ProductRecord } from "../../../lib/cms";
import Timeline from "./Timeline";

export default function HowItWorksSection({ product }: { product: ProductRecord }) {
  const { stepsTitle, steps } = product.landing;
  return (
    <div className="lp-wrap">
      <h2 className="lp-h2 lp-center">{stepsTitle}</h2>
      <Timeline steps={steps} />
    </div>
  );
}
