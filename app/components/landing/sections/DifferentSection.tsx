import { Check } from "lucide-react";
import SectionPhoto from "../SectionPhoto";
import type { ProductRecord } from "../../../lib/cms";

/** What sets this product apart, in one compact block: the claim on the left, the reasons as cards on the right. */
export default function DifferentSection({ product, photo }: { product: ProductRecord; photo?: string }) {
  const different = product.landing.different;
  const points = (different?.points ?? []).filter((point) => point.title.trim());
  if (!different || !points.length) return null;
  return (
    <div className="lp-wrap df-wrap">
      <div className="df-lead">
        <h2 className="lp-h2">{different.title}</h2>
        {different.intro?.trim() && <p>{different.intro}</p>}
        {photo && <SectionPhoto src={photo} alt={product.imageAlt} shape="wide" className="df-photo" />}
      </div>
      <ul className="df-grid">
        {points.map((point) => (
          <li key={point.title}>
            <span className="df-check" aria-hidden="true"><Check size={18} strokeWidth={3} /></span>
            <strong>{point.title}</strong>
            <span>{point.body}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
