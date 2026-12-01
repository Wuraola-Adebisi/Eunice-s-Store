import Link from "next/link";
import type { StoreProduct } from "../lib/products";
import { formatPrice } from "../lib/products";
import AddToBagButton from "./AddToBagButton";
import ProductGallery from "./ProductGallery";
import ProductCard from "./ProductCard";
import ReviewSection from "./ReviewSection";

export default function ProductDetail({ product, allProducts }: { product: StoreProduct; allProducts: StoreProduct[] }) {
  const recommendations = allProducts.filter((item) => item.id !== product.id).slice(0, 1);

  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span>/</span><Link href="/shop">Shop</Link><span>/</span><span aria-current="page">{product.name}</span>
      </nav>

      <section className="product-detail product-detail-upgraded">
        <ProductGallery name={product.name} image={product.image} imageAlt={product.imageAlt} images={product.galleryImages} />

        <div className="product-detail-copy">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.name}</h1>
          <strong className="product-detail-price">{formatPrice(product.priceKobo)}</strong>
          <p className="product-detail-description">{product.description}</p>
          <p className="product-detail-note">A considered piece from our current collection. Select your quantity below, then add it to your cart.</p>

          <AddToBagButton productId={product.id} availability={product.availability} />

          <div className="product-detail-assurance" aria-label="Shopping information">
            <div><span className="assurance-icon">01</span><p><strong>Delivery, clearly explained</strong><span>Fees and delivery timing are confirmed for your destination before payment.</span></p></div>
            <div><span className="assurance-icon">02</span><p><strong>Help when you need it</strong><span>Questions about this piece? Our team can help before you order.</span></p></div>
          </div>

          <div className="product-information">
            <details open>
              <summary>About this piece</summary>
              <p>{product.description}</p>
              <p>This listing reflects the information currently available for this item. If you need confirmation about dimensions, materials, colour or what is included, <Link href="/contact">contact us before ordering</Link>.</p>
            </details>
            <details>
              <summary>Delivery information</summary>
              <p>Delivery is available in Ibadan, Lagos and other covered Nigerian cities, subject to courier coverage. Planning estimates are 1–3 business days within Ibadan and 3–7 business days for other covered cities after dispatch. The delivery fee is confirmed with you before payment.</p>
              <Link href="/shipping">Read the shipping information</Link>
            </details>
            <details>
              <summary>Returns and refunds</summary>
              <p>For a change-of-mind request, contact us within 7 calendar days of delivery. Faulty, incorrect or misdescribed items are handled in line with your consumer rights and our returns policy.</p>
              <Link href="/returns">Read the return policy</Link>
            </details>
          </div>

          <div className="product-detail-contact">
            Need a little more information? <Link href="/contact">Speak to us before you order.</Link>
          </div>
          <Link className="text-link" href="/shop">Back to the collection</Link>
        </div>
      </section>

      <ReviewSection productName={product.name} />
      {recommendations.length > 0 && (
        <section className="section related-section">
          <div className="section-heading"><div><span className="eyebrow">A thoughtful pairing</span><h2>Complete the edit.</h2><p>There are two pieces in this first collection. Take a look at the other one.</p></div><Link className="text-link" href="/shop">View both pieces</Link></div>
          <div className="product-grid">{recommendations.map((item, index) => <ProductCard key={item.id} product={item} index={index} />)}</div>
        </section>
      )}
    </>
  );
}
