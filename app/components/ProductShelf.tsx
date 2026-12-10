import Link from "next/link";
import { getStorefrontProducts, toClientProduct } from "../lib/cms";
import ProductCard from "./ProductCard";

type Props = { id: string; title: string; note?: string; filter: "all" | "bestsellers" | "new"; href: string; linkLabel: string };

export default async function ProductShelf({ id, title, note, filter, href, linkLabel }: Props) {
  const products = (await getStorefrontProducts()).filter((p) => (filter === "bestsellers" ? p.isBestseller : filter === "new" ? p.isNew : true)).map(toClientProduct);
  if (!products.length) return null;
  return (
    <section className="section" id={id} aria-labelledby={`${id}-h`}>
      <div className="section-heading"><div><h2 id={`${id}-h`}>{title}</h2>{note && <p className="section-note">{note}</p>}</div><Link className="text-link" href={href}>{linkLabel}</Link></div>
      <div className="product-grid-2 home-grid">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </section>
  );
}
