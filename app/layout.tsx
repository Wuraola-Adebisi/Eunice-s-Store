import type { Metadata, Viewport } from "next";
import { CartProvider } from "./components/CartProvider";
import { WishlistProvider } from "./components/WishlistProvider";
import { getStorefrontProducts, getSettings, toClientProduct } from "./lib/cms";
import RevealOnScroll from "./components/RevealOnScroll";
import { CurrencyProvider } from "./components/CurrencyProvider";
import MetaPixel from "./components/pixel/MetaPixel";
import { StoreDataProvider, type ClientProduct } from "./components/StoreData";
import JsonLd from "./components/JsonLd";
import { getPageLinks } from "./lib/pages";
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

const description = "Velvet cushions, New Balance style sneakers, lug sole mules and sculpted lamps. Pay online, choose park pickup or home delivery across Nigeria, and return within 7 days.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: "Eunice's Store",
  title: { default: "Eunice's Store | Cushions, sneakers, mules and lamps in Nigeria", template: "%s | Eunice's Store" },
  description,
  keywords: ["velvet cushion Nigeria", "New Balance style sneakers", "lug sole mules", "table lamp Lagos", "home decor Nigeria", "buy online Nigeria", "park pickup delivery"],
  authors: [{ name: "Eunice's Store" }],
  creator: "Eunice's Store",
  publisher: "Eunice's Store",
  category: "shopping",
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { title: "Eunice's Store | Things worth having at home", description, type: "website", siteName: "Eunice's Store", locale: "en_NG" },
  twitter: { card: "summary_large_image", title: "Eunice's Store | Things worth having at home", description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined },
  appleWebApp: { capable: true, title: "Eunice's Store", statusBarStyle: "default" },
};

// Content comes from the database, so pages are built per request.
export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [records, settings, pages] = await Promise.all([getStorefrontProducts(), getSettings(), getPageLinks()]);
  const products: ClientProduct[] = records.map(toClientProduct);
  return (
    <html lang="en-NG">
      <body>
        <JsonLd data={[organizationLd(siteUrl, settings), websiteLd(siteUrl)]} />
        <StoreDataProvider value={{ products, settings, pages }}>
          <CurrencyProvider><CartProvider><WishlistProvider>{children}</WishlistProvider></CartProvider></CurrencyProvider>
          <RevealOnScroll />
          <MetaPixel />
        </StoreDataProvider>
      </body>
    </html>
  );
}
