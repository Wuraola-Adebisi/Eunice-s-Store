/** Where a sale came from. Website checkout orders are "website"; the rest are recorded by hand in admin. */
export const SALE_SOURCES = [
  { id: "whatsapp", label: "WhatsApp" },
  { id: "instagram", label: "Instagram DM" },
  { id: "tiktok", label: "TikTok DM" },
  { id: "in-person", label: "In person" },
  { id: "phone", label: "Phone call" },
  { id: "other", label: "Somewhere else" },
] as const;

export type SaleSource = (typeof SALE_SOURCES)[number]["id"];

export const sourceLabel = (id: string) => (id === "website" ? "Website" : SALE_SOURCES.find((s) => s.id === id)?.label ?? id);
