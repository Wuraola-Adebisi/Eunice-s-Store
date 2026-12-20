import { cache } from "react";
import { defaultLanding, isOldDefaultFaqs, landingContent, type LandingContent } from "./landing-content";
import { products as seedProducts, type StoreProduct } from "./products";
import { defaultSettings, type StoreSettings } from "./settings";
import { deleteKey, readKey, writeKey } from "./content-store";
import { cleanCurrencies, withLiveRates } from "./currency";
import { liveRates } from "./rates";
import { sampleReviews } from "./sample-reviews";
import { approvedReviews } from "./reviews";

export { writeKey };

export type ProductRecord = StoreProduct & { landing: LandingContent };

function seedRecord(product: StoreProduct): ProductRecord {
  return { ...product, landing: landingContent[product.id] ?? defaultLanding() };
}

function cleanBrand(saved: Partial<StoreSettings["brand"]> | undefined): StoreSettings["brand"] {
  const pick = (value: unknown, fallback: string, max: number) => (typeof value === "string" && value.trim() ? value.trim().slice(0, max) : fallback);
  const base = defaultSettings.brand;
  return { name: pick(saved?.name, base.name, 60), short: pick(saved?.short, base.short, 30), tag: typeof saved?.tag === "string" ? saved.tag.trim().slice(0, 20) : base.tag };
}

export const getSettings = cache(async (): Promise<StoreSettings> => {
  const [saved, rates] = await Promise.all([readKey<Partial<StoreSettings>>("settings"), liveRates()]);
  return { ...defaultSettings, ...saved, currencies: withLiveRates(cleanCurrencies(saved?.currencies), rates), whatsappNumber: saved?.whatsappNumber?.trim() || defaultSettings.whatsappNumber, cac: { ...defaultSettings.cac, ...(saved?.cac ?? {}) }, brand: cleanBrand(saved?.brand), abandonedCarts: { ...defaultSettings.abandonedCarts, ...(saved?.abandonedCarts ?? {}) }, reviewRequests: { ...defaultSettings.reviewRequests, ...(saved?.reviewRequests ?? {}) }, emails: cleanEmails(saved?.emails) };
});

/** Saved email settings on top of the defaults, one level deep so a new option always has a value. */
function cleanEmails(saved: Partial<StoreSettings["emails"]> | undefined): StoreSettings["emails"] {
  const base = defaultSettings.emails;
  if (!saved) return base;
  return {
    sendHour: Math.min(23, Math.max(0, Math.floor(Number(saved.sendHour ?? base.sendHour)))),
    minDaysBetween: Math.min(30, Math.max(0, Math.floor(Number(saved.minDaysBetween ?? base.minDaysBetween)))),
    popup: { ...base.popup, ...(saved.popup ?? {}) }, welcome: { ...base.welcome, ...(saved.welcome ?? {}) },
    restock: { ...base.restock, ...(saved.restock ?? {}) }, newProducts: { ...base.newProducts, ...(saved.newProducts ?? {}) },
    winBack: { ...base.winBack, ...(saved.winBack ?? {}) },
  };
}

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const isSlug = (value: string) => value.length <= 60 && SLUG.test(value);

/** Starting products that were swapped for another. A saved list still holding the old id shows the new product in its place. */
const REPLACED: Record<string, string> = { "velvet-cushion": "cherry-shoulder-bag", "cold-press-juicer": "cherry-shoulder-bag", "retro-runner-sneakers": "dr-isla-wearable-breast-pump", "roomba-robot-vacuum": "dr-isla-wearable-breast-pump" };

/** Products added alongside a swap. A saved list made before the swap gets them too, right after the product they came with. */
const ADDED_WITH: Record<string, string[]> = { "roomba-robot-vacuum": ["dr-isla-milk-storage-bags", "lansinoh-milk-storage-bags", "baby-pacifier"], "retro-runner-sneakers": ["dr-isla-milk-storage-bags", "lansinoh-milk-storage-bags", "baby-pacifier"] };

/** Products taken off the store. A saved list that still holds them drops them; Mamijoy bags were the same bags as Dr Isla, so they merged. */
const REMOVED = new Set(["lansinoh-wearable-breast-pump", "glass-feeding-bottle", "mamijoy-milk-storage-bags"]);

/** The ordered list of product ids. Before anything is saved it is the four starting products. */
async function catalogueIds(): Promise<string[]> {
  const saved = await readKey<{ ids?: unknown }>("catalogue");
  const ids = Array.isArray(saved?.ids) ? saved.ids.filter((id): id is string => typeof id === "string" && isSlug(id)) : null;
  if (!ids) return seedProducts.map((seed) => seed.id);
  return [...new Set(ids.flatMap((id) => [REPLACED[id] ?? id, ...(ADDED_WITH[id] ?? [])]))].filter((id) => !REMOVED.has(id));
}

/** Stock at zero or below always reads as sold out, so the shop never offers what is gone. */
function withStock(record: ProductRecord): ProductRecord {
  return typeof record.stock === "number" && record.stock <= 0 && record.availability === "inStock" ? { ...record, availability: "outOfStock" } : record;
}

/** Every product, published or not. Only the admin should use this. */
export const getAdminProducts = cache(async (): Promise<ProductRecord[]> => {
  const ids = await catalogueIds();
  const records = await Promise.all(ids.map(async (id) => {
    const saved = await readKey<Partial<ProductRecord>>(`product:${id}`);
    const seed = seedProducts.find((item) => item.id === id);
    if (!seed && !saved) return null;
    const base = seed ? seedRecord(seed) : seedRecord({ ...blankProduct(id), ...saved } as StoreProduct);
    if (!saved) return base;
    const landing = { ...base.landing, ...(saved.landing ?? {}) };
    if (isOldDefaultFaqs(saved.landing?.faqs)) landing.faqs = base.landing.faqs;
    return { ...base, ...saved, id, landing };
  }));
  return records.filter((record): record is ProductRecord => !!record);
});

/** Products shoppers can buy. Unpublished ones are left out everywhere that uses this. */
export const getAllProducts = cache(async (): Promise<ProductRecord[]> => (await getAdminProducts()).filter((record) => record.published !== false).map(withStock));

function blankProduct(id: string): StoreProduct {
  return { id, name: "New product", description: "", priceKobo: 0, currency: "NGN", category: "Home", image: "", imageAlt: "", isFeatured: false, availability: "inStock", tone: "sky", tagline: "", published: false } as StoreProduct;
}

/** Adds a product with the given address and starts it hidden, so it can be filled in before anyone sees it. */
export async function createProduct(slug: string, name: string): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!isSlug(slug)) return { ok: false, error: "The address can only use lowercase letters, numbers and single dashes." };
  const ids = await catalogueIds();
  if (ids.includes(slug)) return { ok: false, error: "A product with that address already exists." };
  const record: ProductRecord = { ...blankProduct(slug), name: name.trim().slice(0, 80) || "New product", landing: defaultLanding() };
  await writeKey(`product:${slug}`, record);
  await writeKey("catalogue", { ids: [...ids, slug] });
  return { ok: true };
}

/** Removes a product from the shop. Past orders keep their own copy of what was bought. */
export async function deleteProduct(slug: string) {
  const ids = await catalogueIds();
  await writeKey("catalogue", { ids: ids.filter((id) => id !== slug) });
  await deleteKey(`product:${slug}`);
}

/** Products as shoppers see them: placeholder reviews fill in only where a product has no real ones and the setting is on. */
export const getStorefrontProducts = cache(async (): Promise<ProductRecord[]> => {
  const [records, settings, approved] = await Promise.all([getAllProducts(), getSettings(), approvedReviews()]);
  return records.map((record) => {
    const real = [...(approved[record.id] ?? []), ...record.landing.reviews];
    const reviews = real.length ? real : settings.sampleReviews ? sampleReviews[record.id] ?? [] : [];
    return reviews === record.landing.reviews ? record : { ...record, landing: { ...record.landing, reviews } };
  });
});

export async function getStorefrontProduct(slug: string) {
  return (await getStorefrontProducts()).find((product) => product.id === slug);
}

export function ratingSummary(product: ProductRecord) {
  const reviews = product.landing.reviews;
  if (!reviews.length) return null;
  const average = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  const stars = [5, 4, 3, 2, 1].map((star) => reviews.filter((review) => Math.round(review.rating) === star).length);
  return { average: Math.round(average * 10) / 10, count: reviews.length, stars };
}

/** One short, high-rated review to show on a product card. */
export function topReview(product: ProductRecord, maxLength = 110) {
  const best = [...product.landing.reviews].filter((r) => r.body.length <= maxLength).sort((a, b) => b.rating - a.rating || a.body.length - b.body.length)[0];
  return best ? { body: best.body, name: best.name, rating: best.rating, location: best.location } : null;
}

export function giftOf(product: StoreProduct & { landing?: LandingContent }) {
  return product.landing?.gift?.name ? product.landing.gift : undefined;
}

/** The shape sent to the browser: product plus its options, gift and rating. */
export function toClientProduct(record: ProductRecord) {
  const { landing, ...product } = record;
  return { ...product, options: landing.options, gift: landing.gift?.name ? landing.gift : undefined, rating: ratingSummary(record), review: topReview(record) };
}
