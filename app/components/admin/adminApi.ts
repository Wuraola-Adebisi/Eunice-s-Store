/** Sends a change to the admin API and returns its answer, or throws with the message to show. */
export async function adminCall(url: string, method: string, body: unknown) {
  const response = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "Something went wrong. Try again.");
  return result;
}

/** Turns a name into a web address: "Glow Table Lamp" becomes "glow-table-lamp". */
export const slugify = (text: string) => text.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60);

/** Opens another admin view after the page reloads with fresh data. */
export function reloadTo(view: string) {
  window.location.hash = view;
  window.location.reload();
}
