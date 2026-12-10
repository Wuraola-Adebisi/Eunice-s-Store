import { cache } from "react";
import { readKey } from "./content-store";
import { DEFAULT_FAQS, DEFAULT_PRODUCT_FAQS, mergeCopy, mergeQa, type QA, type SiteText } from "./copy";
import { getSettings } from "./cms";
import { fmt } from "./copy";

export type SiteContent = { copy: Record<string, string>; faqs: QA[]; productFaqs: QA[]; saved: SiteText };

/** The saved site text, laid over the defaults. */
export const getSiteContent = cache(async (): Promise<SiteContent> => {
  const saved = (await readKey<SiteText>("site-copy")) ?? {};
  return { copy: mergeCopy(saved.text), faqs: mergeQa(saved.faqs, DEFAULT_FAQS), productFaqs: mergeQa(saved.productFaqs, DEFAULT_PRODUCT_FAQS), saved };
});

/** Fills {brand}, {days}, {minDays}, {maxDays} and any extras. Returns a function so one call serves a whole page. */
export async function getText() {
  const [{ copy }, settings] = await Promise.all([getSiteContent(), getSettings()]);
  const base = { brand: settings.brand.name, days: settings.returnDays, minDays: settings.deliveryDaysMin, maxDays: settings.deliveryDaysMax };
  return (key: string, extra: Record<string, string | number> = {}) => fmt(copy[key] ?? "", { ...base, ...extra });
}
