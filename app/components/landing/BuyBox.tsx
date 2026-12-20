"use client";

import { LOW_STOCK, stockLimit } from "../../lib/stock-limits";
import { useEffect, useMemo, useRef, useState } from "react";
import { burst } from "../../lib/confetti";
import { Check, Truck, Lock } from "lucide-react";
import type { ProductRecord } from "../../lib/cms";
import type { StoreSettings } from "../../lib/settings";
import { bundleSavingFor, freeUnitsFor } from "../../lib/pricing";
import QtyStepper from "./pack/QtyStepper";
import OfferNote from "./pack/OfferNote";
import PackTiles from "./pack/PackTiles";
import MobileBuyBar from "./MobileBuyBar";
import BuyProof from "./BuyProof";
import NewsletterForm from "../NewsletterForm";
import { packSizes } from "../../lib/offers";
import OptionPicker from "./pack/OptionPicker";
import AddOns from "./pack/AddOns";
import { useCart } from "../useCart";
import { pixelEvent, pixelValue } from "../../lib/pixel";
import { gaEvent, naira, variantOf } from "../../lib/analytics";
import ProductGallery from "../ProductGallery";
import { Sticker, Stars } from "./Graphics";
import { Price } from "../Price";
import ProductAbout from "./ProductAbout";
import { giftLabel } from "../../lib/gift";

type Props = { product: ProductRecord; settings: StoreSettings; arrival: string; rating: { average: number; count: number } | null; addOns?: ProductRecord[]; boughtTogether?: boolean };

const needsChoice = (name: string) => /size/i.test(name);

export default function BuyBox({ product, settings, arrival, rating, addOns = [], boughtTogether = false }: Props) {
  const { addItem, openDrawer } = useCart();
  const options = product.landing.options;
  const [qty, setQty] = useState(1);
  const initial = () => Object.fromEntries(options.map((option) => [option.name, needsChoice(option.name) ? "" : option.values[0]]));
  const [choices, setChoices] = useState<Record<string, string>[]>(() => [initial()]);
  const [error, setError] = useState("");
  const cta = useRef<HTMLButtonElement>(null);
  const [added, setAdded] = useState(false);
  const [extras, setExtras] = useState<string[]>([]);
  const toggleExtra = (id: string) => setExtras((current) => (current.includes(id) ? current.filter((x) => x !== id) : [...current, id]));

  const units = useMemo(() => Array.from({ length: qty }, (_, index) => choices[index] ?? initial()), [qty, choices]); // eslint-disable-line react-hooks/exhaustive-deps

  function pickPack(requested: number) {
    const next = Math.min(10, Math.max(1, requested));
    setQty(next);
    setChoices((current) => Array.from({ length: next }, (_, index) => current[index] ?? { ...(current[0] ?? initial()) }));
    setError("");
  }

  useEffect(() => {
    const onAdd = () => add();
    window.addEventListener("buy-box-add", onAdd);
    return () => window.removeEventListener("buy-box-add", onAdd);
  });

  useEffect(() => {
    const onPick = (event: Event) => pickPack(Number((event as CustomEvent).detail) || 1);
    window.addEventListener("pick-pack", onPick);
    return () => window.removeEventListener("pick-pack", onPick);
  });

  function setChoice(index: number, name: string, value: string) {
    setError("");
    setChoices((current) => Array.from({ length: qty }, (_, i) => (i === index ? { ...(current[i] ?? initial()), [name]: value } : current[i] ?? initial())));
  }

  const free = freeUnitsFor(qty, product);
  const pay = product.priceKobo * (qty - free) - bundleSavingFor(qty, product);
  const unavailable = product.availability === "outOfStock" || product.availability === "comingSoon";
  // What the same quantity would cost at full price, so a sale or pack saving can be shown against it.
  const fullKobo = (product.compareAtPriceKobo && product.compareAtPriceKobo > product.priceKobo ? product.compareAtPriceKobo : product.priceKobo) * qty;
  const packs = packSizes(product, giftLabel(product.landing.gift), settings.freeDelivery);
  const stockText = product.availability === "inStock" ? (typeof product.stock === "number" && product.stock <= LOW_STOCK ? `Only ${product.stock} left` : "In stock") : product.availability === "comingSoon" ? "Coming soon" : "Sold out";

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
    const chosenExtras = addOns.filter((item) => extras.includes(item.id));
    for (const item of chosenExtras) addItem(item.id, 1, {});
    const total = pay + chosenExtras.reduce((sum, item) => sum + item.priceKobo, 0);
    burst(cta.current);
    pixelEvent("AddToCart", { content_ids: [product.id, ...chosenExtras.map((item) => item.id)], content_name: product.name, content_type: "product", value: pixelValue(total), currency: "NGN" });
    gaEvent("add_to_cart", { currency: "NGN", value: naira(total), items: [
      ...[...grouped.values()].map((g) => ({ item_id: product.id, item_name: product.name, price: naira(product.priceKobo), quantity: g.quantity, item_variant: variantOf(g.options) })),
      ...chosenExtras.map((item) => ({ item_id: item.id, item_name: item.name, price: naira(item.priceKobo), quantity: 1 })),
    ] });
    if (chosenExtras.length) gaEvent("add_on_added", { items: chosenExtras.map((item) => item.id).join(","), from: product.id });
    setExtras([]);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
    window.setTimeout(openDrawer, 350);
  }

  return (
    <div className="lp-buy">
      <div className="lp-left">
      <div className="lp-gallery">
        <div className="lp-gallery-frame"><ProductGallery name={product.name} image={product.image} imageAlt={product.imageAlt} images={product.galleryImages} videos={product.videos} /></div>
        <Sticker text={product.landing.sticker} className="lp-hero-sticker" />
      </div>
      </div>
      <div className="lp-buy-card lp-pdp">
        {rating && <a className="lp-rating" href="#reviews"><Stars rating={rating.average} /> <strong>{rating.average}</strong> <span>{rating.count} {rating.count === 1 ? "review" : "reviews"}</span></a>}
        <h1>{product.name}</h1>
        <p className="lp-sub">{product.landing.subheadline}</p>
        {product.landing.highlights.length > 0 && (
          <ul className="lp-ticks">{product.landing.highlights.slice(0, 3).map((item) => <li key={item}><Check size={15} strokeWidth={2.6} aria-hidden="true" /> {item}</li>)}</ul>
        )}

        <div className="lp-price-row">
          <strong className="lp-price"><span key={pay} className="price-pop"><Price kobo={pay} /></span></strong>
          {fullKobo > pay && <s className="lp-price-was"><Price kobo={fullKobo} /></s>}
          {fullKobo > pay && <span className="lp-price-save">Save <Price kobo={fullKobo - pay} /></span>}
          {qty > 1 && <span className="lp-price-for">for {qty}</span>}
          <span className={`lp-stock is-${product.availability}`}>{stockText}</span>
        </div>

        {packs.length > 1
          ? <PackTiles product={product} packs={packs} qty={qty} freeDelivery={settings.freeDelivery} onPick={pickPack} />
          : <OfferNote product={product} qty={qty} freeDelivery={settings.freeDelivery} />}

        {options.length > 0 && (
          <div className="lp-options" id="options">
            {units.map((unit, index) => (
              <div className="lp-option-row" key={index}>
                {qty > 1 && <span className="lp-option-label">Item {index + 1}</span>}
                {options.map((option) => (
                  <OptionPicker key={option.name} group={`opt-${index}-${option.name}`} name={option.name} values={option.values} value={unit[option.name] ?? ""} onChange={(value) => setChoice(index, option.name, value)} />
                ))}
              </div>
            ))}
          </div>
        )}
        {error && <p className="lp-error" role="alert">{error}</p>}

        {!unavailable && <AddOns items={addOns} picked={extras} onToggle={toggleExtra} boughtTogether={boughtTogether} />}

        <div className="lp-buy-row" data-buy-row>
          <QtyStepper qty={qty} onChange={pickPack} max={stockLimit(product)} compact />
          <button type="button" ref={cta} className={`lp-cta ${added ? "is-added" : ""}`} onClick={add} disabled={unavailable}>
            {unavailable ? "Not available right now" : added ? "Added to cart \u2713" : "Add to cart"}
          </button>
        </div>

        {unavailable && (
          <div className="lp-restock">
            <p><strong>{product.availability === "comingSoon" ? "Coming soon." : "Sold out for now."}</strong> Leave your email and we will tell you the moment it is back.</p>
            <NewsletterForm source="restock" tag={`restock:${product.id}`} button="Notify me" done="Done. We will email you when it is back in stock." />
          </div>
        )}

        <ul className="lp-assure">
          <li><Truck size={17} aria-hidden="true" /> <span>Get it by <strong>{arrival}</strong></span></li>
          <li><Lock size={17} aria-hidden="true" /> <span>Secure online payment</span></li>
        </ul>
        <BuyProof reviews={product.landing.reviews} returnDays={settings.returnDays} />
        <ProductAbout about={product.landing.about} />
      </div>
      <MobileBuyBar name={product.name} priceKobo={pay} disabled={unavailable} />
    </div>
  );
}
