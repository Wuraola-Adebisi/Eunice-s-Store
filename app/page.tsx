import type { Metadata } from "next";
import JsonLd from "./components/JsonLd";
import { getAllProducts, getSettings } from "./lib/cms";
import { itemListLd } from "./lib/seo";
import { getSiteUrl } from "./lib/site";
import SiteShell from "./components/SiteShell";
import HomeHero from "./components/HomeHero";
import ProductSpotlights from "./components/ProductSpotlights";
import ImageStrip from "./components/ImageStrip";
import TrustStrip from "./components/TrustStrip";
import OfferBanner from "./components/OfferBanner";
import BrandStatement from "./components/BrandStatement";
import SocialProof from "./components/SocialProof";
import CertificateSection from "./components/CertificateSection";
import NewsletterSection from "./components/NewsletterSection";
import FaqPreview from "./components/FaqPreview";

export async function generateMetadata(): Promise<Metadata> {
  const free = (await getSettings()).freeDelivery;
  return {
    title: { absolute: "Eunice's Store | Cushions, sneakers, mules and lamps in Nigeria" },
    description: `Shop velvet cushions, New Balance style sneakers, lug sole mules and sculpted table lamps. ${free ? "Delivery is free on every order, and you" : "You"} can collect at a park or get it at home.`,
    alternates: { canonical: "/" },
  };
}

export default async function HomePage() {
  const products = await getAllProducts();
  return (
    <SiteShell>
      <JsonLd data={itemListLd(getSiteUrl(), products)} />
      <main>
        <HomeHero />
        <ProductSpotlights />
        <OfferBanner />
        <ImageStrip />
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
