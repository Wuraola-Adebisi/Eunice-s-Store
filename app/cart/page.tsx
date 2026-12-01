import SiteShell from "../components/SiteShell";
import CartPageContent from "../components/CartPageContent";
import { getHomepageContent, getStoreProducts } from "../lib/store-content";

export const metadata = { title: "Your cart" };

export default async function CartPage() {
  const [products, homepage] = await Promise.all([getStoreProducts(), getHomepageContent()]);
  const offerCode = homepage?.offerCode || "FIRST10";

  return <SiteShell><main><section className="page-hero"><span className="eyebrow">Your selection</span><h1>YOUR CART.</h1><p>Review the pieces you’ve picked. Your cart stays with you as you browse.</p></section><CartPageContent products={products} offerCode={offerCode} /></main></SiteShell>;
}
