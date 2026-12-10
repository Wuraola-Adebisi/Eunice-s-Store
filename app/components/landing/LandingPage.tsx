import Image from "next/image";
import type { ReactNode } from "react";
import { Heart, Layers, ShieldCheck, Sparkles, Sun, Truck } from "lucide-react";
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
import ProductCard from "../ProductCard";
import { ArrowDoodle, HomeArt, OfferArt, ParkArt, PinCard, ProductArt, Sparkle, Squiggle, Stars } from "./Graphics";

const icons = { sparkle: Sparkles, heart: Heart, truck: Truck, shield: ShieldCheck, sun: Sun, layers: Layers };

type Block = { id: string; node: ReactNode };
type Theme = "white" | "neon" | "blue";

/**
 * Every landing page is complete on its own: the offer, the details, delivery, the registered business,
 * returns, FAQs and contact are all on the page, so a visitor from an ad never needs the homepage.
 */
export default function LandingPage({ product, settings, index, related = [] }: { product: ProductRecord; settings: StoreSettings; index: number; related?: ProductRecord[] }) {
  const { landing } = product;
  const arrival = deliveryWindow(settings.deliveryDaysMin, settings.deliveryDaysMax);
  const rating = ratingSummary(product);
  const gallery = [product.image, ...(product.galleryImages ?? [])];
  const gift = landing.gift?.name ? landing.gift : undefined;
  const offers = offersOf(product, gift?.name, settings.freeDelivery);
  const faqs = [...landing.faqs, ...commonFaqs(settings, offers.map((o) => o.short))];
  const ticker = [...offers.map((o) => o.short), `${settings.returnDays}-day returns`, "Park pickup or home delivery", "4-digit delivery code", "Registered business"];

  const benefits: Block = {
    id: "benefits",
    node: (
      <div className="lp-wrap">
        <h2 className="lp-h2">{landing.benefitsTitle}</h2>
        <ul className="lp-benefits">
          {landing.benefits.map((benefit) => {
            const Icon = icons[benefit.icon] ?? Sparkles;
            return <li key={benefit.title}><span className="lp-icon"><Icon size={24} strokeWidth={2} aria-hidden="true" /></span><h3>{benefit.title}</h3><p>{benefit.body}</p></li>;
          })}
        </ul>
      </div>
    ),
  };

  const offerBlock: Block | null = offers.length ? {
    id: "offers",
    node: (
      <div className="lp-wrap">
        <h2 className="lp-h2 lp-center">{offers.length === 1 ? "The deal on this one" : "What comes with it"}</h2>
        <ul className="lp-offers">
          {offers.map((offer) => (
            <li key={offer.kind}>
              <OfferArt kind={offer.kind} units={offer.units} amount={offer.kind === "bundle" ? offer.title.replace(/^.*save /, "") : undefined} />
              <h3>{offer.title}</h3>
              <p>{offer.kind === "free-unit" ? `Order ${offer.units} and pay for ${offer.units - 1}. The free one can be any style.` : offer.kind === "delivery" ? `We pay for delivery on every order, to a park or to your door.` : offer.kind === "bundle" ? `Order ${offer.units} of the ${product.name} together and ${offer.title.replace(/^.*save /, "")} comes off the total.` : `A free ${gift?.name.toLowerCase()} goes in your parcel${offer.units > 1 ? ` when you order ${offer.units}` : " with every order"}.`}</p>
            </li>
          ))}
        </ul>
        <p className="lp-center"><a className="lp-cta lp-cta-inline" href="#buy">Pick your pack</a></p>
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
        <div className="lp-photo"><Image src={landing.story.image ?? gallery[1] ?? product.image} alt={product.imageAlt} fill sizes="(max-width: 860px) 100vw, 50vw" /></div>
      </div>
    ),
  };

  const steps: Block = {
    id: "how",
    node: (
      <div className="lp-wrap lp-split lp-split-flip">
        <div className="lp-photo"><Image src={gallery[2] ?? product.image} alt={product.imageAlt} fill sizes="(max-width: 860px) 100vw, 50vw" /></div>
        <div className="lp-copy">
          <h2 className="lp-h2">{landing.stepsTitle}</h2>
          <ol className="lp-steps">{landing.steps.map((step, i) => <li key={step.title}><span className="lp-step-num">{i + 1}</span><div><h3>{step.title}</h3><p>{step.body}</p></div></li>)}</ol>
        </div>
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
  const details: Block = {
    id: "details",
    node: (
      <div className="lp-wrap lp-narrow">
        <h2 className="lp-h2 lp-center">The details</h2>
        <dl className="lp-specs">{specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
    ),
  };

  const delivery: Block = {
    id: "delivery",
    node: (
      <div className="lp-wrap">
        <h2 className="lp-h2 lp-center">Get it your way</h2>
        <p className="lp-lede lp-center">Pick park pickup or home delivery at checkout. Either way, your order is protected by a 4-digit code that only you have.</p>
        <div className="lp-delivery">
          <div className="lp-delivery-card"><ParkArt /><h3>Park pickup</h3><p>Collect at the motor park you choose. Lower fee.</p></div>
          <div className="lp-delivery-card"><HomeArt /><h3>Home delivery</h3><p>A rider brings it to your address. Keep your phone close.</p></div>
          <div className="lp-delivery-card"><PinCard /><h3>Your 4-digit code</h3><p>We email it after you pay. Say it to the rider or agent when they arrive, so the parcel only goes to you.</p></div>
        </div>
      </div>
    ),
  };

  const trust: Block = {
    id: "trust",
    node: (
      <div className="lp-wrap lp-split lp-trust">
        <div className="lp-copy">
          <h2 className="lp-h2">Shop with confidence</h2>
          <p>We are a registered Nigerian business. Our certificate is on this page so you can check who you are paying.</p>
          <dl className="lp-facts">
            <div><dt>Registered name</dt><dd>{settings.cac.businessName}</dd></div>
            <div><dt>RC number</dt><dd>{settings.cac.rcNumber}</dd></div>
            <div><dt>Returns</dt><dd>{settings.returnDays} days, unused and in original packaging</dd></div>
            <div><dt>Payment</dt><dd>Secure Bachs checkout. We never see your card details.</dd></div>
            <div><dt>Help</dt><dd>{settings.supportEmail}{settings.whatsappNumber ? ` or WhatsApp ${settings.whatsappNumber}` : ""}</dd></div>
          </dl>
        </div>
        <div className="lp-cert"><Image src={settings.cac.image} alt="Corporate Affairs Commission certificate of incorporation" width={600} height={780} unoptimized={settings.cac.image.endsWith(".svg")} /></div>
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

  const faq: Block = {
    id: "faq",
    node: (
      <div className="lp-wrap lp-faq lp-narrow">
        <h2 className="lp-h2 lp-center">Questions people ask</h2>
        <div className="lp-faq-list">{faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </div>
    ),
  };

  const final: Block = {
    id: "final",
    node: (
      <div className="lp-wrap lp-final">
        <div>
          <h2 className="lp-h2">{landing.headline}</h2>
          <p className="lp-lede">{offers[0] ? offers[0].short + ". " : ""}From {formatPrice(product.priceKobo)}.</p>
          <a className="lp-cta lp-cta-inline" href="#buy">Get yours</a>
        </div>
        <ProductArt kind={landing.art} className="lp-art lp-art-big" />
      </div>
    ),
  };

  const whites = [benefits, story, reviews, details, faq].filter(Boolean) as Block[];
  const accents = [offerBlock, steps, delivery, trust, final].filter(Boolean) as Block[];
  const first: Theme = index % 2 === 0 ? "neon" : "blue";
  const other: Theme = first === "neon" ? "blue" : "neon";

  const ordered: { block: Block; theme: Theme }[] = [];
  let accentCount = 0;
  const nextAccent = (): Theme => (accentCount++ % 2 === 0 ? other : first);
  while (accents.length || whites.length) {
    if (whites.length) ordered.push({ block: whites.shift()!, theme: "white" });
    if (accents.length) ordered.push({ block: accents.shift()!, theme: nextAccent() });
  }
  const last = ordered.length - 1;
  // The final call to action always closes the page, then the FAQ sits just before it.
  const finalIdx = ordered.findIndex((o) => o.block.id === "final");
  if (finalIdx !== -1 && finalIdx !== last) ordered.push(ordered.splice(finalIdx, 1)[0]);
  // "You may also like" comes after everything about this product.
  if (more) ordered.push({ block: more, theme: "white" });

  return (
    <main className="lp" data-product={product.id}>
      <JsonLd data={faqLd(faqs)} />
      <section id="buy" className="lp-section lp-hero" data-theme="white"><div className="lp-wrap"><BuyBox product={product} settings={settings} arrival={arrival} rating={rating} /></div></section>
      <div className="lp-ticker" aria-hidden="true">
        <div className="lp-ticker-track">{[...ticker, ...ticker].map((text, i) => <span key={i}>{text}<Sparkle size={16} /></span>)}</div>
      </div>
      {ordered.map(({ block, theme }, i) => (
        <section key={block.id} id={block.id} className="lp-section" data-theme={theme} data-last={i === ordered.length - 1 ? "" : undefined}>
          {block.id === "offers" && <><Squiggle className="lp-squiggle" /><ArrowDoodle className="lp-arrow" /></>}
          {block.node}
        </section>
      ))}
      <StickyOffer name={product.name} image={product.image} priceKobo={product.priceKobo} arrival={arrival} cta="Choose options" />
    </main>
  );
}
