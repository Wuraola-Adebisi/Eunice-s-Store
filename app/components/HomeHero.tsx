import Image from "next/image";
import Link from "next/link";
import { getAllProducts, getSettings } from "../lib/cms";
import { Sparkle } from "./landing/Graphics";

const PLACES = ["hp-a", "hp-b", "hp-c", "hp-d"];

/** A short, airy hero: one line, one button, one offer, and the products around it. A moving band closes it off. */
export default async function HomeHero() {
  const [all, settings] = await Promise.all([getAllProducts(), getSettings()]);
  const products = all.slice(0, 4);
  const BAND = ["Pay securely online", "Park pickup or home delivery", `Delivered in ${settings.deliveryDaysMin} to ${settings.deliveryDaysMax} working days`, "Clear prices before you pay", "Real people to talk to"];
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
        </div>

        <div className="hero-simple-inner">
          <h1 id="home-hero-heading"><span className="hero-line">Things <mark>worth</mark></span><span className="hero-line">having at home.</span></h1>
          <Link className="button-primary hero-button" href="#shop">Shop now</Link>
          <ul className="hero-jump" aria-label="Jump to a product">{all.map((product) => <li key={product.id}><a href={`#p-${product.id}`}>{product.category}</a></li>)}</ul>
        </div>
      </section>
      <div className="home-band" aria-hidden="true">
        <div className="home-band-track">{[...BAND, ...BAND, ...BAND, ...BAND].map((text, i) => <span key={i}>{text}<Sparkle size={16} /></span>)}</div>
      </div>
    </>
  );
}
