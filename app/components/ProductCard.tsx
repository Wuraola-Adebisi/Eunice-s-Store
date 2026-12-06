"use client";

import Image from "next/image";
import Link from "next/link";
import type { ClientProduct } from "./StoreData";
import PriceTag from "./PriceTag";
import ProductBadge from "./ProductBadge";
import QuickAdd from "./QuickAdd";
import WishlistButton from "./WishlistButton";
import { Stars } from "./landing/Graphics";

export default function ProductCard({ product }: { product: ClientProduct }) {
  const second = product.galleryImages?.[0];
  const colours = product.options.find((o) => /colou?r|style/i.test(o.name));
  const stock = product.availability === "inStock" ? "In stock" : product.availability === "comingSoon" ? "Coming soon" : "Sold out";
  return (
    <article className="product-card" data-tone={product.tone ?? "sky"}>
      <div className="product-visual-wrap">
        <Link href={`/shop/${product.id}`} className="product-visual" aria-label={`View ${product.name}`}>
          <Image src={product.image} alt={product.imageAlt} fill sizes="(max-width: 900px) 48vw, 25vw" className="product-photo" />
          {second && <Image src={second} alt="" fill sizes="(max-width: 900px) 48vw, 25vw" className="product-photo product-photo-alt" />}
        </Link>
        <ProductBadge product={product} />
        <WishlistButton productId={product.id} name={product.name} />
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3><Link href={`/shop/${product.id}`}>{product.name}</Link></h3>
        {product.rating && <span className="product-rating"><Stars rating={product.rating.average} /> <small>({product.rating.count})</small></span>}
        <PriceTag product={product} />
        {colours && <span className="product-variants">{colours.values.length} {colours.name.toLowerCase()}{colours.values.length > 1 && !/s$/i.test(colours.name) ? "s" : ""} available</span>}
        <span className={`product-stock is-${product.availability}`}>{stock}</span>
        <QuickAdd product={product} />
      </div>
    </article>
  );
}
