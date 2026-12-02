import Image from "next/image";
import Link from "next/link";
import type { StoreProduct } from "../lib/products";
import { formatPrice } from "../lib/products";
import AddToBagButton from "./AddToBagButton";
import WishlistButton from "./WishlistButton";

export default function ProductCard({ product }: { product: StoreProduct }) {
  return (
    <article className="product-card" data-tone={product.tone ?? "sky"}>
      <div className="product-visual-wrap">
        <Link href={`/shop/${product.id}`} className="product-visual" aria-label={`View ${product.name}`}>
          <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 900px) 48vw, 30vw" className="product-photo" />
        </Link>
        <WishlistButton productId={product.id} name={product.name} />
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <span className="product-price">{formatPrice(product.priceKobo)}</span>
        <div className="product-card-actions">
          <Link className="button-light" href={`/shop/${product.id}`}>View</Link>
          <AddToBagButton productId={product.id} availability={product.availability} variant="light" />
        </div>
      </div>
    </article>
  );
}
