import Image from "next/image";
import Link from "next/link";
import type { StoreProduct } from "../lib/products";
import { formatPrice } from "../lib/products";
import AddToBagButton from "./AddToBagButton";
import ProductCard from "./ProductCard";
import ReviewSection from "./ReviewSection";

export default function ProductDetail({ product, allProducts }: { product: StoreProduct; allProducts: StoreProduct[] }) {
  const relatedProducts = allProducts.filter((item) => item.id !== product.id && item.category === product.category);
  const recommendations = relatedProducts.length ? relatedProducts : allProducts.filter((item) => item.id !== product.id).slice(0, 1);

  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span>/</span><Link href="/shop">Shop</Link><span>/</span><span aria-current="page">{product.name}</span>
      </nav>
      <section className="product-detail">
        <div className="product-detail-image">
          <Image src={product.image} alt={product.imageAlt} fill priority sizes="(max-width: 800px) 100vw, 58vw" />
          <span className="product-detail-index">THE EDIT · 01</span>
        </div>
        <div className="product-detail-copy">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.name}</h1>
          <strong className="product-detail-price">{formatPrice(product.priceKobo)}</strong>
          <p className="product-detail-description">{product.description}</p>
          <p className="product-detail-note">A considered piece for everyday living. Product details and imagery are being refined as the collection takes shape.</p>
          <AddToBagButton productId={product.id} availability={product.availability} />
          <div className="product-detail-meta">
            <div><span>THE APPROACH</span><p>Useful pieces, thoughtful details and a point of view that feels at home in your space.</p></div>
            <div><span>NEED A HAND?</span><p>Have a question about this piece? <Link href="/contact">Get in touch.</Link></p></div>
          </div>
          <div className="product-policy-links">
            <Link href="/shipping">Shipping information</Link>
            <Link href="/returns">Returns and refunds</Link>
            <Link href="#reviews">Customer reviews</Link>
          </div>
          <Link className="text-link" href="/shop">Back to the collection</Link>
        </div>
      </section>
      <ReviewSection productName={product.name} />
      {recommendations.length > 0 && (
        <section className="section related-section">
          <div className="section-heading"><div><span className="eyebrow">A thoughtful pairing</span><h2>Complete the edit.</h2><p>There are only two pieces in this first collection. Here is the other one, chosen to sit naturally alongside this piece.</p></div><Link className="text-link" href="/shop">View both pieces</Link></div>
          <div className="product-grid">{recommendations.slice(0, 1).map((item, index) => <ProductCard key={item.id} product={item} index={index} />)}</div>
        </section>
      )}
    </>
  );
}
