import type { ProductRecord } from "../../../lib/cms";

export default function HowItWorksSection({ product }: { product: ProductRecord }) {
  const { stepsTitle, steps } = product.landing;
  return (
    <div className="lp-wrap">
      <h2 className="lp-h2 lp-center">{stepsTitle}</h2>
      <ol className="lp-how">
        {steps.map((step, i) => <li key={step.title}><span className="lp-step-num">{i + 1}</span><h3>{step.title}</h3><p>{step.body}</p></li>)}
      </ol>
    </div>
  );
}
