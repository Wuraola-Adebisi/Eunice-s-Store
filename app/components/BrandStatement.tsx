import Link from "next/link";

export default function BrandStatement() {
  return (
    <>
      <section className="blue-band">
        <div><span className="eyebrow">A little less, a lot better</span><h2>Make everyday<br />feel considered.</h2></div>
        <div><p>We believe the things we live with should feel as good as they look. Thoughtful textures, useful details and a point of view that makes a space feel like yours.</p><div className="actions"><Link className="button-secondary" href="/about">The thinking behind the store</Link></div></div>
      </section>
      <section className="editorial-strip">
        <div className="editorial-image editorial-image-one"><span>01 / TEXTURE</span></div>
        <div className="editorial-copy"><span className="eyebrow">The details make the difference</span><h2>Good things.<br /><em>Well chosen.</em></h2><p>From the feel of a fabric to the finish of a detail, we pay attention to what makes a product worth bringing home.</p><Link className="text-link" href="/shop">Find your favourites</Link></div>
        <div className="editorial-image editorial-image-two"><span>02 / EVERYDAY</span></div>
      </section>
    </>
  );
}
