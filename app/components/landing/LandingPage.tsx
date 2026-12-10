import type { ReactNode } from "react";
import type { ProductRecord } from "../../lib/cms";
import { ratingSummary } from "../../lib/cms";
import { commonFaqs } from "../../lib/landing-content";
import { offersOf } from "../../lib/offers";
import type { StoreSettings } from "../../lib/settings";
import { deliveryWindow } from "../../lib/dates";
import JsonLd from "../JsonLd";
import { faqLd } from "../../lib/seo";
import BuyBox from "./BuyBox";
import StickyOffer from "./StickyOffer";
import FeaturesSection from "./sections/FeaturesSection";
import HowItWorksSection from "./sections/HowItWorksSection";
import GallerySection from "./sections/GallerySection";
import WhySection from "./sections/WhySection";
import StorySection from "./sections/StorySection";
import ReviewsSection from "./sections/ReviewsSection";
import KnowSection from "./sections/KnowSection";
import RelatedSection from "./sections/RelatedSection";

type Block = { id: string; theme: "white" | "soft"; node: ReactNode };
type Props = { product: ProductRecord; settings: StoreSettings; index: number; related?: ProductRecord[] };

/**
 * A product page that walks the buyer through a decision: buy box first, then what they get, how it works,
 * the product up close, why it works, the story, what buyers say and the answers. Nearly all of it is white.
 */
export default function LandingPage({ product, settings, related = [] }: Props) {
  const { landing } = product;
  const rating = ratingSummary(product);
  const gallery = [product.image, ...(product.galleryImages ?? [])];
  const arrival = deliveryWindow(settings.deliveryDaysMin, settings.deliveryDaysMax);
  const offers = offersOf(product, landing.gift?.name, settings.freeDelivery);
  const faqs = [...landing.faqs, ...commonFaqs(settings, offers.map((o) => o.short))].slice(0, 7);

  const blocks: (Block | false)[] = [
    landing.benefits.length > 0 && { id: "features", theme: "white", node: <FeaturesSection product={product} /> },
    landing.steps.length > 0 && { id: "how", theme: "white", node: <HowItWorksSection product={product} /> },
    gallery.length > 1 && { id: "gallery", theme: "white", node: <GallerySection images={gallery} alt={product.imageAlt} /> },
    !!landing.problem && { id: "why", theme: "soft", node: <WhySection problem={landing.problem!} image={gallery[1 % gallery.length]} /> },
    { id: "story", theme: "white", node: <StorySection product={product} fallbackImage={gallery[0]} /> },
    landing.reviews.length > 0 && { id: "reviews", theme: "white", node: <ReviewsSection reviews={landing.reviews} rating={rating} /> },
    { id: "faq", theme: "white", node: <KnowSection product={product} settings={settings} faqs={faqs} /> },
    related.length > 0 && { id: "related", theme: "white", node: <RelatedSection related={related} /> },
  ];
  const sections = blocks.filter((block): block is Block => Boolean(block));

  return (
    <main className="lp" data-product={product.id}>
      <JsonLd data={faqLd(faqs)} />
      <section id="buy" className="lp-section lp-hero" data-theme="white"><div className="lp-wrap"><BuyBox product={product} settings={settings} arrival={arrival} rating={rating} /></div></section>
      {sections.map((block, i) => (
        <section key={block.id} id={block.id} className="lp-section" data-theme={block.theme} data-last={i === sections.length - 1 ? "" : undefined}>{block.node}</section>
      ))}
      <StickyOffer name={product.name} image={product.image} priceKobo={product.priceKobo} arrival={arrival} cta="Choose options" />
    </main>
  );
}
