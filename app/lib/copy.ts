// Every fixed sentence the storefront shows that is not part of a product or a page. Safe to import from browser code.
// Anything left empty in the admin falls back to the text here.

export type CopyField = { key: string; group: string; label: string; value: string; long?: boolean; hint?: string };

export const COPY_FIELDS: CopyField[] = [
  { key: "home.heroLine1", group: "Homepage top", label: "Headline, first line", value: "You were meant" },
  { key: "home.heroLine2", group: "Homepage top", label: "Headline, second line", value: "to find this." },
  { key: "home.heroHighlight", group: "Homepage top", label: "Word to highlight in the first line", value: "meant", hint: "Leave empty for no highlight" },
  { key: "home.heroButton", group: "Homepage top", label: "Button", value: "Find yours" },
  { key: "home.band", group: "Homepage top", label: "Moving band under the headline", value: "Pay securely online\nPark pickup or home delivery\nDelivered in {minDays} to {maxDays} working days\nClear prices before you pay\nReal people to talk to", long: true, hint: "One phrase per line" },
  { key: "home.brandTitle", group: "Homepage story", label: "Heading", value: "A small shop that gets you." },
  { key: "home.brandText", group: "Homepage story", label: "Text", value: "{brand} picks a few things worth owning and looks after everyone who orders. You see the full price before you pay, and your parcel only changes hands when you give your code.", long: true },
  { key: "home.trust1Title", group: "Homepage three promises", label: "First, title", value: "Park or home delivery" },
  { key: "home.trust1Text", group: "Homepage three promises", label: "First, sentence", value: "Collect nearby or have it brought to you." },
  { key: "home.trust2Title", group: "Homepage three promises", label: "Second, title", value: "Secure checkout" },
  { key: "home.trust2Text", group: "Homepage three promises", label: "Second, sentence", value: "Pay securely online through Bachs." },
  { key: "home.trust3Title", group: "Homepage three promises", label: "Third, title", value: "Real people to talk to" },
  { key: "home.trust3Text", group: "Homepage three promises", label: "Third, sentence", value: "Message us before or after you order." },
  { key: "home.discoverTitle", group: "Homepage discovery shelf", label: "Heading", value: "Find your next favourite" },
  { key: "home.discoverLead", group: "Homepage discovery shelf", label: "Sentence", value: "Picked with you in mind. The more you look around, the better these get.", long: true },
  { key: "lp.relatedTitle", group: "Product page headings", label: "Related products heading (mum and baby pages say \"More for you and baby\")", value: "You may also like" },
  { key: "lp.discoverTitle", group: "Product page headings", label: "Keep exploring shelf at the bottom", value: "Keep exploring" },
  { key: "home.faqTitle", group: "Homepage questions", label: "Heading", value: "Questions, answered" },
  { key: "home.faqIntro", group: "Homepage questions", label: "Sentence", value: "Short answers about orders, delivery and returns." },
  { key: "home.faqLink", group: "Homepage questions", label: "Link to all questions", value: "Read all FAQs" },
  { key: "faq.eyebrow", group: "FAQ page", label: "Small line above the heading", value: "Help, without the runaround" },
  { key: "faq.heading", group: "FAQ page", label: "Heading", value: "Good to know." },
  { key: "faq.intro", group: "FAQ page", label: "Intro", value: "Useful answers about the collection and how shopping with us will work.", long: true },
  { key: "bar.free", group: "Top bar", label: "Message when delivery is free", value: "Free delivery on every order" },
  { key: "bar.paid", group: "Top bar", label: "Message when delivery is charged", value: "Pay online. Park pickup or home delivery across Nigeria" },
  { key: "bar.link", group: "Top bar", label: "Link text", value: "How it works" },
  { key: "foot.joinTitle", group: "Footer", label: "Mailing list heading", value: "Join the list" },
  { key: "foot.joinText", group: "Footer", label: "Mailing list sentence", value: "New pieces, thoughtful finds and little updates from the store.", long: true },
  { key: "foot.promiseTitle", group: "Product page footer promise", label: "Heading", value: "Paying first? You are covered." },
  { key: "foot.promiseLead", group: "Product page footer promise", label: "Sentence", value: "We do not take payment on delivery, so here is exactly how your money is protected, from checkout to your door.", long: true },
  { key: "foot.promises", group: "Product page footer promise", label: "Promises", long: true, hint: "One per line: title | sentence", value: "Paid on a secure page | You pay by card or bank transfer on our secure checkout. Your receipt and 4-digit delivery code reach your email straight away.\nYour code, your parcel | The rider or park agent only hands over your order when you give your code. Nobody collects money at your door.\nNot as pictured? Full refund | Damaged, faulty or wrong item: send us a photo within {days} days. We pay for the return, and you choose a replacement or a full refund, delivery included.\nLost on the way? That is on us | If your order never arrives, we refund every naira you paid.\nChanged your mind | Send it back unused, in its packaging, within {days} days and we refund the item.\nReal people, quick replies | Chat with a person on WhatsApp before or after you order. We usually reply within a few hours." },
  { key: "foot.promiseLink", group: "Product page footer promise", label: "Link to the policy", value: "Read the full returns and refunds policy" },
  { key: "foot.whatsapp", group: "Footer", label: "Message the WhatsApp button starts", value: "Hi {brand}, I have a question." },
  { key: "lp.featuresTitle", group: "Product page headings", label: "Benefit icons section", value: "What you get" },
  { key: "lp.detailsTitle", group: "Product page headings", label: "Close-up and specs section heading", value: "A closer look" },
  { key: "lp.offersTitle", group: "Product page headings", label: "Packs section heading", value: "Buy more, get more" },
  { key: "lp.offersLead", group: "Product page headings", label: "Packs section sentence", value: "Pick a pack and we set the quantity for you. The saving comes off at checkout.", long: true },
  { key: "lp.knowTitle", group: "Product page headings", label: "How to order section heading", value: "How to order" },
  { key: "lp.howToOrder", group: "Product page headings", label: "How to order steps", value: "Choose and add to cart | Pick your options on this page and add it to your cart.\nPay securely online | Choose park pickup or home delivery at checkout. We do not take payment at the door.\nGet your delivery code | We email your receipt and a 4-digit code. Keep it for delivery.\nSay the code on arrival | The rider or park agent hands your order over once it matches.", long: true, hint: "One step per line: title | sentence" },
  { key: "lp.faqTitle", group: "Product page headings", label: "Questions section heading", value: "Questions people ask before they order" },
  { key: "lp.faqLead", group: "Product page headings", label: "Questions section sentence", value: "Straight answers, so you know exactly what you are paying for.", long: true },
  { key: "lp.faqProduct", group: "Product page headings", label: "Questions: label over the product questions", value: "About the {product}" },
  { key: "lp.faqStore", group: "Product page headings", label: "Questions: label over the paying and delivery questions", value: "Paying, delivery and returns" },
  { key: "lp.trustTitle", group: "Product page headings", label: "Company section heading", value: "Who you're buying from" },
  { key: "lp.promiseTitle", group: "Return promise banner", label: "Heading", value: "Our {days}-day promise." },
  { key: "lp.promiseText", group: "Return promise banner", label: "Text", value: "Damaged, faulty or not what you ordered? We replace it or refund you. Changed your mind? Send it back unused within {days} days and we refund the item.", long: true },
  { key: "lp.promiseBadge", group: "Return promise banner", label: "Words under the number in the badge", value: "day promise" },
  { key: "lp.promiseLink", group: "Return promise banner", label: "Button", value: "How returns work" },
  { key: "lp.chatTitle", group: "Still deciding panel", label: "Heading", value: "Still deciding?" },
  { key: "lp.chatText", group: "Still deciding panel", label: "Sentence", value: "Prefer to chat? We usually reply within a few hours." },
  { key: "lp.chatButton", group: "Still deciding panel", label: "Button with WhatsApp", value: "Chat on WhatsApp" },
  { key: "lp.chatEmail", group: "Still deciding panel", label: "Button without WhatsApp", value: "Email us" },
  { key: "lp.chatMessage", group: "Still deciding panel", label: "Message the button starts", value: "Hi, I have a question about the {product}" },
  { key: "lp.ctaButton.details", group: "Product page buttons", label: "Button: up close", value: "Add to cart" },
  { key: "lp.ctaButton.reviews", group: "Product page buttons", label: "Button: reviews", value: "Get yours" },
  { key: "lp.ctaButton.features", group: "Product page buttons", label: "Button: what you get", value: "I want one" },
  { key: "lp.ctaButton.how", group: "Product page buttons", label: "Button: how it works", value: "Order now" },
  { key: "lp.ctaButton.different", group: "Product page buttons", label: "Button: what makes it different", value: "Make it mine" },
  { key: "lp.ctaButton.trust", group: "Product page buttons", label: "Button: why you can trust us", value: "Order with confidence" },
  { key: "lp.ctaButton.know", group: "Product page buttons", label: "Button: how to order", value: "Start my order" },
  { key: "lp.ctaButton.faq", group: "Product page buttons", label: "Button: questions", value: "Yes, I will take it" },
  { key: "lp.ctaNote.details", group: "Product page buttons", label: "Line under the button: up close", value: "Delivered to your door or to a park near you." },
  { key: "lp.ctaNote.features", group: "Product page buttons", label: "Line under the button: what you get", value: "Pay online. The rider only hands it over when you give your delivery code." },
  { key: "lp.ctaNote.how", group: "Product page buttons", label: "Line under the button: how it works", value: "Order today and it reaches you in {minDays} to {maxDays} days." },
  { key: "lp.ctaNote.different", group: "Product page buttons", label: "Line under the button: what makes it different", value: "Covered by our {days}-day promise." },
  { key: "lp.ctaNote.reviews", group: "Product page buttons", label: "Line under the button: reviews", value: "Order yours and see for yourself." },
  { key: "lp.ctaNote.trust", group: "Product page buttons", label: "Line under the button: why you can trust us", value: "Your parcel only changes hands when you give your code." },
  { key: "lp.ctaNote.know", group: "Product page buttons", label: "Line under the button: how to order", value: "It takes about two minutes." },
  { key: "lp.ctaNote.faq", group: "Product page buttons", label: "Line under the button: questions", value: "Another question? Chat with us just below." },
  { key: "seo.siteTitle", group: "Google and sharing", label: "Homepage title", value: "{brand} | Online store in Nigeria for things worth owning" },
  { key: "seo.siteDescription", group: "Google and sharing", label: "Homepage description", value: "Shop bags, shoes, home finds and gadgets online in Nigeria. Based in Ibadan, delivering to your door or a park near you anywhere in Nigeria. Pay securely online and return within {days} days.", long: true },
  { key: "seo.shareTitle", group: "Google and sharing", label: "Title when a link is shared", value: "{brand} | You were meant to find this" },
];

/** A question and answer. `link` and `linkLabel` add an optional button under the answer. */
export type QA = { q: string; a: string; link?: string; linkLabel?: string };

/** Questions on the FAQ page and the homepage. */
export const DEFAULT_FAQS: QA[] = [
  { q: "How do I place an order?", a: "Choose the pieces you love, add them to your bag and follow the checkout steps. Your order details and total will be shown before payment." },
  { q: "Where do you deliver?", a: "We deliver across Nigeria, to park pickup points and to home addresses. Choose which you want at checkout. If you are unsure about your area, message us before you order." },
  { q: "How long does delivery take?", a: "We aim to deliver within {minDays} to {maxDays} days, depending on your location. Orders to nearby locations usually arrive sooner." },
  { q: "How much is delivery?", a: "Delivery charges depend on your location and the size of your order. The applicable fee is confirmed before payment." },
  { q: "Which payment methods can I use?", a: "Available payment methods are shown during checkout. Payments are processed securely through the selected payment provider. Every order is paid online before it is sent out. We do not take payment on delivery." },
  { q: "Can I return or exchange an item?", a: "If an item is faulty, incorrect or not as described, contact us so we can put it right. For change-of-mind requests, see our Returns & Refunds policy.", link: "/returns", linkLabel: "Read the returns policy" },
  { q: "How can I track my order?", a: "Use the order reference in your dispatch confirmation or contact our support team with your order number for an update." },
];

/**
 * Questions on every product page, after the product's own first question. `{registered}` becomes the registered business line once the CAC details are filled in.
 * In any answer, a line starting with "- " shows as a bullet point, and a new line starts a new paragraph.
 */
export const DEFAULT_PRODUCT_FAQS: QA[] = [
  { q: "How do I know this store is real?", a: "Fair question. There are many fake stores online, so here is what you can check:\n- Chat with us on WhatsApp before you pay. A real person replies.\n- Reviews marked Verified buyer come from real orders on our records.\n- Your parcel is only handed over when you give your delivery code, so nobody else can collect it.{registered}" },
  { q: "Why must I pay before delivery?", a: "Paying first can feel risky, so here is how you are covered:\n- You pay on a secure checkout page.\n- Your receipt and a 4-digit delivery code reach your email straight away.\n- The rider or park agent only hands over your parcel when you give them the code.\nPaying upfront also cuts the cost of unclaimed orders, which keeps our prices low." },
  { q: "What if what I get is not what I saw?", a: "Then you do not keep it. Send us a photo on WhatsApp within {days} days of delivery and we will replace it or refund you. Wrong item, wrong colour or a fault, it is on us." },
  { q: "What if it gets damaged or lost on the way?", a: "You do not carry that risk. If your parcel arrives damaged or does not arrive at all, we replace it or refund you in full." },
  { q: "Can I return it if I change my mind?", a: "Yes. Send it back unused, in its packaging, within {days} days of delivery and we refund the item.", link: "/returns", linkLabel: "See how returns work" },
  { q: "How long does delivery take?", a: "Usually {minDays} to {maxDays} days, depending on where you are. You choose home delivery or pickup at a park near you. You see the full price, delivery included, before you pay, and you can follow your order on the track order page." },
  { q: "What if I am not around when it arrives?", a: "Someone you trust can collect it for you. Just give them your 4-digit delivery code. Without the code, the rider will not hand it over." },
  { q: "How can I pay?", a: "By card or bank transfer on our secure checkout page. We never ask you to send money to a personal account." },
  { q: "Do I need to create an account?", a: "No. You only need your name, phone number, email and delivery address. Your receipt and delivery code come to your email." },
  { q: "Can I change or cancel my order?", a: "Yes, if it has not been sent out yet. Message us on WhatsApp as soon as you can after paying and we will change the details or cancel it." },
];

/** The store-wide product page questions from before the December 2026 rewrite. A saved list made only of these is replaced by the new defaults. */
export const OLD_PRODUCT_FAQ_QUESTIONS = new Set(["Why don't you offer payment on delivery?", "What is your return policy?", "How does delivery work?", "Can I change or cancel my order?"]);

export type SiteText = { text?: Record<string, string>; faqs?: QA[]; productFaqs?: QA[] };

const copyDefaults: Record<string, string> = Object.fromEntries(COPY_FIELDS.map((field) => [field.key, field.value]));

/** The saved text laid over the defaults. Blank entries keep the default. */
export function mergeCopy(saved?: Record<string, string>) {
  const merged = { ...copyDefaults };
  for (const key of Object.keys(copyDefaults)) {
    const value = saved?.[key];
    if (typeof value === "string" && value.trim()) merged[key] = value.slice(0, 1200);
  }
  return merged;
}

export function mergeQa(saved: unknown, fallback: QA[]): QA[] {
  if (!Array.isArray(saved)) return fallback;
  const clean = (value: unknown, max: number) => (typeof value === "string" ? value.slice(0, max) : "");
  return saved.flatMap((item) => {
    const q = clean(item?.q, 300).trim(); const a = clean(item?.a, 3000).trim();
    if (!q || !a) return [];
    const link = clean(item?.link, 200).trim();
    return [{ q, a, ...(link && /^(\/|https?:\/\/)/.test(link) ? { link, linkLabel: clean(item?.linkLabel, 60).trim() || "Read more" } : {}) }];
  });
}

/** Swaps {name} markers for values. Unknown markers stay as written. */
export function fmt(text: string, vars: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => (key in vars ? String(vars[key]) : match));
}

/** Earlier wording of a default answer. A saved copy still holding it word for word is shown with the current wording instead. */
export const RETIRED_ANSWERS: Record<string, string> = {
  "We understand that paying before you receive an order can feel risky, with so many fraudulent sellers around. Here is what protects you: you pay on a secure checkout page, we email your receipt and a 4-digit delivery code straight away, and the rider or park agent only hands the parcel over when you say that code.{registered} We ask for payment before dispatch to avoid the cost of unclaimed orders, which keeps our prices low.": DEFAULT_PRODUCT_FAQS[1].a,
};
