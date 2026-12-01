import Image from "next/image";
import Link from "next/link";
import type { StoreProduct } from "../lib/products";
import { formatPrice } from "../lib/products";
import AddToBagButton from "./AddToBagButton";

export default function ProductCard({ product, index = 0 }: { product: StoreProduct; index?: number }) {
  return (
    <article className="product-card">
      <Link href={`/shop/${product.id}`} className="product-visual" aria-label={`View ${product.name}`}>
        <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 620px) 100vw, 50vw" className="product-photo" />
        <span className="product-index">0{index + 1} / THE EDIT</span>
        <span className="product-note">Made for everyday living</span>
      </Link>
      <div className="product-info">
        <div className="product-copy">
          <span className="product-category">{product.category}</span>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <AddToBagButton productId={product.id} />
        </div>
        <span className="product-price">{formatPrice(product.priceKobo)}</span>
      </div>
    </article>
  );
}
