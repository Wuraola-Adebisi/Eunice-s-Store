import Image from "next/image";
import Link from "next/link";
import { Check, ShieldCheck, Truck } from "lucide-react";
import type { ProductRecord } from "../lib/cms";
import { toClientProduct } from "../lib/cms";
import { offersOf } from "../lib/offers";
import { formatPrice, isOnSale } from "../lib/products";
import type { StoreSettings } from "../lib/settings";
import QuickAdd from "./QuickAdd";
import WishlistButton from "./WishlistButton";
import { ProductArt, Sticker, Sparkle, Stars } from "./landing/Graphics";

const themes = ["white", "neon", "white", "blue"] as const;

/** A full section for one product: photos, a detail card, its own deal, and a way into its landing page. */
export default function ProductSpotlight({ product, settings, index }: { product: ProductRecord; settings: StoreSettings; index: number }) {
  const client = toClientProduct(product);
  const theme = themes[index % themes.length];
  const offers = offersOf(product, product.landing.gift?.name);
  const photos = [product.image, ...(product.galleryImages ?? [])].slice(0, 4);
  const rating = client.rating;
  const flip = index % 2 === 1;

  return (
    <section className={`spot ${flip ? "is-flip" : ""}`} id={`p-${product.id}`} data-theme={theme} aria-labelledby={`h-${product.id}`}>
      <div className="spot-grid">
        <div className="spot-media">
          <Link href={`/shop/${product.id}`} className="spot-main" aria-label={`Open the ${product.name} page`}>
            <Image src={photos[0]} alt={product.imageAlt} fill priority={index === 0} sizes="(max-width: 860px) 100vw, 50vw" />
          </Link>
          <Sticker text={product.landing.sticker} className="spot-sticker" />
          <Sparkle className="spot-sparkle" size={30} />
          {photos.length > 1 && (
            <ul className="spot-thumbs">
              {photos.slice(1).map((src, i) => (
                <li key={src}><Link href={`/shop/${product.id}`} aria-label={`More photos of ${product.name}`}><Image src={src} alt="" fill sizes="120px" /></Link>{i === 2 && <span />}</li>
              ))}
            </ul>
          )}
        </div>

        <article className="spot-card">
          <div className="spot-card-top">
            <span className="spot-cat">{product.category}</span>
            <WishlistButton productId={product.id} name={product.name} />
          </div>
          <h2 id={`h-${product.id}`}>{product.name}</h2>
          {rating && <p className="spot-rating"><Stars rating={rating.average} /> {rating.average} <span>({rating.count})</span></p>}
          <p className="spot-tag">{product.landing.headline}</p>
          <p className="spot-desc">{product.description}</p>

          <p className="spot-price"><strong>{formatPrice(product.priceKobo)}</strong>{isOnSale(product) && <s>{formatPrice(product.compareAtPriceKobo as number)}</s>}<span className={`spot-stock is-${product.availability}`}>{product.availability === "inStock" ? "In stock" : product.availability === "comingSoon" ? "Coming soon" : "Sold out"}</span></p>

          {offers.length > 0 && <ul className="spot-offers">{offers.map((o) => <li key={o.kind}>{o.short}</li>)}</ul>}

          <ul className="spot-points">{product.landing.highlights.map((h) => <li key={h}><Check size={16} aria-hidden="true" /> {h}</li>)}</ul>

          <dl className="spot-facts">
            {product.landing.options.map((o) => <div key={o.name}><dt>{o.name}</dt><dd>{o.values.length > 6 ? `${o.values[0]} to ${o.values[o.values.length - 1]}` : o.values.join(", ")}</dd></div>)}
            <div><dt>Delivery</dt><dd>{settings.deliveryDaysMin} to {settings.deliveryDaysMax} working days</dd></div>
            <div><dt>Returns</dt><dd>{settings.returnDays} days, unused</dd></div>
          </dl>

          <QuickAdd product={client} full />
          <p className="spot-assure"><Truck size={16} aria-hidden="true" /> Park pickup or home delivery <ShieldCheck size={16} aria-hidden="true" /> 4-digit delivery code</p>
          <Link className="spot-more" href={`/shop/${product.id}`}>See the full page, reviews and FAQs</Link>
        </article>
      </div>
      <ProductArt kind={product.landing.art} className="spot-art" />
    </section>
  );
}
