import Image from "next/image";
import type { ProductRecord } from "../../../lib/cms";

export default function WhySection({ problem, image }: { problem: NonNullable<ProductRecord["landing"]["problem"]>; image: string }) {
  return (
    <div className="lp-wrap lp-split lp-problem">
      <div className="lp-photo"><Image src={image} alt="" fill sizes="(max-width: 860px) 100vw, 45vw" /></div>
      <div className="lp-copy">
        <h2 className="lp-h2">{problem.title}</h2>
        <ol className="lp-numbered">{problem.points.map((point, i) => <li key={point.title}><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><div><h3>{point.title}</h3><p>{point.body}</p></div></li>)}</ol>
      </div>
    </div>
  );
}
