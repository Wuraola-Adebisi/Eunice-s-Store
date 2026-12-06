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
  whatsappNumber: "",
  supportEmail: "hello@eunicestore.com",
  returnDays: 7,
  cac: { businessName: "Your registered business name", rcNumber: "RC 0000000", image: "/cac-placeholder.svg", isPlaceholder: true },
};
