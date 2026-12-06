import SiteShell from "./components/SiteShell";
import HomeHero from "./components/HomeHero";
import CategoryTiles from "./components/CategoryTiles";
import ProductShelf from "./components/ProductShelf";
import ImageStrip from "./components/ImageStrip";
import TrustStrip from "./components/TrustStrip";
import OfferBanner from "./components/OfferBanner";
import BrandStatement from "./components/BrandStatement";
import SocialProof from "./components/SocialProof";
import CertificateSection from "./components/CertificateSection";
import NewsletterSection from "./components/NewsletterSection";
import FaqPreview from "./components/FaqPreview";

export default function HomePage() {
  return (
    <SiteShell>
      <main>
        <HomeHero />
        <ProductShelf id="shop" title="Shop the store" note="Add to cart right here, or open a page for the full offer." filter="all" href="/shop" linkLabel="Shop all" />
        <CategoryTiles />
        <OfferBanner />
        <ProductShelf id="bestsellers" title="Bestsellers" filter="bestsellers" href="/shop?sort=popular" linkLabel="See all" />
        <ImageStrip />
        <ProductShelf id="new" title="New arrivals" filter="new" href="/shop?sort=newest" linkLabel="See all" />
        <BrandStatement />
        <SocialProof />
        <TrustStrip />
        <CertificateSection />
        <NewsletterSection />
        <FaqPreview />
      </main>
    </SiteShell>
  );
}
