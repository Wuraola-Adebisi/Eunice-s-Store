import type { ProductRecord } from "./cms";
import type { StoreSettings } from "./settings";
import { offersOf } from "./offers";
import { giftLabel } from "./gift";

/** The strip under the buy box: the product's own strengths first, then the offers. Anything without a real figure behind it is left out. */
export function perksOf(product: ProductRecord, settings: StoreSettings, rating: { average: number; count: number } | null): string[] {
  const offers = offersOf(product, giftLabel(product.landing.gift), settings.freeDelivery).map((offer) => offer.short);
  return [
    ...(product.landing.strip ?? []),
    ...offers,
    ...(product.soldCount ? [`${product.soldCount} sold already`] : []),
    ...(rating ? [`Rated ${rating.average} by ${rating.count} ${rating.count === 1 ? "buyer" : "buyers"}`] : []),
    `Delivered in ${settings.deliveryDaysMin} to ${settings.deliveryDaysMax} working days`,
  ];
}
