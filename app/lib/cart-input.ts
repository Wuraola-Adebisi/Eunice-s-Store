import { getAllProducts, getSettings, giftOf } from "./cms";
import { stockLimit } from "./stock";
import { priceCart, type AppliedDiscount } from "./pricing";
import type { CartItem } from "./carts";

/** Prices a cart sent from the browser. Items that no longer exist or are unavailable are dropped, so this never throws on stale carts. */
export async function priceBrowserCart(raw: unknown, discount?: AppliedDiscount | null) {
  const [catalogue, settings] = await Promise.all([getAllProducts(), getSettings()]);
  const items: CartItem[] = [];
  const input = (Array.isArray(raw) ? raw : []).slice(0, 40).flatMap((line) => {
    const product = catalogue.find((item) => item.id === String(line?.productId));
    if (!product || product.availability !== "inStock") return [];
    const quantity = Math.min(Math.max(Math.floor(Number(line.quantity)), 1), 99, stockLimit(product));
    const options: Record<string, string> = {};
    for (const option of product.landing.options) {
      const chosen = line.options?.[option.name];
      if (typeof chosen === "string" && option.values.includes(chosen)) options[option.name] = chosen;
    }
    items.push({ productId: product.id, quantity, options });
    return [{ product, quantity, options }];
  });
  return { items, priced: priceCart(input, settings, { type: "home" }, giftOf, discount), settings };
}
