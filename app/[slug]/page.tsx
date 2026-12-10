import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell from "../components/SiteShell";
import { getSettings } from "../lib/cms";
import { renderMarkdown, fillText, type Fill } from "../lib/markdown";
import { getPage } from "../lib/pages";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

/** The words an editor can drop into page text, such as {supportEmail}. */
async function values(): Promise<Fill> {
  const settings = await getSettings();
  const wa = settings.whatsappNumber.replace(/\D/g, "");
  return { brand: settings.brand.name, supportEmail: settings.supportEmail, returnDays: String(settings.returnDays), minDays: String(settings.deliveryDaysMin), maxDays: String(settings.deliveryDaysMax), whatsappLink: wa ? `https://wa.me/${wa}` : "" };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getPage((await params).slug);
  if (!page) return { title: "Page not found", robots: { index: false } };
  const fills = await values();
  return { title: fillText(page.title, fills), description: fillText(page.description, fills), alternates: { canonical: `/${page.slug}` } };
}

export default async function CustomPage({ params }: Props) {
  const page = await getPage((await params).slug);
  if (!page) notFound();
  const fills = await values();
  // The email shows as a mailto link wherever the text says {supportEmail}.
  const body = page.body.replace(/(^|\s)\{supportEmail\}/g, "$1[{supportEmail}](mailto:{supportEmail})");
  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          {page.eyebrow && <span className="eyebrow">{fillText(page.eyebrow, fills)}</span>}
          <h1>{fillText(page.heading || page.title, fills)}</h1>
          {page.intro && <p>{fillText(page.intro, fills)}</p>}
        </section>
        <section className="content-page legal-content">{renderMarkdown(body, fills)}</section>
      </main>
    </SiteShell>
  );
}
