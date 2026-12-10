"use client";

import { useMemo, useRef, useState } from "react";
import { burst } from "../../lib/confetti";
import { Check, ShieldCheck, Truck, Lock } from "lucide-react";
import type { ProductRecord } from "../../lib/cms";
import type { StoreSettings } from "../../lib/settings";
import { formatPrice } from "../../lib/products";
import { bundleSavingFor, freeUnitsFor } from "../../lib/pricing";
import { packSizes } from "../../lib/offers";
import { useCart } from "../useCart";
import ProductGallery from "../ProductGallery";
import { Sticker, Stars, Swoosh, Sparkle } from "./Graphics";
import { Price, PriceText } from "../Price";

type Props = { product: ProductRecord; settings: StoreSettings; arrival: string; rating: { average: number; count: number } | null };

const needsChoice = (name: string) => /size/i.test(name);

export default function BuyBox({ product, settings, arrival, rating }: Props) {
  const { addItem, openDrawer } = useCart();
  const options = product.landing.options;
  const gift = product.landing.gift;
  const packs = packSizes(product, gift?.name, settings.freeDelivery);
  const [qty, setQty] = useState(1);
  const initial = () => Object.fromEntries(options.map((option) => [option.name, needsChoice(option.name) ? "" : option.values[0]]));
  const [choices, setChoices] = useState<Record<string, string>[]>(() => [initial()]);
  const [error, setError] = useState("");
  const cta = useRef<HTMLButtonElement>(null);
  const [added, setAdded] = useState(false);
  const minDelivery = settings.freeDelivery ? 1 : product.freeDeliveryMinUnits ?? 0;
  const minGift = product.giftMinUnits ?? 0;

  const units = useMemo(() => Array.from({ length: qty }, (_, index) => choices[index] ?? initial()), [qty, choices]); // eslint-disable-line react-hooks/exhaustive-deps

  function pickPack(next: number) {
    setQty(next);
    setChoices((current) => Array.from({ length: next }, (_, index) => current[index] ?? { ...(current[0] ?? initial()) }));
    setError("");
  }

  function setChoice(index: number, name: string, value: string) {
    setError("");
    setChoices((current) => Array.from({ length: qty }, (_, i) => (i === index ? { ...(current[i] ?? initial()), [name]: value } : current[i] ?? initial())));
  }

  const free = freeUnitsFor(qty, product);
  const pay = product.priceKobo * (qty - free) - bundleSavingFor(qty, product);
  const unavailable = product.availability === "outOfStock" || product.availability === "comingSoon";

  function add() {
    for (const unit of units) {
      for (const option of options) {
        if (!unit[option.name]) {
          setError(`Choose your ${option.name.replace(/\s*\(.*\)/, "").toLowerCase()} first.`);
          document.getElementById("options")?.scrollIntoView({ behavior: "smooth", block: "center" });
          return;
        }
      }
    }
    const grouped = new Map<string, { options: Record<string, string>; quantity: number }>();
    for (const unit of units) {
      const key = JSON.stringify(unit);
      const existing = grouped.get(key);
      if (existing) existing.quantity += 1;
      else grouped.set(key, { options: unit, quantity: 1 });
    }
    for (const entry of grouped.values()) addItem(product.id, entry.quantity, entry.options);
    burst(cta.current);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
    window.setTimeout(openDrawer, 350);
  }

  return (
    <div className="lp-buy">
      <div className="lp-left">
      <div className="lp-gallery">
        <Swoosh className="lp-hero-swoosh" />
        <Sparkle className="lp-hero-sparkle lp-hero-sparkle-a" size={34} />
        <Sparkle className="lp-hero-sparkle lp-hero-sparkle-b" size={22} />
        <div className="lp-gallery-frame"><ProductGallery name={product.name} image={product.image} imageAlt={product.imageAlt} images={product.galleryImages} /></div>
        <Sticker text={product.landing.sticker} className="lp-hero-sticker" />
      </div>
        {product.landing.benefits.length > 0 && (
          <ul className="lp-tiles" aria-label="Why people choose it">
            {product.landing.benefits.slice(0, 4).map((benefit) => <li key={benefit.title}><h3>{benefit.title}</h3><p>{benefit.body}</p></li>)}
          </ul>
        )}
      </div>
      <div className="lp-buy-card">
        {rating && <p className="lp-rating"><Stars rating={rating.average} /> <strong>{rating.average}</strong> <span>{rating.count} {rating.count === 1 ? "review" : "reviews"}</span></p>}
        <h1>{product.landing.headline}</h1>
        <p className="lp-product-name">{product.name} <span className={`lp-stock is-${product.availability}`}>{product.availability === "inStock" ? "In stock" : product.availability === "comingSoon" ? "Coming soon" : "Sold out"}</span></p>
        <p className="lp-sub">{product.landing.subheadline}</p>
        {product.landing.highlights.length > 0 && (
          <ul className="lp-chips">{product.landing.highlights.map((item) => <li key={item}><Check size={15} aria-hidden="true" /> {item}</li>)}</ul>
        )}

        <fieldset className="lp-packs">
          <legend>How many?</legend>
          {packs.map((count, index) => {
            const freeUnits = freeUnitsFor(count, product);
            const saving = bundleSavingFor(count, product);
            const price = product.priceKobo * (count - freeUnits) - saving;
            const selected = qty === count;
            const perks: string[] = [];
            if (saving > 0) perks.push(`Save ${formatPrice(saving)}`);
            if (minDelivery && count >= minDelivery) perks.push("Free delivery");
            if (minGift && count >= minGift && gift?.name) perks.push("Free gift");
            return (
              <label key={count} className={selected ? "lp-pack is-selected" : "lp-pack"}>
                <input type="radio" name="pack" checked={selected} onChange={() => pickPack(count)} />
                <span className="lp-pack-main">
                  <span className="lp-pack-title">{freeUnits > 0 ? `Buy ${count - freeUnits}, get ${freeUnits} free` : count === 1 ? "Just 1" : `Buy ${count}`}</span>
                  {perks.length > 0 && <span className="lp-pack-perks">{perks.map((perk) => <em key={perk}><PriceText text={perk}/></em>)}</span>}
                </span>
                <span className="lp-pack-price"><Price kobo={price}/>{(freeUnits > 0 || saving > 0) && <s><Price kobo={product.priceKobo * count}/></s>}</span>
                {index === packs.length - 1 && packs.length > 1 && saving > 0 && <span className="lp-pack-flag">Best value</span>}
              </label>
            );
          })}
        </fieldset>

        {options.length > 0 && (
          <div className="lp-options" id="options">
            {units.map((unit, index) => (
              <div className="lp-option-row" key={index}>
                {qty > 1 && <span className="lp-option-label">Item {index + 1}</span>}
                {options.map((option) => (
                  <label key={option.name}>
                    <span>{option.name}</span>
                    <select value={unit[option.name] ?? ""} onChange={(event) => setChoice(index, option.name, event.target.value)}>
                      {!unit[option.name] && <option value="">Select</option>}
                      {option.values.map((value) => <option key={value} value={value}>{value}</option>)}
                    </select>
                  </label>
                ))}
              </div>
            ))}
          </div>
        )}
        {error && <p className="lp-error" role="alert">{error}</p>}
        {gift?.name && minGift > 0 && qty >= minGift && <p className="lp-gift">Free with this order: <strong>{gift.name}</strong></p>}

        <button type="button" ref={cta} className={`lp-cta ${added ? "is-added" : ""}`} onClick={add} disabled={unavailable} data-purchase-anchor>
          {unavailable ? "Not available right now" : added ? "Added to cart \u2713" : <>Add to cart <span aria-hidden="true">·</span> <span key={pay} className="price-pop"><Price kobo={pay}/></span></>}
        </button>

        <ul className="lp-reassure">
          <li><Truck size={18} aria-hidden="true" /> <span>Get it by <strong>{arrival}</strong></span></li>
          <li><ShieldCheck size={18} aria-hidden="true" /> <span>{settings.returnDays}-day returns on unused items</span></li>
          <li><Lock size={18} aria-hidden="true" /> <span>Secure payment. A 4-digit code makes sure it reaches you.</span></li>
        </ul>
        <div className="lp-guarantee">
          <ShieldCheck size={30} aria-hidden="true" />
          <div><h3>{settings.returnDays}-day return guarantee</h3><p>Changed your mind? Send it back unused within {settings.returnDays} days. <a href="/returns">How returns work</a></p></div>
        </div>
        {product.landing.problem && <a className="lp-why-link" href="#why">See why it works <span aria-hidden="true">↓</span></a>}
      </div>
    </div>
  );
}
