import type { ProductRecord } from "./cms";
import type { StoreSettings } from "./settings";
import { fmt, RETIRED_ANSWERS, type QA } from "./copy";

export type Faq = { q: string; a: string; href?: { url: string; label: string }; group: "product" | "store" };

/**
 * The product's own questions (up to 6), then the store-wide worries about paying, delivery and returns from Admin > Site text.
 * The product's own sizing question is dropped when a sizing guide is already on the page.
 */
export function pageFaqs(product: ProductRecord, settings: StoreSettings, items: QA[]): Faq[] {
  const sizeGuide = /size/i.test(product.landing.stepsTitle);
  const own = product.landing.faqs.filter(([q]) => !(sizeGuide && /size/i.test(q))).slice(0, 5).map(([q, a]) => ({ q, a, group: "product" as const }));
  const registered = settings.cac.isPlaceholder ? "" : `\nWe are registered with the Corporate Affairs Commission as ${settings.cac.businessName}, ${settings.cac.rcNumber}.`;
  const vars = { brand: settings.brand.name, days: settings.returnDays, minDays: settings.deliveryDaysMin, maxDays: settings.deliveryDaysMax, registered };
  return [
    ...own,
    // The five biggest worries only. The rest are one tap away on the FAQ page.
    ...items.slice(0, 5).map(({ q, a, link, linkLabel }) => ({ q: fmt(q, vars), a: fmt(RETIRED_ANSWERS[a] ?? a, vars), group: "store" as const, ...(link ? { href: { url: link, label: linkLabel || "Read more" } } : {}) })),
  ];
}
