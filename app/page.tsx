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

export default function HomePage() {
  return (
    <SiteShell>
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
