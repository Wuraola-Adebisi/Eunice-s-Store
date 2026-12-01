import { Studio } from "sanity";
import config from "../../../sanity.config";

export const dynamic = "force-static";
export const metadata = {
  title: "Store content studio",
  robots: { index: false, follow: false },
};

export default function StudioPage() {
  const isConfigured = Boolean(
    process.env.NEXT_PUBLIC_SANITY_PROJECT_ID &&
    process.env.NEXT_PUBLIC_SANITY_DATASET
  );

  if (!isConfigured) {
    return (
      <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "2rem", fontFamily: "Arial, sans-serif" }}>
        <section style={{ maxWidth: 620, lineHeight: 1.6 }}>
          <p style={{ textTransform: "uppercase", letterSpacing: ".12em", fontSize: 12 }}>Eunice's Store · Content studio</p>
          <h1>Connect your Sanity project</h1>
          <p>The Studio and content schemas are ready. Add your Sanity project ID and dataset to the environment variables to open the editor.</p>
          <p>Required: NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET.</p>
        </section>
      </main>
    );
  }

  return <Studio config={config} />;
}
