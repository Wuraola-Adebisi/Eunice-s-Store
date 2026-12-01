import type { MetadataRoute } from "next";
import { products } from "./lib/products";
import { getSiteUrl } from "./lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const catalogue = products.slice(0, 2);
  const staticRoutes = ["", "/shop", "/about", "/contact", "/faq", "/shipping", "/returns", "/privacy", "/terms"];
  return [
    ...staticRoutes.map((route) => ({
      url: new URL(route, base).toString(),
      lastModified: new Date(),
      changeFrequency: route === "" ? "weekly" as const : "monthly" as const,
      priority: route === "" ? 1 : 0.6,
    })),
    ...catalogue.map((product) => ({
      url: new URL("/shop/" + product.id, base).toString(),
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
