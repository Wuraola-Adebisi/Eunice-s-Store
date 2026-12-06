import Link from "next/link";
import type { StoreProduct } from "../lib/products";
import { formatPrice } from "../lib/products";
import AddToBagButton from "./AddToBagButton";
import ProductGallery from "./ProductGallery";
import { MessageCircle, Truck, PackageCheck } from "lucide-react";
import ProductCard from "./ProductCard";
import ReviewSection from "./ReviewSection";
import ShareButton from "./ShareButton";
import StickyBuyBar from "./StickyBuyBar";
import WishlistButton from "./WishlistButton";

export default function ProductDetail({ product, allProducts }: { product: StoreProduct; allProducts: StoreProduct[] }) {
  const recommendations = allProducts.filter((item) => item.id !== product.id).slice(0, 2);
  const availability = product.availability ?? "inStock";
  const availabilityLabel = availability === "outOfStock" ? "Currently unavailable" : availability === "comingSoon" ? "Coming soon" : "In stock";

  return <>
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/shop">Shop</Link><span>/</span><span aria-current="page">{product.name}</span></nav>
    <section className="product-detail product-detail-upgraded" data-tone={product.tone ?? "sky"}>
      <ProductGallery name={product.name} image={product.image} imageAlt={product.imageAlt} images={product.galleryImages}/>
      <div className="product-detail-copy">
        <div className="product-detail-top"><span className="product-category">{product.category}</span><div className="product-detail-tools"><WishlistButton productId={product.id} name={product.name} label="Save"/><ShareButton title={product.name}/></div></div>
        <h1>{product.name}</h1><p className="product-detail-description">{product.description}</p>
        <p className="product-price product-detail-price">{formatPrice(product.priceKobo)}</p>
        <div className="product-stock" data-availability={availability}><PackageCheck size={17} aria-hidden="true"/><span>{availabilityLabel}</span></div>
        <div data-purchase-anchor><AddToBagButton productId={product.id} availability={product.availability} showQuantity price={formatPrice(product.priceKobo)} variant="light"/></div>
        <div className="product-detail-assurance" aria-label="Shopping information">
          <div><span className="assurance-icon"><Truck size={18} aria-hidden="true"/></span><p><strong>Delivery, clearly explained</strong><span>Delivery options and charges are confirmed for your destination before payment.</span></p></div>
          <div><span className="assurance-icon"><MessageCircle size={18} aria-hidden="true"/></span><p><strong>Here if you need us</strong><span>Questions about this piece? Our team can help before you order.</span></p></div>
        </div>
        <div className="product-information">
          <details open><summary>About this piece</summary><p>{product.description}</p><p>For dimensions, materials, care instructions or details about what is included, <Link href="/contact">contact us</Link>.</p></details>
          <details><summary>Product details</summary><dl className="product-spec-list"><div><dt>Category</dt><dd>{product.category}</dd></div><div><dt>Availability</dt><dd>{availabilityLabel}</dd></div><div><dt>Care & materials</dt><dd>Contact us for item-specific guidance</dd></div></dl></details>
          <details><summary>Delivery information</summary><p>Delivery options, estimated arrival and the applicable fee are confirmed for your address before payment.</p><Link href="/shipping">Shipping & delivery</Link></details>
          <details><summary>Returns & refunds</summary><p>If your item is faulty, incorrect or not as described, contact us and we will help resolve it. Change-of-mind requests are handled under our returns policy.</p><Link href="/returns">Returns & refunds policy</Link></details>
        </div>
        <div className="product-detail-contact">Need a little more information? <Link href="/contact">Speak to us before you order.</Link></div>
        <Link className="text-link" href="/shop">Back to the collection</Link>
      </div>
    </section>
    <StickyBuyBar product={product}/>
    <ReviewSection productName={product.name}/>
    {recommendations.length > 0 && <section className="related-section"><h2 className="related-title">You may also like</h2><div className="related-grid">{recommendations.map((item) => <ProductCard key={item.id} product={item}/>)}</div><p className="related-link"><Link className="text-link" href="/shop">View the collection</Link></p></section>}
  </>;
}
