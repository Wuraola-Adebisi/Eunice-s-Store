import type { Metadata, Viewport } from "next";
import { CartProvider } from "./components/CartProvider";
import { WishlistProvider } from "./components/WishlistProvider";
import { products } from "./lib/products";
import { getSiteUrl } from "./lib/site";
import "./globals.css";
import "./reviews.css";

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1749b8",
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
    images: [{ url: products[0].image, width: 1200, height: 1500, alt: products[0].imageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eunice's Store",
    description: "Considered essentials. Thoughtfully chosen.",
    images: [products[0].image],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG">
      <body><CartProvider><WishlistProvider>{children}</WishlistProvider></CartProvider></body>
    </html>
  );
}
