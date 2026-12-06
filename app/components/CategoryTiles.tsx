import Image from "next/image";
import Link from "next/link";
import { getAllProducts } from "../lib/cms";

/** One tile per product, so every product is one tap from the top of the homepage. */
export default async function CategoryTiles() {
  const products = await getAllProducts();
  return (
    <section className="section category-section" id="collections" aria-labelledby="category-heading">
      <div className="section-heading"><h2 id="category-heading">Shop by collection</h2><Link className="text-link" href="/shop">View all</Link></div>
      <div className="category-tiles">
        {products.map((product) => (
          <Link key={product.id} className="category-tile" href={`/shop/${product.id}`} data-tone={product.tone ?? "sky"}>
            <span className="category-tile-media"><Image src={product.image} alt="" fill sizes="(max-width: 700px) 50vw, 25vw" /></span>
            <span className="category-tile-copy">{product.category}<small>{product.name}</small></span>
          </Link>
        ))}
      </div>
    </section>
  );
}
