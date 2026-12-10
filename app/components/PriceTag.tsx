import type { StoreProduct } from "../lib/products";
import { isOnSale } from "../lib/products";
import { Price } from "./Price";

export default function PriceTag({ product, className = "" }: { product: StoreProduct; className?: string }) {
  if (!isOnSale(product)) return <span className={`product-price ${className}`}><Price kobo={product.priceKobo}/></span>;
  return (
    <span className={`product-price is-sale ${className}`}>
      <span className="visually-hidden">Sale price </span><Price kobo={product.priceKobo}/>
      <s><span className="visually-hidden">Original price </span><Price kobo={product.compareAtPriceKobo as number}/></s>
    </span>
  );
}
