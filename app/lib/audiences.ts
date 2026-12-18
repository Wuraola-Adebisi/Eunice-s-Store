/**
 * Who a newsletter goes to. Shared by the admin page (to show how many people) and the server (to send).
 *   all, customers, not-customers, bought:<productId>, lapsed:<days>, restock:<productId>, new:<days>
 */
export type Audience = string;

/** What we know about one buyer, matched by email. */
export type BuyerSummary = { orders: number; lastOrderAt: string; products: string[] };

type Person = { email: string; source: string; tags: string[]; createdAt: string; status: string };

export function inAudience(person: Person, audience: Audience, buyers: Record<string, BuyerSummary>, now = Date.now()) {
  if (person.status !== "subscribed") return false;
  const buyer = buyers[person.email.toLowerCase()];
  const [kind, value = ""] = audience.split(":");
  const daysAgo = (iso: string) => (now - new Date(iso).getTime()) / 86_400_000;
  switch (kind) {
    case "all": return true;
    case "customers": return !!buyer;
    case "repeat": return !!buyer && buyer.orders > 1;
    case "not-customers": return !buyer;
    case "bought": return !!buyer && buyer.products.includes(value);
    case "lapsed": return !!buyer && daysAgo(buyer.lastOrderAt) >= Number(value || 60);
    case "restock": return person.tags.includes(`restock:${value}`);
    case "new": return daysAgo(person.createdAt) <= Number(value || 30);
    default: return false;
  }
}

/** Plain words for an audience, for the admin and the send history. */
export function audienceLabel(audience: Audience, productName: (id: string) => string = (id) => id) {
  const [kind, value = ""] = audience.split(":");
  switch (kind) {
    case "all": return "Everyone on the list";
    case "customers": return "Everyone who has bought";
    case "repeat": return "People who bought more than once";
    case "not-customers": return "People who have not bought yet";
    case "bought": return `People who bought ${productName(value)}`;
    case "lapsed": return `Buyers with no order in ${value} days`;
    case "restock": return `Waiting for ${productName(value)}`;
    case "new": return `Joined in the last ${value} days`;
    case "picked": return "People you ticked";
    default: return audience;
  }
}
