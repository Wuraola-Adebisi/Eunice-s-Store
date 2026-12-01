import Link from "next/link";
import SiteShell from "./components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <main className="not-found-page">
        <span className="eyebrow">A little detour</span>
        <h1>Page not found.</h1>
        <p>We couldn&apos;t find that page. It may have moved, or the link may be incorrect.</p>
        <Link className="button-primary" href="/">Back to the homepage</Link>
      </main>
    </SiteShell>
  );
}
