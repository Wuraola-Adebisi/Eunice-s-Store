import Image from "next/image";
import { getAllProducts, getSettings } from "../lib/cms";

export default async function BrandStatement() {
  const [[a, b], settings] = await Promise.all([getAllProducts(), getSettings()]);
  return (
    <section className="brand-story" aria-labelledby="brand-heading">
      <div className="brand-story-copy">
        <h2 id="brand-heading">Small shop. Clear promises.</h2>
        <p>Eunice&apos;s Store sells a few things we would buy ourselves. Every order has a clear price, a delivery window you can see before you pay, and a 4-digit code so your parcel only goes to you.</p>
        <ul className="brand-points">{settings.freeDelivery && <li>Free delivery on every order</li>}<li>Park pickup or home delivery</li><li>A 4-digit code so it only goes to you</li><li>7-day returns on unused items</li></ul>
      </div>
      <div className="brand-story-photos">
        {a && <span><Image src={a.image} alt="" fill sizes="25vw" /></span>}
        {b && <span><Image src={b.image} alt="" fill sizes="25vw" /></span>}
      </div>
    </section>
  );
}
