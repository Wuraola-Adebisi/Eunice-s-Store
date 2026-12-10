import type { MetadataRoute } from "next";
import { getAllProducts } from "./lib/cms";
import { getPages } from "./lib/pages";
import { getSiteUrl } from "./lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const [products, pages] = await Promise.all([getAllProducts(), getPages()]);
  const now = new Date();
  const staticRoutes: [string, number, "weekly" | "monthly"][] = [["", 1, "weekly"], ["/shop", 0.9, "weekly"], ["/faq", 0.6, "monthly"]];
  return [
    ...staticRoutes.map(([route, priority, changeFrequency]) => ({ url: new URL(route.replace(/^\//, ""), base).toString(), lastModified: now, changeFrequency, priority })),
    ...pages.map((page) => ({ url: new URL(page.slug, base).toString(), lastModified: now, changeFrequency: "monthly" as const, priority: 0.4 })),
    ...products.map((p) => ({ url: new URL(`shop/${p.id}`, base).toString(), lastModified: now, changeFrequency: "weekly" as const, priority: 0.9, images: [new URL(p.image.replace(/^\//, ""), base).toString()] })),
  ];
}
