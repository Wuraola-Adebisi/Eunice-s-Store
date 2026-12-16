import Link from "next/link";
import FaqAnswer from "../components/FaqAnswer";
import type { Metadata } from "next";
import SiteShell from "../components/SiteShell";
import { getSiteContent, getText } from "../lib/site-copy";
import { getSettings } from "../lib/cms";
import { fmt } from "../lib/copy";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return { title: "Frequently asked questions", description: `Answers about products, orders, delivery and returns at ${settings.brand.name}.` };
}

export default async function FAQPage() {
  const [{ faqs }, text, settings] = await Promise.all([getSiteContent(), getText(), getSettings()]);
  const fill = (value: string) => fmt(value, { brand: settings.brand.name, days: settings.returnDays, minDays: settings.deliveryDaysMin, maxDays: settings.deliveryDaysMax });
  return <SiteShell><main>
    <section className="page-hero"><span className="eyebrow">{text("faq.eyebrow")}</span><h1>{text("faq.heading")}</h1><p>{text("faq.intro")}</p></section>
    <section className="content-page legal-content">
      {faqs.map(({ q, a, link, linkLabel }) => <section className="faq-item" key={q}><h2>{fill(q)}</h2><FaqAnswer text={fill(a)} />{link && <p><Link href={link}>{linkLabel}</Link></p>}</section>)}
    </section>
  </main></SiteShell>;
}
