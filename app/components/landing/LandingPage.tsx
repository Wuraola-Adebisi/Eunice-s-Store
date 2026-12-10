import Image from "next/image";
import type { ReactNode } from "react";
import { MessageCircle } from "lucide-react";
import type { ProductRecord } from "../../lib/cms";
import { ratingSummary, toClientProduct } from "../../lib/cms";
import { commonFaqs } from "../../lib/landing-content";
import { offersOf } from "../../lib/offers";
import type { StoreSettings } from "../../lib/settings";
import { deliveryWindow } from "../../lib/dates";
import { formatPrice } from "../../lib/products";
import JsonLd from "../JsonLd";
import { faqLd } from "../../lib/seo";
import BuyBox from "./BuyBox";
import StickyOffer from "./StickyOffer";
import GalleryStrip from "./GalleryStrip";
import ProductCard from "../ProductCard";
import { ProductArt, Stars } from "./Graphics";
import { PriceText } from "../Price";

type Block = { id: string; node: ReactNode };
type Theme = "white" | "neon" | "blue";

/**
 * Every landing page is complete on its own: the offer, the details, delivery, the registered business,
 * returns, FAQs and contact are all on the page, so a visitor from an ad never needs the homepage.
 */
export default function LandingPage({ product, settings, related = [] }: { product: ProductRecord; settings: StoreSettings; index: number; related?: ProductRecord[] }) {
  const { landing } = product;
  const arrival = deliveryWindow(settings.deliveryDaysMin, settings.deliveryDaysMax);
  const rating = ratingSummary(product);
  const gallery = [product.image, ...(product.galleryImages ?? [])];
  const pic = (n: number) => gallery[n % gallery.length];
  const gift = landing.gift?.name ? landing.gift : undefined;
  const wa = settings.whatsappNumber.replace(/\D/g, "");
  const offers = offersOf(product, gift?.name, settings.freeDelivery);
  const faqs = [...landing.faqs, ...commonFaqs(settings, offers.map((o) => o.short))];

  const problem: Block | null = landing.problem ? {
    id: "why",
    node: (
      <div className="lp-wrap lp-split lp-problem">
        <div className="lp-photo"><Image src={pic(1)} alt="" fill sizes="(max-width: 860px) 100vw, 45vw" /></div>
        <div className="lp-copy">
          <h2 className="lp-h2">{landing.problem.title}</h2>
          <ol className="lp-numbered">{landing.problem.points.map((point, i) => <li key={point.title}><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><div><h3>{point.title}</h3><p>{point.body}</p></div></li>)}</ol>
        </div>
      </div>
    ),
  } : null;

  const strip: Block | null = gallery.length > 1 ? {
    id: "gallery",
    node: (
      <div className="lp-wrap">
        <h2 className="lp-h2 lp-center">See it up close</h2>
        <GalleryStrip images={gallery} alt={product.imageAlt} />
      </div>
    ),
  } : null;

  const story: Block = {
    id: "story",
    node: (
      <div className="lp-wrap lp-split">
        <div className="lp-copy">
          <ProductArt kind={landing.art} className="lp-art" />
          <h2 className="lp-h2">{landing.story.title}</h2>
          <p>{landing.story.body}</p>
          <a className="lp-link" href="#buy">Get yours</a>
        </div>
        <div className="lp-photo"><Image src={landing.story.image ?? pic(0)} alt={product.imageAlt} fill sizes="(max-width: 860px) 100vw, 50vw" /></div>
      </div>
    ),
  };

  const reviews: Block | null = landing.reviews.length ? {
    id: "reviews",
    node: (
      <div className="lp-wrap">
        <h2 className="lp-h2 lp-center">What buyers say</h2>
        {rating && <p className="lp-center lp-rating-line"><Stars rating={rating.average} /> {rating.average} from {rating.count} {rating.count === 1 ? "review" : "reviews"}</p>}
        <ul className="lp-reviews">{landing.reviews.map((review, i) => (
          <li key={i}><Stars rating={review.rating} /><p>{review.body}</p><span>{review.name}{review.location ? `, ${review.location}` : ""}</span></li>
        ))}</ul>
      </div>
    ),
  } : null;

  const specs: [string, string][] = [
    ...(landing.specs ?? []),
    ["Price", formatPrice(product.priceKobo)],
    ...landing.options.map((o) => [o.name, o.values.join(", ")] as [string, string]),
    ["Availability", product.availability === "inStock" ? "In stock" : product.availability === "comingSoon" ? "Coming soon" : "Sold out"],
    ["Delivery", `${settings.deliveryDaysMin} to ${settings.deliveryDaysMax} working days, by park pickup or home delivery`],
    ["Returns", `${settings.returnDays} days, unused and in original packaging`],
  ];
  const know: Block = {
    id: "faq",
    node: (
      <div className="lp-wrap lp-split lp-know lp-faq">
        <div className="lp-copy">
          <h2 className="lp-h2">Good to know</h2>
          <p className="lp-lede">About the product, how to use it, and getting it to your door.</p>
          <div className="lp-ask">
            <MessageCircle size={26} aria-hidden="true" />
            <div><h3>Still deciding?</h3><p>Ask us anything. We reply quickly.</p></div>
            {wa ? <a className="lp-cta lp-cta-inline" href={`https://wa.me/${wa}?text=${encodeURIComponent(`Hi, I have a question about the ${product.name}`)}`} rel="noopener">Chat on WhatsApp</a> : <a className="lp-cta lp-cta-inline" href={`mailto:${settings.supportEmail}`}>Email us</a>}
          </div>
        </div>
        <div className="lp-faq-list">
          <details><summary>How to order</summary><ol className="lp-know-steps">
            <li><strong>Choose and add to cart.</strong> Pick your options on this page and add it to your cart.</li>
            <li><strong>Pay securely online.</strong> Choose park pickup or home delivery at checkout and pay online. Payment is always made before delivery. We do not take payment at the door.</li>
            <li><strong>Get your delivery code.</strong> We email your receipt and a 4-digit code. Keep it for delivery.</li>
            <li><strong>Say the code when it arrives.</strong> Tell the code to the rider or park agent. They hand your order over once it matches, so it only goes to you.</li>
          </ol></details>
          <details><summary>Description</summary><p>{landing.story.body}</p></details>
          <details><summary>How to use</summary><ol className="lp-know-steps">{landing.steps.map((step) => <li key={step.title}><strong>{step.title}.</strong> {step.body}</li>)}</ol></details>
          <details><summary>Details and sizes</summary><dl className="lp-specs">{specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd><PriceText text={v}/></dd></div>)}</dl></details>
          <details><summary>Delivery and returns</summary><p>{`Pick park pickup or home delivery at checkout. Delivery takes ${settings.deliveryDaysMin} to ${settings.deliveryDaysMax} working days. You can return unused items in their original packaging within ${settings.returnDays} days of delivery.`} <a href="/returns">Read the full returns and refunds policy</a>.</p></details>
          {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p><PriceText text={a}/></p></details>)}
        </div>
      </div>
    ),
  };

  const more: Block | null = related.length ? {
    id: "related",
    node: (
      <div className="lp-wrap">
        <h2 className="lp-h2 lp-center">You may also like</h2>
        <div className="product-grid-2 home-grid">{related.map((r) => <ProductCard key={r.id} product={toClientProduct(r)} />)}</div>
      </div>
    ),
  } : null;

  // One clear path: see it, why it works, the story, what buyers say, then answers. Delivery, offers and
  // the how-to-order steps already live in the buy box and the "Good to know" list, so they are not repeated.
  const sequence: [Block | null, Theme][] = [
    [strip, "white"], [problem, "blue"], [story, "white"], [reviews, "neon"], [know, "white"],
  ];
  const ordered: { block: Block; theme: Theme }[] = sequence.flatMap(([block, theme]) => (block ? [{ block, theme }] : []));
  // "You may also like" comes after everything about this product.
  if (more) ordered.push({ block: more, theme: "white" });

  return (
    <main className="lp" data-product={product.id}>
      <JsonLd data={faqLd(faqs)} />
      <section id="buy" className="lp-section lp-hero" data-theme="white"><div className="lp-wrap"><BuyBox product={product} settings={settings} arrival={arrival} rating={rating} /></div></section>
      {ordered.map(({ block, theme }, i) => (
        <section key={block.id} id={block.id} className="lp-section" data-theme={theme} data-last={i === ordered.length - 1 ? "" : undefined}>
          {block.node}
        </section>
      ))}
      <StickyOffer name={product.name} image={product.image} priceKobo={product.priceKobo} arrival={arrival} cta="Choose options" />
    </main>
  );
}
