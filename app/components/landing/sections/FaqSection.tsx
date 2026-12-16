import SectionPhoto from "../SectionPhoto";
import FaqAnswer from "../../FaqAnswer";
import type { Faq } from "../../../lib/page-faqs";

export default function FaqSection({ faqs, photo, alt = "" }: { faqs: Faq[]; photo?: string; alt?: string }) {
  return (
    <div className={photo ? "lp-wrap sp-split is-faq" : "lp-wrap lp-narrow"}>
      {photo && <SectionPhoto src={photo} alt={alt} className="is-sticky" />}
      <div className="sp-body">
      <h2 className={photo ? "lp-h2" : "lp-h2 lp-center"}>Frequently asked questions</h2>
      <div className="lp-faq-list">
        {faqs.map((faq, i) => (
          <details key={faq.q} open={i === 0}><summary>{faq.q}</summary><FaqAnswer text={faq.a} after={faq.href && <> <a href={faq.href.url}>{faq.href.label}</a>.</>} /></details>
        ))}
      </div>
      </div>
    </div>
  );
}
