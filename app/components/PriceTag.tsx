import type { StoreProduct } from "../lib/products";
import { formatPrice, isOnSale } from "../lib/products";

export default function PriceTag({ product, className = "" }: { product: StoreProduct; className?: string }) {
  if (!isOnSale(product)) return <span className={`product-price ${className}`}>{formatPrice(product.priceKobo)}</span>;
  return (
    <span className={`product-price is-sale ${className}`}>
      <span className="visually-hidden">Sale price </span>{formatPrice(product.priceKobo)}
      <s><span className="visually-hidden">Original price </span>{formatPrice(product.compareAtPriceKobo as number)}</s>
    </span>
  );
}
