import type { Metadata, Viewport } from "next";
import { CartProvider } from "./components/CartProvider";
import EmailPopup from "./components/EmailPopup";
import { WishlistProvider } from "./components/WishlistProvider";
import { getStorefrontProducts, getSettings, toClientProduct } from "./lib/cms";
import RevealOnScroll from "./components/RevealOnScroll";
import { CurrencyProvider } from "./components/CurrencyProvider";
import MetaPixel from "./components/pixel/MetaPixel";
import GoogleAnalytics from "./components/pixel/GoogleAnalytics";
import RefCapture from "./components/RefCapture";
import { StoreDataProvider, type ClientProduct } from "./components/StoreData";
import JsonLd from "./components/JsonLd";
import { getPageLinks } from "./lib/pages";
import { getSiteContent, getText } from "./lib/site-copy";
import { getSiteUrl } from "./lib/site";
import { organizationLd, websiteLd } from "./lib/seo";
import "@fontsource-variable/inter";
import "./globals.css";
import "./landing.css";

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export async function generateMetadata(): Promise<Metadata> {
  const [settings, text] = await Promise.all([getSettings(), getText()]);
  const name = settings.brand.name;
  const description = text("seo.siteDescription");
  const share = text("seo.shareTitle");
  return {
    metadataBase: siteUrl,
    applicationName: name,
    title: { default: text("seo.siteTitle"), template: `%s | ${name}` },
    description,
    keywords: ["shoulder bag Nigeria", "red handbag Lagos", "Roomba robot vacuum Nigeria", "lug sole mules", "table lamp Lagos", "home decor Nigeria", "buy online Nigeria", "park pickup delivery"],
    authors: [{ name }],
    creator: name,
    publisher: name,
    category: "shopping",
    formatDetection: { telephone: false, email: false, address: false },
    openGraph: { title: share, description, type: "website", siteName: name, locale: "en_NG" },
    twitter: { card: "summary_large_image", title: share, description },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    verification: { google: settings.googleVerification?.trim() || process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined },
    appleWebApp: { capable: true, title: name, statusBarStyle: "default" },
  };
}

// Content comes from the database, so pages are built per request.
export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [records, settings, pages, { copy }] = await Promise.all([getStorefrontProducts(), getSettings(), getPageLinks(), getSiteContent()]);
  const products: ClientProduct[] = records.map(toClientProduct);
  return (
    <html lang="en-NG">
      <body>
        <JsonLd data={[organizationLd(siteUrl, settings), websiteLd(siteUrl, settings)]} />
        <StoreDataProvider value={{ products, settings, pages, copy }}>
          <CurrencyProvider><CartProvider><WishlistProvider>{children}</WishlistProvider></CartProvider></CurrencyProvider>
          <RevealOnScroll />
          <MetaPixel />
          <GoogleAnalytics />
          <RefCapture />
          <EmailPopup />
        </StoreDataProvider>
      </body>
    </html>
  );
}
