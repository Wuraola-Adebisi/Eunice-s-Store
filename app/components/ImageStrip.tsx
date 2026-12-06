import Image from "next/image";
import Link from "next/link";
import { getAllProducts } from "../lib/cms";

/** A wall of product photography between the sections. */
export default async function ImageStrip() {
  const products = await getAllProducts();
  const images = products.flatMap((p) => [p.image, ...(p.galleryImages ?? []).slice(0, 2)].map((src) => ({ src, id: p.id, name: p.name }))).slice(0, 12);
  return (
    <section className="image-strip" aria-label="Product photos">
      <div className="image-strip-track">
        {[...images, ...images].map((img, i) => (
          <Link key={i} href={`/shop/${img.id}`} className="image-strip-item" aria-label={img.name} tabIndex={i >= images.length ? -1 : undefined} aria-hidden={i >= images.length ? true : undefined}><Image src={img.src} alt="" fill sizes="240px" /></Link>
        ))}
      </div>
    </section>
  );
}
