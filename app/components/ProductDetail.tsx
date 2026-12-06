import Image from "next/image";
import Link from "next/link";
import type { StoreProduct } from "../lib/products";
import { formatPrice } from "../lib/products";
import AddToBagButton from "./AddToBagButton";
import ProductGallery from "./ProductGallery";
import { ArrowDown, ArrowRight, Check, MessageCircle, PackageCheck, Truck } from "lucide-react";
import ProductCard from "./ProductCard";
import StickyBuyBar from "./StickyBuyBar";
import WishlistButton from "./WishlistButton";
import ShareButton from "./ShareButton";

type ProductStory = {
  lead: string;
  intro: string;
  storyTitle: string;
  story: string;
  moments: { title: string; body: string }[];
  stylingTitle: string;
  styling: string;
  closing: string;
};

const stories: Record<string, ProductStory> = {
  "everyday-bedding": {
    lead: "A softer start. A slower morning. A bed you look forward to coming back to.",
    intro: "The Everyday Set is a relaxed foundation for the room you return to every day. Easy to make your own, easy to live with, and made for the little reset that comes with turning down the bed.",
    storyTitle: "Make room for the everyday.",
    story: "A bedroom does not need much to feel considered. Start with a comfortable-looking foundation, keep the details simple, and let the things you already love do the rest. The Everyday Set is an invitation to make that daily ritual feel a little more intentional.",
    moments: [
      { title: "The daily reset", body: "For the small satisfaction of a freshly made bed and a room that feels ready for you." },
      { title: "A calm foundation", body: "A simple starting point that can sit comfortably alongside the colours and pieces you already own." },
      { title: "Your kind of comfort", body: "Style it neatly or keep it relaxed. Let your own routine set the pace." },
    ],
    stylingTitle: "Your room, your rhythm.",
    styling: "Pair with the cushions, throws and bedside details you already reach for. Keep the palette quiet or introduce colour through the finishing touches.",
    closing: "Make the everyday feel a little more like yours."
  },
  "soft-living": {
    lead: "The finishing touches that make a room feel lived in, loved and entirely yours.",
    intro: "The Soft Living Edit brings together the softer side of a space. Think warmth, texture and the details that help a room feel pulled together without feeling overdone.",
    storyTitle: "A little more feeling in every corner.",
    story: "The best rooms come together over time. A favourite corner, a texture you keep reaching for, a detail that makes the space feel more like home. This edit is a starting point for layering those thoughtful touches into the way you live.",
    moments: [
      { title: "Layer in warmth", body: "Use texture and soft accents to give a room a more welcoming feel." },
      { title: "Bring pieces together", body: "A considered edit makes it easier to build a space that feels cohesive without matching everything." },
      { title: "Make it personal", body: "Let the details reflect the colours, keepsakes and everyday objects that are already yours." },
    ],
    stylingTitle: "The art of the finishing touch.",
    styling: "Try layering different textures, keeping a shared colour story and leaving a little breathing room around the pieces you love most.",
    closing: "Small details. A space that feels like you."
  },
  "sunday-throw": {
    lead: "For slow mornings, one-more-chapter evenings and everything in between.",
    intro: "The Sunday Throw is an easy finishing layer for the sofa, the bed or your favourite place to pause. Keep it close for the moments when home is exactly where you want to be.",
    storyTitle: "Stay a little longer.",
    story: "Some of the best parts of being at home are the unplanned ones. A slower start, a quiet afternoon, a film you have seen before. A throw adds that final, lived-in layer to the spaces where those moments happen.",
    moments: [
      { title: "On the sofa", body: "Keep it within reach for a relaxed evening or a quiet afternoon at home." },
      { title: "At the end of the bed", body: "Add a finishing layer that brings the whole room together." },
      { title: "Wherever you pause", body: "Move it around as the day unfolds. The best home pieces are the ones you actually use." },
    ],
    stylingTitle: "A layer that goes with the flow.",
    styling: "Drape it casually over the arm of a sofa, fold it at the foot of the bed or keep it close to your favourite reading spot.",
    closing: "A little extra comfort, right where you need it."
  }
};

function getStory(product: StoreProduct): ProductStory {
  return stories[product.id] ?? {
    lead: "Thoughtful details for the spaces and routines that make a place feel like yours.",
    intro: product.description,
    storyTitle: "A considered addition to your home.",
    story: product.description,
    moments: [
      { title: "Made to fit your space", body: "Bring it into the room and make it part of the way you live." },
      { title: "Easy to make your own", body: "Style it with the colours, textures and pieces you already love." },
      { title: "Chosen with intention", body: "A thoughtful find for the everyday moments that make a house feel like home." },
    ],
    stylingTitle: "Make it your own.",
    styling: "Pair it with pieces you already own and let your personal style guide the finishing touches.",
    closing: "Thoughtfully chosen. Ready for your space."
  };
}

export default function ProductDetail({ product, allProducts }: { product: StoreProduct; allProducts: StoreProduct[] }) {
  const recommendations = allProducts.filter((item) => item.id !== product.id).slice(0, 2);
  const availability = product.availability ?? "inStock";
  const availabilityLabel = availability === "outOfStock" ? "Currently unavailable" : availability === "comingSoon" ? "Coming soon" : "In stock";
  const story = getStory(product);
  const secondaryImage = product.galleryImages?.[1] ?? product.image;
  const thirdImage = product.galleryImages?.[2] ?? product.image;

  return <>
    <nav className="breadcrumbs product-breadcrumbs" aria-label="Breadcrumb"><Link href="/">Eunice&apos;s Store</Link><span>/</span><Link href="/shop">Shop</Link><span>/</span><span aria-current="page">{product.name}</span></nav>

    <section className="product-landing-hero" data-tone={product.tone ?? "sky"}>
      <div className="product-landing-copy">
        <Link href="/shop" className="product-back-link"><ArrowRight size={15} aria-hidden="true"/> The collection</Link>
        <span className="product-landing-category">{product.category} <span aria-hidden="true">·</span> Eunice&apos;s Store</span>
        <h1>{product.name}</h1>
        <p className="product-landing-lead">{story.lead}</p>
        <p className="product-landing-intro">{story.intro}</p>
        <div className="product-landing-price-row">
          <strong>{formatPrice(product.priceKobo)}</strong>
          <span className="product-stock" data-availability={availability}><PackageCheck size={16} aria-hidden="true"/>{availabilityLabel}</span>
        </div>
        <div className="product-landing-actions" data-purchase-anchor>
          <AddToBagButton productId={product.id} availability={product.availability} showQuantity price={formatPrice(product.priceKobo)} variant="light"/>
          <WishlistButton productId={product.id} name={product.name} label="Save this piece"/>
          <ShareButton title={product.name}/>
        </div>
        <div className="product-landing-assurance">
          <span><Truck size={17} aria-hidden="true"/> Delivery across Nigeria</span>
          <span><MessageCircle size={17} aria-hidden="true"/> Support when you need it</span>
        </div>
        <a className="product-scroll-cue" href="#the-story">Explore the piece <ArrowDown size={15} aria-hidden="true"/></a>
      </div>
      <div className="product-landing-visual">
        <div className="product-landing-image">
          <ProductGallery name={product.name} image={product.image} imageAlt={product.imageAlt} images={product.galleryImages}/>
        </div>
        <span className="product-landing-image-note">A closer look at {product.name.toLowerCase()}</span>
      </div>
    </section>

    <section className="product-story-intro" id="the-story">
      <div className="product-story-intro-inner">
        <span className="product-section-kicker">A note on the piece</span>
        <h2>{story.storyTitle}</h2>
        <p>{story.story}</p>
      </div>
    </section>

    <section className="product-moments-section">
      <div className="product-section-heading">
        <div><span className="product-section-kicker">The little details</span><h2>Room for the things that matter.</h2></div>
        <p>Good pieces find their place in the everyday. Here are a few ways to make this one part of yours.</p>
      </div>
      <div className="product-moments-grid">
        {story.moments.map((moment, index) => <article className="product-moment" key={moment.title}>
          <span className="product-moment-number">0{index + 1}</span>
          <h3>{moment.title}</h3>
          <p>{moment.body}</p>
        </article>)}
      </div>
    </section>

    <section className="product-editorial-feature" data-tone={product.tone ?? "sky"}>
      <div className="product-editorial-image product-editorial-image-tall">
        <Image src={secondaryImage} alt={product.imageAlt} fill sizes="(max-width: 760px) 100vw, 50vw"/>
      </div>
      <div className="product-editorial-copy">
        <span className="product-section-kicker">A little inspiration</span>
        <h2>{story.stylingTitle}</h2>
        <p>{story.styling}</p>
        <Link href="/shop" className="product-inline-link">Explore the collection <ArrowRight size={16}/></Link>
      </div>
      <div className="product-editorial-image product-editorial-image-small">
        <Image src={thirdImage} alt={product.imageAlt} fill sizes="(max-width: 760px) 100vw, 28vw"/>
      </div>
    </section>

    <section className="product-buy-reminder">
      <div>
        <span className="product-section-kicker">Bring it home</span>
        <h2>{story.closing}</h2>
        <p>{product.description}</p>
      </div>
      <div className="product-buy-reminder-action">
        <strong>{formatPrice(product.priceKobo)}</strong>
        <AddToBagButton productId={product.id} availability={product.availability}/>
      </div>
    </section>

    <section className="product-information-section">
      <div className="product-information-intro">
        <span className="product-section-kicker">Good to know</span>
        <h2>Before it finds a home.</h2>
        <p>Everything you need to know before placing your order. If there is something specific you would like to check, our team is happy to help.</p>
        <Link href="/contact" className="product-inline-link">Ask us a question <ArrowRight size={16}/></Link>
      </div>
      <div className="product-information">
        <details open><summary>About this piece</summary><p>{product.description}</p><p>{story.intro}</p></details>
        <details><summary>Product details</summary><dl className="product-spec-list"><div><dt>Product</dt><dd>{product.name}</dd></div><div><dt>Category</dt><dd>{product.category}</dd></div><div><dt>Availability</dt><dd>{availabilityLabel}</dd></div><div><dt>Care and materials</dt><dd>Contact us for item-specific guidance</dd></div></dl></details>
        <details><summary>Delivery and payment</summary><p>Available delivery options, estimated arrival and applicable charges are confirmed for your destination before payment.</p><Link href="/shipping">Read shipping information</Link><Link href="/payments">Payment information</Link></details>
        <details><summary>Returns and refunds</summary><p>If an item arrives faulty, incorrect or not as described, contact us so we can help resolve it. Change-of-mind requests are handled under our returns policy.</p><Link href="/returns">Read the returns policy</Link></details>
      </div>
    </section>

    <section className="product-help-band">
      <div><span className="product-section-kicker">Need a hand?</span><h2>We can help you decide.</h2><p>Questions about the piece, ordering or delivery? Speak to the team before you buy.</p></div>
      <Link href="/contact" className="button-primary">Get in touch <ArrowRight size={16}/></Link>
    </section>

    <StickyBuyBar product={product}/>
    {recommendations.length > 0 && <section className="related-section product-related-section"><div className="product-section-heading"><div><span className="product-section-kicker">Keep looking</span><h2>More good things.</h2></div><Link className="product-inline-link" href="/shop">Shop all pieces <ArrowRight size={16}/></Link></div><div className="related-grid">{recommendations.map((item) => <ProductCard key={item.id} product={item}/>)}</div></section>}
  </>;
}
