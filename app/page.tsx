import type { Metadata } from "next";
import JsonLd from "./components/JsonLd";
import { getAllProducts } from "./lib/cms";
import { getText } from "./lib/site-copy";
import { itemListLd } from "./lib/seo";
import { getSiteUrl } from "./lib/site";
import SiteShell from "./components/SiteShell";
import HomeHero from "./components/HomeHero";
import ProductSpotlights from "./components/ProductSpotlights";
import ImageStrip from "./components/ImageStrip";
import TrustStrip from "./components/TrustStrip";
import BrandStatement from "./components/BrandStatement";
import SocialProof from "./components/SocialProof";
import FaqPreview from "./components/FaqPreview";
import HomePromo from "./components/HomePromo";
import DiscoveryShelf from "./components/DiscoveryShelf";

export async function generateMetadata(): Promise<Metadata> {
  const text = await getText();
  return { title: { absolute: text("seo.siteTitle") }, description: text("seo.siteDescription"), alternates: { canonical: "/" } };
}

export default async function HomePage() {
  const [products, text] = await Promise.all([getAllProducts(), getText()]);
  return (
    <SiteShell full>
      <JsonLd data={itemListLd(getSiteUrl(), products)} />
      <main>
        <HomeHero />
        <HomePromo place="home" />
        <ProductSpotlights />
        <ImageStrip />
        <DiscoveryShelf title={text("home.discoverTitle")} lead={text("home.discoverLead")} />
        <BrandStatement />
        <SocialProof />
        <TrustStrip />
        <FaqPreview />
      </main>
    </SiteShell>
  );
}
