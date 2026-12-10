import type { Metadata } from "next";
import RecoverCart from "../../components/RecoverCart";
import SiteShell from "../../components/SiteShell";

export const metadata: Metadata = { title: "Opening your cart", robots: { index: false, follow: false } };

export default function RecoverPage() {
  return <SiteShell><main className="page-main"><RecoverCart /></main></SiteShell>;
}
