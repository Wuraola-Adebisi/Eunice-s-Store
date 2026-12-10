import type { Faq } from "../../../lib/page-faqs";

export default function FaqSection({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="lp-wrap lp-narrow">
      <h2 className="lp-h2 lp-center">Frequently asked questions</h2>
      <div className="lp-faq-list">
        {faqs.map((faq, i) => (
          <details key={faq.q} open={i === 0}><summary>{faq.q}</summary><p>{faq.a}{faq.href && <> <a href={faq.href.url}>{faq.href.label}</a>.</>}</p></details>
        ))}
      </div>
    </div>
  );
}
