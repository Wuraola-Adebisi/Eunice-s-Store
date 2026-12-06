import "./homepage.css";
import SiteShell from "./components/SiteShell";
import HomeHero from "./components/HomeHero";
import FeaturedProducts from "./components/FeaturedProducts";

export default function HomePage() {
  return (
    <SiteShell>
      <main>
        <HomeHero />
        <FeaturedProducts />
      </main>
    </SiteShell>
  );
}
