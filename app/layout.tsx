import type { Metadata } from "next";
import { CartProvider } from "./components/CartProvider";
import { products } from "./lib/products";
import { getSiteUrl } from "./lib/site";
import "./globals.css";
import "./storefront.css";
import "./reviews.css";

const siteUrl = getSiteUrl();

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
      <body><CartProvider>{children}</CartProvider></body>
    </html>
  );
}
