"use client";

import { createContext, useCallback, useContext, useMemo } from "react";
import type { StoreProduct } from "../lib/products";
import type { StoreSettings } from "../lib/settings";
import { fmt } from "../lib/copy";
import type { PageLink } from "../lib/page-types";
import { priceCart, type AppliedDiscount, type DeliveryChoice, type PriceLineInput } from "../lib/pricing";

export type ClientProduct = StoreProduct & { options: { name: string; values: string[] }[]; gift?: { name: string; image?: string }; rating?: { average: number; count: number } | null; review?: { body: string; name: string } | null };
type Value = { products: ClientProduct[]; settings: StoreSettings; pages: PageLink[]; copy: Record<string, string> };

const StoreDataContext = createContext<Value>({ products: [], settings: {} as StoreSettings, pages: [], copy: {} });

export function StoreDataProvider({ value, children }: { value: Value; children: React.ReactNode }) {
  const memo = useMemo(() => value, [value]);
  return <StoreDataContext.Provider value={memo}>{children}</StoreDataContext.Provider>;
}

export const useStoreData = () => useContext(StoreDataContext);

/** Site text by key, with {brand}, {days}, {minDays} and {maxDays} filled in. */
export function useText() {
  const { copy, settings } = useStoreData();
  return useCallback((key: string, extra: Record<string, string | number> = {}) =>
    fmt(copy[key] ?? "", { brand: settings.brand?.name ?? "", days: settings.returnDays, minDays: settings.deliveryDaysMin, maxDays: settings.deliveryDaysMax, ...extra }),
  [copy, settings.brand, settings.returnDays, settings.deliveryDaysMin, settings.deliveryDaysMax]);
}

/** Prices the cart with the same function the server uses at checkout. */
export function usePricedCart(lines: { productId: string; quantity: number; options?: Record<string, string> }[], delivery: DeliveryChoice, discount?: AppliedDiscount | null) {
  const { products, settings } = useStoreData();
  return useMemo(() => {
    const input: PriceLineInput[] = lines.flatMap((line) => {
      const product = products.find((item) => item.id === line.productId);
      return product ? [{ product, quantity: line.quantity, options: line.options }] : [];
    });
    return priceCart(input, settings, delivery, (product) => products.find((item) => item.id === product.id)?.gift, discount);
  }, [lines, products, settings, delivery, discount]);
}
