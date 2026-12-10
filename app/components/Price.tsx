"use client";

import { useCurrency } from "./CurrencyProvider";

/** An amount in kobo, shown in the shopper's chosen currency. */
export function Price({ kobo }: { kobo: number }) {
  return <>{useCurrency().format(kobo)}</>;
}

/** A sentence that mentions naira amounts, such as "Buy 2, save ₦5,000". Amounts follow the chosen currency. */
export function PriceText({ text }: { text: string }) {
  return <>{useCurrency().formatText(text)}</>;
}
