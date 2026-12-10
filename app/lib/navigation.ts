export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

type NavProduct = { id: string; name: string; category: string };

/** Main navigation, built from the live products so new items appear without code changes. */
export function buildNavigation(products: NavProduct[], pages: { slug: string; title: string; menu: string }[] = []): NavItem[] {
  const categories = Array.from(new Set(products.map((p) => p.category)));
  return [
    { label: "Shop", href: "/shop", children: [{ label: "Shop all", href: "/shop" }, ...products.map((p) => ({ label: p.name, href: `/shop/${p.id}` }))] },
    { label: "Collections", href: "/#collections", children: categories.map((c) => ({ label: c, href: `/shop?category=${encodeURIComponent(c)}` })) },
    { label: "New arrivals", href: "/shop?sort=newest" },
    { label: "Bestsellers", href: "/shop?sort=popular" },
    {
      label: "Help", href: "/faq",
       children: [
        { label: "FAQs", href: "/faq" }, { label: "Track your order", href: "/track-order" },
        ...pages.filter((page) => page.menu === "help").map((page) => ({ label: page.title, href: `/${page.slug}` })),
      ],
    },
  ];
}
