import type { ProductRecord } from "./cms";
import type { StoreSettings } from "./settings";

export type Faq = { q: string; a: string; href?: { url: string; label: string } };

/** A short FAQ in the order buyers worry: paying first, then returns, delivery and changes. The product's own sizing question is dropped when a sizing guide is already on the page. */
export function pageFaqs(product: ProductRecord, settings: StoreSettings): Faq[] {
  const sizeGuide = /size/i.test(product.landing.stepsTitle);
  const own = product.landing.faqs.filter(([q]) => !(sizeGuide && /size/i.test(q))).slice(0, 1).map(([q, a]) => ({ q, a }));
  const registered = settings.cac.isPlaceholder ? "" : ` Eunice's Store is operated by ${settings.cac.businessName}, registered with the Corporate Affairs Commission (${settings.cac.rcNumber}).`;
  return [
    ...own,
    {
      q: "Why don't you offer payment on delivery?",
      a: `We understand that paying before you receive an order can feel risky, with so many fraudulent sellers around. Here is what protects you: you pay on a secure checkout page, we email your receipt and a 4-digit delivery code straight away, and the rider or park agent only hands the parcel over when you say that code.${registered} We ask for payment before dispatch to avoid the cost of unclaimed orders, which keeps our prices low.`,
    },
    { q: "What is your return policy?", a: `Unused items in their original packaging can be returned within ${settings.returnDays} days of delivery. Faulty or wrong items are covered too.`, href: { url: "/returns", label: "Read the full policy" } },
    { q: "How does delivery work?", a: `At checkout you enter the motor park or home address you want it sent to. Delivery takes ${settings.deliveryDaysMin} to ${settings.deliveryDaysMax} working days. You can follow your order on the track order page.` },
    { q: "Can I change or cancel my order?", a: "Message us as soon as you can after paying. If your order has not been dispatched, we can change the details or cancel it." },
  ];
}
