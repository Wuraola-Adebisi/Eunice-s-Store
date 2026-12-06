import type { MetadataRoute } from "next";
import { getAllProducts } from "./lib/cms";
import { getSiteUrl } from "./lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const products = await getAllProducts();
  const now = new Date();
  const staticRoutes: [string, number, "weekly" | "monthly"][] = [["", 1, "weekly"], ["/shop", 0.9, "weekly"], ["/faq", 0.6, "monthly"], ["/shipping", 0.5, "monthly"], ["/returns", 0.5, "monthly"], ["/payments", 0.4, "monthly"], ["/contact", 0.5, "monthly"], ["/privacy", 0.3, "monthly"], ["/terms", 0.3, "monthly"]];
  return [
    ...staticRoutes.map(([route, priority, changeFrequency]) => ({ url: new URL(route.replace(/^\//, ""), base).toString(), lastModified: now, changeFrequency, priority })),
    ...products.map((p) => ({ url: new URL(`shop/${p.id}`, base).toString(), lastModified: now, changeFrequency: "weekly" as const, priority: 0.9, images: [new URL(p.image.replace(/^\//, ""), base).toString()] })),
  ];
}
