import Link from "next/link";
import { getAllProducts } from "../lib/cms";
import { ArrowDoodle, Sparkle, Swoosh } from "./landing/Graphics";

/** A short hero. The products do the selling, one section each, right below. */
export default async function HomeHero() {
  const products = await getAllProducts();
  return (
    <section className="hero hero-simple" aria-labelledby="home-hero-heading">
      <Swoosh className="hero-simple-swoosh" />
      <Sparkle className="hero-simple-sparkle" size={36} />
      <span className="hero-blob hero-blob-a" aria-hidden="true" /><span className="hero-blob hero-blob-b" aria-hidden="true" />
      <div className="hero-simple-inner">
        <h1 id="home-hero-heading"><span className="hero-line">Things <mark>worth</mark></span><span className="hero-line">having at home.</span></h1>
        <p className="hero-lede">Cushions, sneakers, mules and lamps. Each one has its own deal, and delivery is free on more than one of them.</p>
        <Link className="button-primary" href="#shop">Shop now</Link>
        <ArrowDoodle className="hero-simple-arrow" />
      </div>
      <ul className="hero-jump" aria-label="Jump to a product">
        {products.map((p) => <li key={p.id}><a href={`#p-${p.id}`}>{p.category}</a></li>)}
      </ul>
    </section>
  );
}
