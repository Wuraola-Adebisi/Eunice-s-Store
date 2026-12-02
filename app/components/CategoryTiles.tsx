import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { products } from "../lib/products";

const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function CategoryTiles() {
  const catalogue = products.slice(0, 2);
  const categories = Array.from(new Set(catalogue.map((product) => product.category)));
  if (!categories.length) return null;

  return (
    <section className="section category-section" aria-labelledby="category-heading">
      <div className="section-heading">
        <h2 id="category-heading">Shop by category.</h2>
      </div>
      <div className="category-tiles">
        {categories.map((category) => {
          const items = catalogue.filter((product) => product.category === category);
          const lead = items[0];
          return (
            <Link key={category} className="category-tile" href={`/shop#${slug(category)}`} data-tone={lead.tone ?? "sky"}>
              <span className="category-tile-media"><Image src={lead.image} alt="" fill sizes="(max-width: 700px) 40vw, 18vw" /></span>
              <span className="category-tile-copy">
                <strong>{category}</strong>
                <span>{items.length} {items.length === 1 ? "piece" : "pieces"}</span>
              </span>
              <ArrowUpRight className="category-tile-arrow" size={26} aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
