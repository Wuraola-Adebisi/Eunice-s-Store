import Image from "next/image";
import Link from "next/link";
import { getAllProducts } from "../lib/cms";

export default async function HomeHero() {
  const products = await getAllProducts();
  return (
    <section className="hero" aria-labelledby="home-hero-heading">
      <div className="hero-copy">
        <p className="hero-kicker">Cushions, sneakers, mules and lamps</p>
        <h1 id="home-hero-heading">Good things,<br />free delivery.</h1>
        <p className="hero-lede">Buy 2 and delivery is on us. Buy 3, pay for 2. Pick up at a park near you or get it at home.</p>
        <div className="actions">
          <Link className="button-primary" href="#shop">Shop now</Link>
          <Link className="button-secondary" href="/shipping">Delivery details</Link>
        </div>
      </div>
      <div className="hero-mosaic">
        {products.slice(0, 4).map((product, i) => (
          <Link key={product.id} href={`/shop/${product.id}`} className={`hero-tile hero-tile-${i}`} aria-label={product.name}>
            <Image src={product.image} alt={product.imageAlt} fill priority={i < 2} sizes="(max-width: 800px) 50vw, 25vw" />
            <span>{product.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
