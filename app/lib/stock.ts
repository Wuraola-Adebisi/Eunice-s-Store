import { getAdminProducts, writeKey } from "./cms";
import { readKey } from "./content-store";
import type { OrderItem } from "./orders";

export { stockLimit } from "./stock-limits";

/**
 * Takes the units of a paid order off the shelf. Called once per order, right after it is marked paid.
 * It reads and writes the saved product, so two orders paid in the same instant could in rare cases count one sale twice.
 * Any such drift is fixed by editing the number in the product page.
 */
export async function takeFromStock(items: OrderItem[]) {
  const products = await getAdminProducts();
  const totals = new Map<string, number>();
  for (const item of items) totals.set(item.productId, (totals.get(item.productId) ?? 0) + item.quantity);
  for (const [id, units] of totals) {
    const product = products.find((p) => p.id === id);
    if (!product || typeof product.stock !== "number") continue;
    const saved = (await readKey<Record<string, unknown>>(`product:${id}`)) ?? {};
    await writeKey(`product:${id}`, { ...saved, stock: Math.max(0, product.stock - units) });
  }
}
