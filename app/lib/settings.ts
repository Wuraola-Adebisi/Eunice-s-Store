import { defaultCurrencies, type CurrencyOption } from "./currency";

export type StoreSettings = {
  /** Home delivery fee in kobo. Waived when the order qualifies for free delivery. */
  homeDeliveryFeeKobo: number;
  /** Park pickup fee in kobo. Waived when the order qualifies for free delivery. */
  parkPickupFeeKobo: number;
  deliveryDaysMin: number;
  deliveryDaysMax: number;
  whatsappNumber: string;
  /** Meta Pixel ID from Events Manager. Leave empty until the ad account is ready. */
  metaPixelId: string;
  /** Google Analytics 4 measurement ID, for example G-AB12CD34EF. Empty means Google Analytics is off. */
  gaMeasurementId?: string;
  /** The code from Google Search Console's "HTML tag" check, to prove you own the site. */
  googleVerification?: string;
  /** Show placeholder reviews on products that have none yet. Turn off before launch. */
  sampleReviews: boolean;
  reviewRequests: { enabled: boolean; afterDays: number; /** Thank-you code shown after any review, whatever the rating. Optional. */ thanksCode: string };
  /** The store name. `name` is used in text and titles, `short` and `tag` make the logo: a heavy word followed by a small lime tag. */
  brand: { name: string; short: string; tag: string };
  supportEmail: string;
  returnDays: number;
  /** Ad pages keep visitors on one product: no shop menu, no "You may also like", no links to the homepage. */
  focusedPages: boolean;
  /** Show "You may also like" at the bottom of product pages. Off while products are in different niches. */
  relatedProducts: boolean;
  /** One switch for free delivery on every order and every product page. */
  freeDelivery: boolean;
  /** Lets riders confirm a delivery on the website with the order number and code. Off by default: the rider just checks the code with the buyer. */
  riderCodeEntryEnabled: boolean;
  abandonedCarts: { enabled: boolean; firstAfterHours: number; secondAfterHours: number; recoveryCode: string };
  /** Currencies shoppers can switch to. Prices are always charged in naira. */
  currencies: CurrencyOption[];
  cac: { businessName: string; rcNumber: string; image: string; isPlaceholder: boolean };
  /** Email list and automatic emails. Times are Lagos time. */
  emails: EmailSettings;
};

export type EmailSettings = {
  /** Hour of the day (0 to 23, Lagos time) when automatic emails such as new product news and "we miss you" go out. */
  sendHour: number;
  /** Automatic marketing emails skip anyone who got an email from you in the last this many days. */
  minDaysBetween: number;
  popup: { enabled: boolean; delaySeconds: number; title: string; text: string };
  /** Sent right after someone joins from the pop-up or the footer. The code is optional. */
  welcome: { enabled: boolean; code: string };
  /** Emails the waiting list as soon as a sold-out product is back. */
  restock: { enabled: boolean };
  /** Announces a newly published product to the whole list at the next send hour. */
  newProducts: { enabled: boolean };
  /** "We miss you" for buyers who have not ordered in a while. The code is optional. */
  winBack: { enabled: boolean; afterDays: number; code: string };
};

export const defaultEmailSettings: EmailSettings = {
  sendHour: 10,
  minDaysBetween: 3,
  popup: { enabled: true, delaySeconds: 20, title: "Get first dibs", text: "New arrivals, restocks and offers, straight to your inbox. No spam." },
  welcome: { enabled: true, code: "" },
  restock: { enabled: true },
  newProducts: { enabled: true },
  winBack: { enabled: true, afterDays: 60, code: "" },
};

export const defaultSettings: StoreSettings = {
  homeDeliveryFeeKobo: 450000,
  parkPickupFeeKobo: 250000,
  deliveryDaysMin: 2,
  deliveryDaysMax: 7,
  // Placeholder until the real number is added in Admin > Settings.
  // International format with no plus sign or spaces. Can be changed in Admin > Settings.
  whatsappNumber: "2349034106259",
  metaPixelId: "",
  gaMeasurementId: "",
  sampleReviews: true,
  reviewRequests: { enabled: true, afterDays: 3, thanksCode: "" },
  // Temporary: order alerts go to this address while testing. Use the store address before launch (Admin > Settings).
  supportEmail: "the.wuraola.adebisi@gmail.com",
  returnDays: 7,
  freeDelivery: true,
  riderCodeEntryEnabled: false,
  focusedPages: false,
  relatedProducts: false,
  abandonedCarts: { enabled: true, firstAfterHours: 1, secondAfterHours: 24, recoveryCode: "" },
  currencies: defaultCurrencies,
  brand: { name: "The Stall", short: "The Stall", tag: "" },
  emails: defaultEmailSettings,
  cac: { businessName: "Your registered business name", rcNumber: "RC 0000000", image: "/cac-placeholder.svg", isPlaceholder: true },
};
