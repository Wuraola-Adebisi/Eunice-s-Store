import Image from "next/image";
import Link from "next/link";
import { getHomepageContent } from "../lib/store-content";

const DEFAULT_HERO_IMAGE = "https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/Magniberg_Bedding_2019_lfpaf8.jpg";

export default async function HomeHero() {
  const content = await getHomepageContent();

  return (
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow">{content?.heroEyebrow || "The first edit · Thoughtfully selected"}</span>
        <h1>
          {content?.heroTitle || <>MAKE ROOM<br /><em>FOR</em> BETTER.</>}
        </h1>
        <p>
          {content?.heroDescription || "Everyday essentials, considered properly. A softer kind of statement for the spaces you live in and the moments that make them yours."}
        </p>
        <div className="actions">
          <Link className="button-primary" href="/shop">Explore the collection</Link>
          <Link className="button-secondary" href="/about">Our point of view</Link>
        </div>
      </div>
      <div className="hero-art">
        <Image
          src={content?.heroImage || DEFAULT_HERO_IMAGE}
          alt={content?.heroImageAlt || "Editorial bedding inspiration in a calm, considered bedroom"}
          fill
          priority
          sizes="(max-width: 800px) 100vw, 50vw"
          className="hero-photo"
        />
        <span className="art-label">Eunice&apos;s Store · The edit no. 01</span>
        <span className="hero-image-caption">A little more considered.</span>
      </div>
    </section>
  );
}
