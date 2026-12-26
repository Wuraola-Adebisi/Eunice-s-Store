import { Fragment, type ReactNode } from "react";
import type { ProductRecord } from "../../lib/cms";
import { ratingSummary } from "../../lib/cms";
import { getSiteContent, getText } from "../../lib/site-copy";
import { pageFaqs } from "../../lib/page-faqs";
import { packSizes } from "../../lib/offers";
import { perksOf } from "../../lib/perks";
import type { StoreSettings } from "../../lib/settings";
import { deliveryWindow } from "../../lib/dates";
import JsonLd from "../JsonLd";
import { faqLd } from "../../lib/seo";
import BuyBox from "./BuyBox";
import FeaturesSection from "./sections/FeaturesSection";
import HowItWorksSection from "./sections/HowItWorksSection";
import UpCloseSection from "./sections/UpCloseSection";
import DifferentSection from "./sections/DifferentSection";
import ReviewsSection from "./sections/ReviewsSection";
import OffersSection from "./sections/OffersSection";
import ChatSection from "./sections/ChatSection";
import KnowSection from "./sections/KnowSection";
import FaqSection from "./sections/FaqSection";
import GuaranteeBanner from "./sections/GuaranteeBanner";
import TrustSection from "./sections/TrustSection";
import PixelEvent from "../pixel/PixelEvent";
import PerksStrip from "./PerksStrip";
import RelatedSection from "./sections/RelatedSection";
import StatementSection from "./sections/StatementSection";
import SectionCta from "./SectionCta";
import PageBanner from "./PageBanner";
import RememberView from "../RememberView";
import DiscoveryShelf from "../DiscoveryShelf";
import type { MediaSlot } from "../../lib/landing-content";
import { giftLabel } from "../../lib/gift";

type Block = { id: string; theme: "white" | "soft" | "blue"; node: ReactNode; cta?: boolean };
type Props = { product: ProductRecord; settings: StoreSettings; index: number; related?: ProductRecord[]; addOns?: ProductRecord[]; boughtTogether?: boolean };

/**
 * A product page that walks the buyer through a decision: buy box first, then the product up close, what buyers say,
 * why it is different, what they get, how it works, the packs, who they are buying from and the answers. Nearly all of it is white.
 */
export default async function LandingPage({ product, settings, related = [], addOns = [], boughtTogether = false }: Props) {
  const [{ productFaqs }, text] = await Promise.all([getSiteContent(), getText()]);
  const { landing } = product;
  const rating = ratingSummary(product);
  const arrival = deliveryWindow(settings.deliveryDaysMin, settings.deliveryDaysMax);
  const faqs = pageFaqs(product, settings, productFaqs);
  const packs = packSizes(product, giftLabel(landing.gift), settings.freeDelivery);

  // The product's photos handed out down the page in turn, so each section has one and neighbours differ.
  const photos = [product.image, ...(product.galleryImages ?? [])];
  const photo = (n: number) => photos[n % photos.length];
  // A picture, GIF or video chosen in admin for a section wins. Otherwise the section gets the next product photo.
  const media = (slot: MediaSlot, n: number) => {
    const chosen = landing.media?.[slot];
    return chosen?.src ? { src: chosen.src, fit: chosen.fit ?? "fill", alt: chosen.alt?.trim() || product.imageAlt } : { src: photo(n), fit: "fill" as const, alt: product.imageAlt, auto: true };
  };

  const blocks: (Block | false)[] = [
    // The order follows how people decide: see it up close, hear from buyers, see why it is worth it and how it is used,
    // then pick a pack, then the proof that paying first is safe, how ordering works and straight answers to what is left.
    // The feeling line comes straight after the buy box, before any detail.
    !!landing.statement?.text.trim() && { id: "statement", theme: "blue", node: <StatementSection text={landing.statement!.text} highlight={landing.statement!.highlight} /> },
    { id: "details", cta: true, theme: "white", node: <UpCloseSection product={product} title={text("lp.detailsTitle")} /> },
    landing.reviews.length > 0 && { id: "reviews", cta: true, theme: "white", node: <ReviewsSection reviews={landing.reviews} rating={rating} alt={product.imageAlt} image={product.image} /> },
    (landing.different?.points.length ?? 0) > 0 && { id: "different", cta: true, theme: "soft", node: <DifferentSection product={product} media={media("different", 3)} /> },
    landing.benefits.length > 0 && { id: "features", cta: true, theme: "white", node: <FeaturesSection product={product} title={text("lp.featuresTitle")} media={media("features", 1)} /> },
    landing.steps.length > 0 && { id: "how", cta: true, theme: "white", node: <HowItWorksSection product={product} media={media("how", 2)} /> },
    packs.length > 1 && { id: "offers", theme: "soft", node: <OffersSection product={product} packs={packs} freeDelivery={settings.freeDelivery} title={text("lp.offersTitle")} lead={text("lp.offersLead")} /> },
    { id: "trust", cta: true, theme: "white", node: <TrustSection cac={settings.cac} title={text("lp.trustTitle")} /> },
    { id: "promise", theme: "blue", node: <GuaranteeBanner days={settings.returnDays} title={text("lp.promiseTitle")} body={text("lp.promiseText")} badge={text("lp.promiseBadge")} link={text("lp.promiseLink")} media={media("promise", 4)} /> },
    { id: "know", cta: true, theme: "white", node: <KnowSection title={text("lp.knowTitle")} steps={text("lp.howToOrder")} media={media("know", 0)} /> },
    { id: "faq", cta: true, theme: "white", node: <FaqSection faqs={faqs} media={media("faq", 1 + Math.floor(photos.length / 2))} title={text("lp.faqTitle")} lead={text("lp.faqLead")} productLabel={text("lp.faqProduct", { product: product.name })} storeLabel={text("lp.faqStore")} /> },
    { id: "chat", theme: "soft", node: <ChatSection product={product} settings={settings} title={text("lp.chatTitle")} body={text("lp.chatText")} button={text("lp.chatButton")} emailButton={text("lp.chatEmail")} message={text("lp.chatMessage", { product: product.name })} media={media("chat", 2 + Math.floor(photos.length / 2))} /> },
    related.length > 0 && { id: "related", theme: "white", node: <RelatedSection related={related} title={product.category === "Mum and baby" && related.every((r) => r.category === product.category) ? "More for you and baby" : text("lp.relatedTitle")} /> },
    // Without "You may also like", people who are not on an ad page still get a way to keep browsing.
    related.length === 0 && !settings.focusedPages && { id: "explore", theme: "white", node: <DiscoveryShelf title={text("lp.discoverTitle")} exclude={[product.id]} /> },
  ];
  const sections = blocks.filter((block): block is Block => Boolean(block));
  // Designed banners sit after the section chosen for them. One whose section is not on this page goes after the trust section.
  const banners = (landing.banners ?? []).filter((b) => b.src?.trim());
  const ids = new Set(["buy", ...sections.map((s) => s.id)]);
  const bannersAfter = (id: string) => banners.filter((b) => (ids.has(b.after) ? b.after : "trust") === id);
  const bannerRow = (id: string) => bannersAfter(id).map((banner, k) => (
    <section key={`banner-${id}-${k}`} className="lp-section lp-banner" data-theme="white"><PageBanner banner={banner} fallbackAlt={product.imageAlt} /></section>
  ));
  // Buy buttons sit at the end of every third section, counted from the last place the shopper could buy (the buy box or the packs),
  // plus one after the questions, where people make up their minds. The sections in between keep building the case.
  const BUY_POINTS = new Set(["offers"]);
  const faqAt = sections.findIndex((s) => s.id === "faq");
  const withCta = new Set<string>();
  let since = 0;
  sections.forEach((s, i) => {
    if (BUY_POINTS.has(s.id)) { since = 0; return; }
    since += 1;
    if (since >= 3 && s.cta && i !== faqAt - 1) { withCta.add(s.id); since = 0; }
  });
  if (faqAt >= 0) withCta.add("faq");
  const available = product.availability !== "outOfStock" && product.availability !== "comingSoon";

  return (
    <main className="lp" data-product={product.id}>
      <RememberView id={product.id} />
      <JsonLd data={faqLd(faqs.map((f) => [f.q, f.a]))} />
      <section id="buy" className="lp-section lp-hero" data-theme="white"><div className="lp-wrap"><BuyBox product={product} settings={settings} arrival={arrival} rating={rating} addOns={addOns} boughtTogether={boughtTogether} /></div></section>
      <PixelEvent name="ViewContent" params={{ content_ids: [product.id], content_name: product.name, content_type: "product", value: product.priceKobo / 100, currency: "NGN" }}
        ga={{ name: "view_item", params: { currency: "NGN", value: product.priceKobo / 100, items: [{ item_id: product.id, item_name: product.name, price: product.priceKobo / 100 }] } }} />
      <PerksStrip perks={perksOf(product, settings, rating)} />
      {bannerRow("buy")}
      {sections.map((block, i) => (
        <Fragment key={block.id}>
        <section id={block.id} className="lp-section" data-theme={block.theme} data-last={i === sections.length - 1 ? "" : undefined}>
          {block.node}
          {withCta.has(block.id) && <SectionCta section={block.id} label={text(`lp.ctaButton.${block.id}`)} note={text(`lp.ctaNote.${block.id}`)} name={product.name} image={product.image} rating={rating} priceKobo={product.priceKobo} available={available} />}
        </section>
        {bannerRow(block.id)}
        </Fragment>
      ))}
    </main>
  );
}
