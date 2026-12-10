import { cache } from "react";
import { defaultLanding, landingContent, type LandingContent } from "./landing-content";
import { products as seedProducts, type StoreProduct } from "./products";
import { defaultSettings, type StoreSettings } from "./settings";
import { readKey, writeKey } from "./content-store";
import { cleanCurrencies, withLiveRates } from "./currency";
import { liveRates } from "./rates";
import { sampleReviews } from "./sample-reviews";

export { writeKey };

export type ProductRecord = StoreProduct & { landing: LandingContent };

function seedRecord(product: StoreProduct): ProductRecord {
  return { ...product, landing: landingContent[product.id] ?? defaultLanding() };
}

export const getSettings = cache(async (): Promise<StoreSettings> => {
  const [saved, rates] = await Promise.all([readKey<Partial<StoreSettings>>("settings"), liveRates()]);
  return { ...defaultSettings, ...saved, currencies: withLiveRates(cleanCurrencies(saved?.currencies), rates), whatsappNumber: saved?.whatsappNumber?.trim() || defaultSettings.whatsappNumber, cac: { ...defaultSettings.cac, ...(saved?.cac ?? {}) }, abandonedCarts: { ...defaultSettings.abandonedCarts, ...(saved?.abandonedCarts ?? {}) } };
});

export const getAllProducts = cache(async (): Promise<ProductRecord[]> => {
  const records = await Promise.all(
    seedProducts.map(async (seed) => {
      const saved = await readKey<Partial<ProductRecord>>(`product:${seed.id}`);
      const base = seedRecord(seed);
      return saved ? { ...base, ...saved, landing: { ...base.landing, ...(saved.landing ?? {}) } } : base;
    }),
  );
  return records;
});

/** Products as shoppers see them: placeholder reviews fill in only where a product has no real ones and the setting is on. */
export const getStorefrontProducts = cache(async (): Promise<ProductRecord[]> => {
  const [records, settings] = await Promise.all([getAllProducts(), getSettings()]);
  if (!settings.sampleReviews) return records;
  return records.map((record) => (record.landing.reviews.length || !sampleReviews[record.id] ? record : { ...record, landing: { ...record.landing, reviews: sampleReviews[record.id] } }));
});

export async function getStorefrontProduct(slug: string) {
  return (await getStorefrontProducts()).find((product) => product.id === slug);
}

export async function getProduct(slug: string) {
  return (await getAllProducts()).find((product) => product.id === slug);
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
