import Image from "next/image";
import Link from "next/link";
import { getAllProducts } from "../lib/cms";
import { getText } from "../lib/site-copy";
import { Sparkle } from "./landing/Graphics";

const PLACES = ["hp-a", "hp-b", "hp-c", "hp-d"];

/** A short, airy hero: one line, one button, one offer, and the products around it. A moving band closes it off. */
export default async function HomeHero() {
  const [all, text] = await Promise.all([getAllProducts(), getText()]);
  const products = all.slice(0, 4);
  // One button per category, pointing at the first product in it, so a range like mum and baby shows once.
  const categories = all.filter((p, i) => all.findIndex((q) => q.category === p.category) === i);
  const BAND = text("home.band").split("\n").map((line) => line.trim()).filter(Boolean);
  const line1 = text("home.heroLine1");
  const mark = text("home.heroHighlight");
  const at = mark ? line1.indexOf(mark) : -1;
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
          <h1 id="home-hero-heading"><span className="hero-line">{at < 0 ? line1 : <>{line1.slice(0, at)}<mark>{mark}</mark>{line1.slice(at + mark.length)}</>}</span><span className="hero-line">{text("home.heroLine2")}</span></h1>
          <Link className="button-primary hero-button" href="#shop">{text("home.heroButton")}</Link>
          <ul className="hero-jump" aria-label="Jump to a product">{categories.map((product) => <li key={product.id}><a href={`#p-${product.id}`}>{product.category}</a></li>)}</ul>
        </div>
      </section>
      <div className="home-band" aria-hidden="true">
        <div className="home-band-track">{[...BAND, ...BAND, ...BAND, ...BAND].map((text, i) => <span key={i}>{text}<Sparkle size={16} /></span>)}</div>
      </div>
    </>
  );
}
