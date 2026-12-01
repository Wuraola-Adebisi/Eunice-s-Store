import Image from "next/image";
import Link from "next/link";

export default function HomeHero() {
  return (
    <section className="hero scallop-bottom" aria-labelledby="home-hero-heading">
      <svg className="hero-swoosh" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 96 C 120 20, 260 20, 380 62 S 560 92, 600 40" />
      </svg>
      <div className="hero-copy">
        <span className="hero-eyebrow">THE FIRST EDIT · EUNICE’S STORE</span>
        <h1 id="home-hero-heading">
          Make room
          <br />
          for better.
        </h1>
        <p>
          Everyday essentials, chosen with care for the rooms you live in and
          the small routines that fill them.
        </p>
        <div className="actions">
          <Link className="button-primary" href="/shop">
            Explore the collection
          </Link>
          <Link className="button-secondary" href="/about">
            Our point of view
          </Link>
        </div>
      </div>
      <div className="hero-art">
        <div className="hero-arch">
          <Image
            src="https://res.cloudinary.com/dnkfg07ov/image/upload/v1796132807/Magniberg_Bedding_2019_lfpaf8.jpg"
            alt="Calm bedroom styled with neutral bedding"
            fill
            priority
            unoptimized
            sizes="(max-width: 800px) 90vw, 40vw"
            className="hero-photo"
          />
        </div>
        <span className="hero-sticker" aria-hidden="true">
          Edit
          <br />
          no. 1
        </span>
      </div>
    </section>
  );
}
