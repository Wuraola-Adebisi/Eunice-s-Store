import SiteShell from "./components/SiteShell";
import HomeHero from "./components/HomeHero";
import OfferBanner from "./components/OfferBanner";
import FeaturedProducts from "./components/FeaturedProducts";
import BrandStatement from "./components/BrandStatement";
import StorePromises from "./components/StorePromises";
import CategoryTiles from "./components/CategoryTiles";
import FaqPreview from "./components/FaqPreview";
import ReviewSection from "./components/ReviewSection";
import SocialFeed from "./components/SocialFeed";

export default function HomePage() {
  return (
    <SiteShell>
      <main>
        <HomeHero />
        <StorePromises />
        <OfferBanner />
        <CategoryTiles />
        <FeaturedProducts />
        <BrandStatement />
        <ReviewSection />
        <SocialFeed />
        <FaqPreview />
      </main>
    </SiteShell>
  );
}
