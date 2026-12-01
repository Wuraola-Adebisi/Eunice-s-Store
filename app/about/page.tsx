import SiteShell from "../components/SiteShell";

export const metadata = { title: "Our point of view" };

export default function AboutPage() {
  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          <span className="eyebrow">Our point of view</span>
          <h1>
            GOOD THINGS.
            <br />
            GOOD REASONS.
          </h1>
          <p>
            We&apos;re building a store around a simple idea: what you bring into
            your life should earn its place there.
          </p>
        </section>
        <section className="content-page">
          <h2>Less noise. More intention.</h2>
          <p>
            Eunice&apos;s Store is being shaped as a thoughtful destination for
            everyday purchases. We care about the product, but also the
            experience around it: useful information, considered presentation,
            fair value and support that is easy to reach.
          </p>
          <h2>Value is in the details.</h2>
          <p>
            We want you to understand what makes a product worth its price.
            That means clear descriptions, honest imagery, useful
            specifications and transparent policies. No inflated promises. No
            mystery at checkout.
          </p>
          <h2>A store still taking shape</h2>
          <p>
            Our first collection is being finalised. As the catalogue comes
            together, this page will tell you more about what we select, why we
            select it and what you can expect from shopping with us.
          </p>
        </section>
      </main>
    </SiteShell>
  );
}
