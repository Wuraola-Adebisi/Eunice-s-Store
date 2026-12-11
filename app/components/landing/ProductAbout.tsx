import { Plus, Ruler } from "lucide-react";
import type { LandingContent } from "../../lib/landing-content";

/** The written description under the buy box, in folding panels. Panels with nothing in them are left out. */
export default function ProductAbout({ about }: { about: LandingContent["about"] }) {
  if (!about) return null;
  const paragraphs = (about.body ?? "").split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);
  const details = (about.details ?? []).filter((item) => item.trim());
  const care = (about.care ?? []).filter((item) => item.trim());
  const hasDescription = paragraphs.length > 0 || !!about.note?.trim() || !!about.fit?.trim();
  if (!hasDescription && !details.length && !care.length) return null;
  const icon = <Plus className="lp-about-icon" size={18} strokeWidth={2.2} aria-hidden="true" />;
  return (
    <div className="lp-about">
      {hasDescription && (
        <details open>
          <summary>Description {icon}</summary>
          <div className="lp-about-body">
            {paragraphs.map((text) => <p key={text}>{text}</p>)}
            {about.note?.trim() && <p className="lp-about-note">{about.note}</p>}
            {about.fit?.trim() && <p className="lp-about-fit"><Ruler size={17} aria-hidden="true" /> {about.fit}</p>}
          </div>
        </details>
      )}
      {details.length > 0 && (
        <details>
          <summary>Details {icon}</summary>
          <ul className="lp-about-body lp-about-list">{details.map((item) => <li key={item}>{item}</li>)}</ul>
        </details>
      )}
      {care.length > 0 && (
        <details>
          <summary>Care {icon}</summary>
          <ul className="lp-about-body lp-about-list">{care.map((item) => <li key={item}>{item}</li>)}</ul>
        </details>
      )}
    </div>
  );
}
