import Link from "next/link";
import FaqAnswer from "./FaqAnswer";
import { getSiteContent, getText } from "../lib/site-copy";
import { fmt } from "../lib/copy";
import { getSettings } from "../lib/cms";

export default async function FaqPreview() {
  const [{ faqs }, text, settings] = await Promise.all([getSiteContent(), getText(), getSettings()]);
  const fill = (value: string) => fmt(value, { brand: settings.brand.name, days: settings.returnDays, minDays: settings.deliveryDaysMin, maxDays: settings.deliveryDaysMax });
  return (
    <section className="section faq-preview" aria-labelledby="faq-heading">
      <div className="faq-preview-intro">
        <h2 id="faq-heading">{text("home.faqTitle")}</h2>
        <p>{text("home.faqIntro")}</p>
        <Link className="text-link" href="/faq">{text("home.faqLink")}</Link>
      </div>
      <div className="faq-list">
        {faqs.slice(0, 5).map(({ q, a }) => (
          <details key={q}>
            <summary>{fill(q)}</summary>
            <FaqAnswer text={fill(a)} />
          </details>
        ))}
      </div>
    </section>
  );
}
