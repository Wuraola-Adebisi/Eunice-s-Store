import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LandingPage from "../../components/landing/LandingPage";
import LandingHeader from "../../components/landing/LandingHeader";
import LandingFooter from "../../components/landing/LandingFooter";
import CartDrawer from "../../components/CartDrawer";
import FloatingActions from "../../components/FloatingActions";
import CookieConsent from "../../components/CookieConsent";
import { getAllProducts, getProduct, getSettings } from "../../lib/cms";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: "Product not found" };
  return { title: product.name, description: product.landing.subheadline, openGraph: { title: product.name, description: product.landing.subheadline, images: [product.image] } };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const [product, all, settings] = await Promise.all([getProduct(slug), getAllProducts(), getSettings()]);
  if (!product) notFound();
  const index = all.findIndex((item) => item.id === product.id);
  return (
    <div className="site-shell">
      <LandingHeader />
      <LandingPage product={product} settings={settings} index={index} related={all.filter((item) => item.id !== product.id).slice(0, 3)} />
      <LandingFooter />
      <CartDrawer />
      <FloatingActions />
      <CookieConsent />
    </div>
  );
}
