import SectionPhoto, { type SectionPicture } from "../SectionPhoto";
import FaqAnswer from "../../FaqAnswer";
import type { Faq } from "../../../lib/page-faqs";

export default function FaqSection({ faqs, media }: { faqs: Faq[]; media?: SectionPicture }) {
  return (
    <div className={media ? "lp-wrap sp-split is-faq" : "lp-wrap lp-narrow"}>
      {media && <SectionPhoto {...media} className="is-sticky" />}
      <div className="sp-body">
      <h2 className={media ? "lp-h2" : "lp-h2 lp-center"}>Frequently asked questions</h2>
      <div className="lp-faq-list">
        {faqs.map((faq, i) => (
          <details key={faq.q} open={i === 0}><summary>{faq.q}</summary><FaqAnswer text={faq.a} after={faq.href && <> <a href={faq.href.url}>{faq.href.label}</a>.</>} /></details>
        ))}
      </div>
      </div>
    </div>
  );
}
