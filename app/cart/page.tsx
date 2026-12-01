import Link from "next/link";
import SiteShell from "../components/SiteShell";
export const metadata = { title: "Your bag" };
export default function CartPage() { return <SiteShell><main><section className="page-hero"><span className="eyebrow">Your selection</span><h1>YOUR BAG.</h1><p>Your bag will hold the pieces you've chosen. We're currently preparing the catalogue and checkout.</p></section><section className="content-page"><h2>Nothing here just yet.</h2><p>When the collection is available, you can review your items, apply eligible offers and continue to secure checkout from here.</p><Link className="button-primary" href="/shop">Continue exploring</Link></section></main></SiteShell>; }
