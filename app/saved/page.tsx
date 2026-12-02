import SiteShell from "../components/SiteShell";
import SavedItems from "../components/SavedItems";

export const metadata = { title: "Saved", robots: { index: false, follow: true } };

export default function SavedPage() {
  return (
    <SiteShell>
      <main>
        <section className="page-hero">
          <h1>Saved.</h1>
          <p>The pieces you have hearted. They stay on this device.</p>
        </section>
        <SavedItems />
      </main>
    </SiteShell>
  );
}
