/** Sends the order to the server and returns the payment page address. Throws a message fit to show the buyer. */
export async function startPayment(payload: unknown): Promise<string> {
  const response = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.authorizationUrl) throw new Error(result.error || "Checkout could not be started. Please try again.");
  return result.authorizationUrl as string;
}
