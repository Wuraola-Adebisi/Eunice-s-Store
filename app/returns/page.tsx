import SiteShell from "../components/SiteShell";

export const metadata = { title: "Returns" };

export default function ReturnsPage() {
  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          <span className="eyebrow">The aftercare</span>
          <h1>RETURNS.</h1>
          <p>
            We want you to feel confident about what you&apos;re buying,
            including what happens if something isn&apos;t right.
          </p>
        </section>
        <section className="content-page">
          <h2>Our returns policy is being finalised</h2>
          <p>
            Eligibility windows, item condition requirements, exchange options
            and refund timelines will be clearly stated here before sales
            begin. We will not accept orders until the policy is published.
          </p>
        </section>
      </main>
    </SiteShell>
  );
}
