// Types and rules for pages. Safe to import from browser code.
export type PageMenu = "none" | "help" | "policy";

export type PageRecord = {
  slug: string;
  title: string;
  eyebrow: string;
  heading: string;
  intro: string;
  /** Plain text with light markup: ## headings, - lists, 1. lists, [links](/path), **bold**. See app/lib/markdown.tsx. */
  body: string;
  published: boolean;
  /** Where the page is linked from: the Help menu, the footer's Policies column, or nowhere. */
  menu: PageMenu;
  description: string;
  /** True for the pages that shipped with the store. Only affects the label in the admin. */
  builtIn?: boolean;
};

/** Addresses the app already uses. A page cannot take one of these. */
export const RESERVED_SLUGS = ["admin", "api", "cart", "checkout", "deliver", "faq", "media", "review", "saved", "shop", "track-order", "unsubscribe", "robots.txt", "sitemap.xml", "manifest.webmanifest", "favicon.ico"];

export const isPageSlug = (slug: string) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) && slug.length <= 60 && !RESERVED_SLUGS.includes(slug);

/** The small shape the header and footer need. */
export type PageLink = Pick<PageRecord, "slug" | "title" | "menu">;
