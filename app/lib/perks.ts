import type { ProductRecord } from "./cms";
import type { StoreSettings } from "./settings";
import { offersOf } from "./offers";

/** The short, true selling points for the strip under the buy box. Anything without a real figure behind it is left out. */
export function perksOf(product: ProductRecord, settings: StoreSettings, rating: { average: number; count: number } | null): string[] {
  const offers = offersOf(product, product.landing.gift?.name, settings.freeDelivery).map((offer) => offer.short);
  return [
    ...offers,
    ...(product.soldCount ? [`${product.soldCount} sold already`] : []),
    ...(rating ? [`Rated ${rating.average} by ${rating.count} ${rating.count === 1 ? "buyer" : "buyers"}`] : []),
    `Delivered in ${settings.deliveryDaysMin} to ${settings.deliveryDaysMax} working days`,
    "Park pickup or home delivery",
  ];
}
