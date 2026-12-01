import SiteShell from "./components/SiteShell";
import HomeHero from "./components/HomeHero";
import OfferBanner from "./components/OfferBanner";
import FeaturedProducts from "./components/FeaturedProducts";
import BrandStatement from "./components/BrandStatement";
import StorePromises from "./components/StorePromises";
import ReviewSection from "./components/ReviewSection";
import SocialFeed from "./components/SocialFeed";

export default function HomePage() {
  return (
    <SiteShell>
      <main>
        <HomeHero />
        <OfferBanner />
        <FeaturedProducts />
        <BrandStatement />
        <ReviewSection />
        <SocialFeed />
        <StorePromises />
      </main>
    </SiteShell>
  );
}
