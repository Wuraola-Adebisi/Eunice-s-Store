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
import HomeSocialLinks from "./components/HomeSocialLinks";

export default function HomePage() {
  return (
    <SiteShell>
      <main>
        <HomeHero />
        <FeaturedProducts />
        <StorePromises />
        <CategoryTiles />
        <OfferBanner />
        <BrandStatement />
        <ReviewSection />
        <HomeSocialLinks />
        <FaqPreview />
      </main>
    </SiteShell>
  );
}
