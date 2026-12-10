import Image from "next/image";
import { getAllProducts } from "../lib/cms";

export default async function BrandStatement() {
  const [a, b] = await getAllProducts();
  return (
    <section className="brand-story" aria-labelledby="brand-heading">
      <div className="brand-story-copy">
        <h2 id="brand-heading">Small shop. Clear promises.</h2>
        <p>Eunice&apos;s Store sells a few things we would buy ourselves. Every order has a clear price and a delivery window you can see before you pay.</p>
      </div>
      <div className="brand-story-photos">
        {a && <span><Image src={a.image} alt="" fill sizes="25vw" /></span>}
        {b && <span><Image src={b.image} alt="" fill sizes="25vw" /></span>}
      </div>
    </section>
  );
}
