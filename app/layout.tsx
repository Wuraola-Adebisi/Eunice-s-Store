import type { Metadata } from "next";
import { CartProvider } from "./components/CartProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Eunice's Store | Considered essentials",
    template: "%s | Eunice's Store"
  },
  description: "Thoughtfully selected pieces for everyday living. Discover the first edit from Eunice's Store.",
  openGraph: {
    title: "Eunice's Store",
    description: "Considered essentials. Thoughtfully chosen.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><CartProvider>{children}</CartProvider></body>
    </html>
  );
}
