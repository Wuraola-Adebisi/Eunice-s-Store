import type { Metadata, Viewport } from "next";
import { CartProvider } from "./components/CartProvider";
import { WishlistProvider } from "./components/WishlistProvider";
import { getAllProducts, getSettings, toClientProduct } from "./lib/cms";
import RevealOnScroll from "./components/RevealOnScroll";
import { StoreDataProvider, type ClientProduct } from "./components/StoreData";
import { getSiteUrl } from "./lib/site";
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

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "Eunice's Store | Considered essentials",
    template: "%s | Eunice's Store",
  },
  description: "Thoughtfully selected home and lifestyle pieces. Discover the first edit from Eunice's Store.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Eunice's Store",
    description: "Considered essentials. Thoughtfully chosen.",
    type: "website",
    siteName: "Eunice's Store",
    locale: "en_NG",
    images: [{ url: "/products/cushion/2.jpg", width: 736, height: 1104, alt: "Velvet cushions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eunice's Store",
    description: "Considered essentials. Thoughtfully chosen.",
    images: ["/products/cushion/2.jpg"],
  },
  robots: { index: true, follow: true },
};

// Content comes from the database, so pages are built per request.
export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [records, settings] = await Promise.all([getAllProducts(), getSettings()]);
  const products: ClientProduct[] = records.map(toClientProduct);
  return (
    <html lang="en-NG">
      <body>
        <StoreDataProvider value={{ products, settings }}>
          <CartProvider><WishlistProvider>{children}</WishlistProvider></CartProvider>
          <RevealOnScroll />
        </StoreDataProvider>
      </body>
    </html>
  );
}
