import Link from "next/link";
import SectionPhoto, { type SectionPicture } from "../SectionPhoto";
import FaqAnswer from "../../FaqAnswer";
import type { Faq } from "../../../lib/page-faqs";

type Props = { faqs: Faq[]; media?: SectionPicture; title: string; lead: string; productLabel: string; storeLabel: string };

/** Straight answers in two groups: questions about this product, then the usual worries about paying, delivery and returns. */
export default function FaqSection({ faqs, media, title, lead, productLabel, storeLabel }: Props) {
  const groups = [
    { id: "product", label: productLabel, items: faqs.filter((f) => f.group === "product") },
    { id: "store", label: storeLabel, items: faqs.filter((f) => f.group === "store") },
  ].filter((g) => g.items.length);
  return (
    <div className={media ? "lp-wrap sp-split is-faq" : "lp-wrap lp-narrow"}>
      {media && <SectionPhoto {...media} className="is-sticky" />}
      <div className="sp-body">
        <h2 className={media ? "lp-h2 lp-faq-title" : "lp-h2 lp-faq-title lp-center"}>{title}</h2>
        {lead && <p className={media ? "lp-faq-lead" : "lp-faq-lead lp-center"}>{lead}</p>}
        {groups.map((group, g) => (
          <div key={group.id} className="lp-faq-group">
            {groups.length > 1 && <h3 className="lp-faq-group-title">{group.label}</h3>}
            <div className="lp-faq-list">
              {group.items.map((faq, i) => (
                <details key={faq.q} open={g === 0 && i === 0} data-faq={faq.q}><summary>{faq.q}</summary><FaqAnswer text={faq.a} after={faq.href && <> <a href={faq.href.url}>{faq.href.label}</a>.</>} /></details>
              ))}
            </div>
            {group.id === "store" && <p className="lp-faq-more"><Link href="/faq">See all questions</Link></p>}
          </div>
        ))}
      </div>
    </div>
  );
}
