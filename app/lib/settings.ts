import { defaultCurrencies, type CurrencyOption } from "./currency";
export type Park = { id: string; name: string; city: string; feeKobo: number };

export type StoreSettings = {
  /** Home delivery fee in kobo. Waived when the order qualifies for free delivery. */
  homeDeliveryFeeKobo: number;
  parks: Park[];
  deliveryDaysMin: number;
  deliveryDaysMax: number;
  whatsappNumber: string;
  supportEmail: string;
  returnDays: number;
  /** One switch for free delivery on every order and every product page. */
  freeDelivery: boolean;
  /** Lets riders confirm a delivery on the website with the order number and code. Off by default: the rider just checks the code with the buyer. */
  riderCodeEntryEnabled: boolean;
  abandonedCarts: { enabled: boolean; firstAfterHours: number; secondAfterHours: number; recoveryCode: string };
  /** Currencies shoppers can switch to. Prices are always charged in naira. */
  currencies: CurrencyOption[];
  cac: { businessName: string; rcNumber: string; image: string; isPlaceholder: boolean };
};

export const defaultSettings: StoreSettings = {
  homeDeliveryFeeKobo: 450000,
  parks: [
    { id: "ibadan-iwo-road", name: "Iwo Road Motor Park", city: "Ibadan", feeKobo: 250000 },
    { id: "lagos-ojota", name: "Ojota Motor Park", city: "Lagos", feeKobo: 250000 },
    { id: "abuja-jabi", name: "Jabi Motor Park", city: "Abuja", feeKobo: 250000 },
  ],
  deliveryDaysMin: 2,
  deliveryDaysMax: 5,
  // Placeholder until the real number is added in Admin > Settings.
  whatsappNumber: "2348012345678",
  supportEmail: "hello@eunicestore.com",
  returnDays: 7,
  freeDelivery: true,
  riderCodeEntryEnabled: false,
  abandonedCarts: { enabled: true, firstAfterHours: 1, secondAfterHours: 24, recoveryCode: "" },
  currencies: defaultCurrencies,
  cac: { businessName: "Your registered business name", rcNumber: "RC 0000000", image: "/cac-placeholder.svg", isPlaceholder: true },
};
