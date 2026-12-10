import { cache } from "react";
import { readKey } from "./content-store";
import { defaultPages } from "./page-defaults";
import { isPageSlug, type PageLink, type PageMenu, type PageRecord } from "./page-types";

export * from "./page-types";

function sane(page: Partial<PageRecord>): PageRecord | null {
  if (!page.slug || !isPageSlug(page.slug)) return null;
  const menu: PageMenu = page.menu === "help" || page.menu === "policy" ? page.menu : "none";
  const text = (value: unknown, max: number) => (typeof value === "string" ? value.slice(0, max) : "");
  return {
    slug: page.slug, title: text(page.title, 120), eyebrow: text(page.eyebrow, 80), heading: text(page.heading, 160), intro: text(page.intro, 400),
    body: text(page.body, 40000), published: page.published !== false, menu, description: text(page.description, 300), builtIn: !!page.builtIn,
  };
}

/** Every page, published or not. Once pages are saved from the admin, that list is the whole truth, so deleted pages stay deleted. */
export const getAdminPages = cache(async (): Promise<PageRecord[]> => {
  const saved = await readKey<{ pages?: Partial<PageRecord>[] }>("pages");
  const source = Array.isArray(saved?.pages) ? saved.pages : defaultPages;
  const seen = new Set<string>();
  return source.flatMap((page) => { const clean = sane(page); if (!clean || seen.has(clean.slug)) return []; seen.add(clean.slug); return [clean]; });
});

export const getPages = cache(async () => (await getAdminPages()).filter((page) => page.published));

export async function getPage(slug: string) {
  return (await getPages()).find((page) => page.slug === slug);
}

export async function getPageLinks(): Promise<PageLink[]> {
  return (await getPages()).map(({ slug, title, menu }) => ({ slug, title, menu }));
}
