import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { paletteVars } from "../../lib/palettes";
import LandingPage from "../../components/landing/LandingPage";
import LandingHeader from "../../components/landing/LandingHeader";
import LandingFooter from "../../components/landing/LandingFooter";
import CartDrawer from "../../components/CartDrawer";
import FloatingActions from "../../components/FloatingActions";
import CookieConsent from "../../components/CookieConsent";
import JsonLd from "../../components/JsonLd";
import PageView from "../../components/PageView";
import { getStorefrontProducts, getStorefrontProduct, getSettings } from "../../lib/cms";
import { formatPrice } from "../../lib/products";
import { breadcrumbLd, productLd } from "../../lib/seo";
import { getSiteUrl } from "../../lib/site";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const [product, settings] = await Promise.all([getStorefrontProduct(slug), getSettings()]);
  if (!product) return { title: "Product not found", robots: { index: false } };
  const description = `${product.landing.subheadline} From ${formatPrice(product.priceKobo)}. Park pickup or home delivery across Nigeria.`.slice(0, 300);
  const images = [product.image, ...(product.galleryImages ?? [])].slice(0, 3).map((url) => ({ url, alt: product.imageAlt }));
  const title = `${product.name} | ${product.landing.headline}`;
  return {
    title: { absolute: `${product.name} | ${settings.brand.name}` },
    description,
    alternates: { canonical: `/shop/${product.id}` },
    openGraph: { title, description, type: "website", url: `/shop/${product.id}`, siteName: settings.brand.name, locale: "en_NG", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const [product, all, settings] = await Promise.all([getStorefrontProduct(slug), getStorefrontProducts(), getSettings()]);
  if (!product) notFound();
  const index = all.findIndex((item) => item.id === product.id);
  return (
    <div className="site-shell" data-palette={product.palette} style={paletteVars(product.palette)}>
      <JsonLd data={[productLd(getSiteUrl(), product, settings), breadcrumbLd(getSiteUrl(), [["Home", "/"], ["Shop", "/shop"], [product.name, `/shop/${product.id}`]])]} />
      <LandingHeader />
      <LandingPage product={product} settings={settings} index={index} related={!settings.relatedProducts || settings.focusedPages ? [] : all.filter((item) => item.id !== product.id).slice(0, 3)} />
      <LandingFooter />
      <CartDrawer />
      <FloatingActions />
      <CookieConsent />
      <PageView productId={product.id} />
    </div>
  );
}
