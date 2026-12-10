import Image from "next/image";
import Link from "next/link";
import { Truck } from "lucide-react";
import { getAllProducts, getSettings } from "../lib/cms";
import { Sparkle, Sticker } from "./landing/Graphics";

const PLACES = ["hp-a", "hp-b", "hp-c", "hp-d"];
const band = (free: boolean, returnDays: number) => [free ? "Free delivery on every order" : "Delivery across Nigeria", "Pay online, safely", "Park pickup or home delivery", `${returnDays}-day returns`, "Delivery code for every order", "Registered business"];

/** A short, airy hero: one line, one button, one offer, and the products around it. A moving band closes it off. */
export default async function HomeHero() {
  const [all, settings] = await Promise.all([getAllProducts(), getSettings()]);
  const products = all.slice(0, 4);
  const BAND = band(settings.freeDelivery, settings.returnDays);
  return (
    <>
      <section className="hero hero-simple" aria-labelledby="home-hero-heading">
        <span className="hero-blob hero-blob-a" aria-hidden="true" />
        <span className="hero-blob hero-blob-b" aria-hidden="true" />
        <Sparkle className="hero-simple-sparkle" size={36} />
        <Sparkle className="hero-simple-sparkle hero-simple-sparkle-b" size={22} />

        <div className="hero-photos" aria-hidden="true">
          {products.map((product, i) => (
            <span key={product.id} className={`hero-photo ${PLACES[i]}`}>
              <Image src={product.image} alt="" fill priority sizes="(max-width: 860px) 40vw, 22vw" />
            </span>
          ))}
          {settings.freeDelivery && <Sticker text="Free delivery" className="hero-sticker" />}
        </div>

        <div className="hero-simple-inner">
          {settings.freeDelivery && <p className="hero-pill"><Truck size={16} aria-hidden="true" /> Free delivery on every order</p>}
          <h1 id="home-hero-heading"><span className="hero-line">Things <mark>worth</mark></span><span className="hero-line">having at home.</span></h1>
          <Link className="button-primary hero-button" href="#shop">Shop now</Link>
        </div>
      </section>
      <div className="home-band" aria-hidden="true">
        <div className="home-band-track">{[...BAND, ...BAND, ...BAND, ...BAND].map((text, i) => <span key={i}>{text}<Sparkle size={16} /></span>)}</div>
      </div>
    </>
  );
}
