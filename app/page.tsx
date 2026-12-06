import "./homepage.css";
import SiteShell from "./components/SiteShell";
import HomeHero from "./components/HomeHero";
import FeaturedProducts from "./components/FeaturedProducts";
import StorePromises from "./components/StorePromises";
import CategoryTiles from "./components/CategoryTiles";
import OfferBanner from "./components/OfferBanner";
import BrandStatement from "./components/BrandStatement";
import ReviewSection from "./components/ReviewSection";
import FaqPreview from "./components/FaqPreview";

export default function HomePage() {
  return (
    <SiteShell>
      <main>
        <HomeHero />
        <FeaturedProducts />
        <OfferBanner />
        <StorePromises />
        <CategoryTiles />
        <BrandStatement />
        <ReviewSection />
        <FaqPreview />
      </main>
    </SiteShell>
  );
}
