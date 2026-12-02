import Image from "next/image";
import Link from "next/link";
import type { StoreProduct } from "../lib/products";
import { formatPrice } from "../lib/products";
import AddToBagButton from "./AddToBagButton";
import QuickViewButton from "./QuickViewButton";
import WishlistButton from "./WishlistButton";

export default function ProductRow({ product, index = 0 }: { product: StoreProduct; index?: number }) {
  const number = String(index + 1).padStart(2, "0");
  return (
    <article className="product-row" data-tone={product.tone ?? "sky"}>
      <div className="product-row-media">
        <Link href={`/shop/${product.id}`} className="product-row-link" aria-label={`View ${product.name}`}>
          <span className="product-row-frame">
            <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 900px) 92vw, 45vw" className="product-photo" />
          </span>
        </Link>
        <WishlistButton productId={product.id} name={product.name} />
        <QuickViewButton product={product} />
      </div>
      <div className="product-row-copy">
        <span className="product-row-index">{number}</span>
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <span className="product-price">{formatPrice(product.priceKobo)}</span>
        <div className="product-row-actions">
          <Link className="button-secondary" href={`/shop/${product.id}`}>View details</Link>
          <AddToBagButton productId={product.id} availability={product.availability} />
        </div>
      </div>
    </article>
  );
}
