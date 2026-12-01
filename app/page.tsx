import SiteShell from "./components/SiteShell";
import HomeHero from "./components/HomeHero";
import FeaturedProducts from "./components/FeaturedProducts";
import BrandStatement from "./components/BrandStatement";
import StorePromises from "./components/StorePromises";

export default function HomePage() {
  return <SiteShell><main><HomeHero /><FeaturedProducts /><BrandStatement /><StorePromises /></main></SiteShell>;
}
