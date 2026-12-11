/** Ways to pay shown in the footers, in order. Remove an id here if the payment provider does not support it. */
export const paymentMethods = ["visa", "mastercard", "amex", "verve", "transfer"] as const;
export type PaymentMethodId = (typeof paymentMethods)[number];
export const paymentLabels: Record<PaymentMethodId, string> = { visa: "Visa", mastercard: "Mastercard", amex: "American Express", verve: "Verve", transfer: "Bank transfer" };
