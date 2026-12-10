import Image from "next/image";
import { getAllProducts } from "../lib/cms";
import { getText } from "../lib/site-copy";

export default async function BrandStatement() {
  const [[a, b], text] = await Promise.all([getAllProducts(), getText()]);
  return (
    <section className="brand-story" aria-labelledby="brand-heading">
      <div className="brand-story-copy">
        <h2 id="brand-heading">{text("home.brandTitle")}</h2>
        <p>{text("home.brandText")}</p>
      </div>
      <div className="brand-story-photos">
        {a && <span><Image src={a.image} alt="" fill sizes="25vw" /></span>}
        {b && <span><Image src={b.image} alt="" fill sizes="25vw" /></span>}
      </div>
    </section>
  );
}
