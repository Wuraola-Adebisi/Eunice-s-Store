import Link from "next/link";

export default function BrandStatement() {
  return (
    <>
      <section className="blue-band scallop-top scallop-bottom">
        <h2>Make everyday<br />feel considered.</h2>
        <div>
          <p>We believe the things we live with should feel as good as they look. Good textures, useful details and a point of view that makes a space feel like yours.</p>
          <div className="actions"><Link className="button-primary" href="/about">The thinking behind the store</Link></div>
        </div>
      </section>
      <section className="editorial-strip">
        <div className="editorial-image editorial-image-one" role="img" aria-label="Close view of home textiles" />
        <div className="editorial-copy">
          <h2>Good things, well chosen.</h2>
          <p>From the feel of a fabric to the finish of a detail, we look at what makes a product worth bringing home.</p>
          <Link className="button-secondary" href="/shop">Find your favourites</Link>
        </div>
        <div className="editorial-image editorial-image-two" role="img" aria-label="Arranged homeware and gift details" />
      </section>
    </>
  );
}
