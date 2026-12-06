export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

type NavProduct = { id: string; name: string; category: string };

/** Main navigation, built from the live products so new items appear without code changes. */
export function buildNavigation(products: NavProduct[]): NavItem[] {
  const categories = Array.from(new Set(products.map((p) => p.category)));
  return [
    { label: "Shop", href: "/shop", children: [{ label: "Shop all", href: "/shop" }, ...products.map((p) => ({ label: p.name, href: `/shop/${p.id}` }))] },
    { label: "Collections", href: "/#collections", children: categories.map((c) => ({ label: c, href: `/shop?category=${encodeURIComponent(c)}` })) },
    { label: "New arrivals", href: "/shop?sort=newest" },
    { label: "Bestsellers", href: "/shop?sort=popular" },
    { label: "Offers", href: "/#offers" },
    {
      label: "Help", href: "/faq",
      children: [
        { label: "FAQs", href: "/faq" }, { label: "Delivery", href: "/shipping" }, { label: "Returns & refunds", href: "/returns" },
        { label: "Track your order", href: "/track-order" }, { label: "Contact us", href: "/contact" },
      ],
    },
  ];
}
