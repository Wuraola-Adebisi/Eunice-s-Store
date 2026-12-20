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
import { breadcrumbLd, productLd, seoDefaults } from "../../lib/seo";
import { getSiteUrl } from "../../lib/site";
import { boughtTogether } from "../../lib/orders";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const [product, settings] = await Promise.all([getStorefrontProduct(slug), getSettings()]);
  if (!product) return { title: "Product not found", robots: { index: false } };
  const auto = seoDefaults(product, settings);
  const description = product.landing.seo?.description?.trim() || auto.description;
  const pageTitle = product.landing.seo?.title?.trim() || auto.title;
  const images = [product.image, ...(product.galleryImages ?? [])].slice(0, 3).map((url) => ({ url, alt: product.imageAlt }));
  const title = `${product.name} | ${product.landing.headline}`;
  return {
    title: { absolute: pageTitle },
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
  // Extras offered in the buy box: only ones shoppers can buy now and that need no size or colour choice.
  const addOns = (product.addOns ?? []).map((id) => all.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => !!item && item.id !== product.id && !item.noPromo && item.availability === "inStock" && item.landing.options.length === 0)
    .slice(0, 3);
  const together = await boughtTogether(product.id, addOns.map((item) => item.id));
  // Related products: same category first, so a pump page shows other mum and baby items before anything else.
  const related = !settings.relatedProducts || settings.focusedPages ? [] : all
    .filter((item) => item.id !== product.id && !item.noPromo)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 3);
  return (
    <div className="site-shell" data-palette={product.palette} style={paletteVars(product.palette)}>
      <JsonLd data={[productLd(getSiteUrl(), product, settings), breadcrumbLd(getSiteUrl(), [["Home", "/"], ["Shop", "/shop"], [product.name, `/shop/${product.id}`]])]} />
      <LandingHeader />
      <LandingPage product={product} settings={settings} index={index} addOns={addOns} boughtTogether={together} related={related} />
      <LandingFooter />
      <CartDrawer />
      <FloatingActions />
      <CookieConsent />
      <PageView productId={product.id} />
    </div>
  );
}
