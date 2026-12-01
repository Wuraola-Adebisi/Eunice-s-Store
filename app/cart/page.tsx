import SiteShell from "../components/SiteShell";
import CartPageContent from "../components/CartPageContent";

export const metadata = { title: "Your bag" };

export default function CartPage() {
  return <SiteShell><main><section className="page-hero"><span className="eyebrow">Your selection</span><h1>YOUR BAG.</h1><p>Review the pieces you’ve picked. Your bag stays with you as you browse.</p></section><CartPageContent /></main></SiteShell>;
}
