import SiteShell from "./components/SiteShell";
import HomeHero from "./components/HomeHero";
import FeaturedProducts from "./components/FeaturedProducts";
import BrandStatement from "./components/BrandStatement";
import StorePromises from "./components/StorePromises";
import CategoryTiles from "./components/CategoryTiles";
import FaqPreview from "./components/FaqPreview";
import SocialFeed from "./components/SocialFeed";
import ShoppingReasons from "./components/ShoppingReasons";

export default function HomePage() {
  return (
    <SiteShell>
      <main>
        <HomeHero />
        <StorePromises />
        <FeaturedProducts />
        <ShoppingReasons />
        <CategoryTiles />
        <BrandStatement />
        <SocialFeed />
        <FaqPreview />
      </main>
    </SiteShell>
  );
}
