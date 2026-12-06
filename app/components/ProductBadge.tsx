import type { StoreProduct } from "../lib/products";
import { isOnSale, salePercent } from "../lib/products";

export function productBadge(product: StoreProduct) {
  if (product.availability === "outOfStock") return { label: "Sold out", kind: "muted" };
  if (product.availability === "comingSoon") return { label: "Coming soon", kind: "muted" };
  if (isOnSale(product)) return { label: `${salePercent(product)}% off`, kind: "sale" };
  if (product.badge) return { label: product.badge, kind: "plain" };
  if (product.isNew) return { label: "New", kind: "plain" };
  if (product.isBestseller) return { label: "Best seller", kind: "plain" };
  return null;
}

export default function ProductBadge({ product }: { product: StoreProduct }) {
  const badge = productBadge(product);
  if (!badge) return null;
  return <span className="product-badge" data-kind={badge.kind}>{badge.label}</span>;
}
