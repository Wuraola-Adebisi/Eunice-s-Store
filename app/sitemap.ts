import type { MetadataRoute } from "next";
import { getStoreProducts } from "./lib/store-content";
import { getSiteUrl } from "./lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const products = await getStoreProducts();
  const staticRoutes = ["", "/shop", "/about", "/contact", "/faq", "/shipping", "/returns", "/privacy", "/terms"];

  return [
    ...staticRoutes.map((route) => ({
      url: new URL(route, base).toString(),
      lastModified: new Date(),
      changeFrequency: route === "" ? "weekly" as const : "monthly" as const,
      priority: route === "" ? 1 : 0.6,
    })),
    ...products.map((product) => ({
      url: new URL("/shop/" + product.id, base).toString(),
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
