import { secret } from "./db";

type Jwk = JsonWebKey & { kid?: string };
let cachedKeys: { at: number; keys: Jwk[] } | null = null;

function b64urlToBytes(value: string) {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(value.length / 4) * 4, "=");
  return Uint8Array.from(atob(padded), (char) => char.charCodeAt(0));
}

async function getKeys(teamDomain: string) {
  if (cachedKeys && Date.now() - cachedKeys.at < 10 * 60_000) return cachedKeys.keys;
  const response = await fetch(`https://${teamDomain}/cdn-cgi/access/certs`);
  if (!response.ok) throw new Error("Could not load Cloudflare Access keys");
  const body = (await response.json()) as { keys: Jwk[] };
  cachedKeys = { at: Date.now(), keys: body.keys };
  return body.keys;
}

/**
 * Admin pages sit behind Cloudflare Access. Access adds a signed token to every request.
 * This checks the signature, the audience and the expiry, and the allowed email list.
 * For local work only, set ADMIN_DEV_BYPASS=true in .dev.vars. Never set it in production.
 */
export async function isAdminRequest(headers: Headers): Promise<boolean> {
  if (secret("ADMIN_DEV_BYPASS") === "true" && process.env.NODE_ENV !== "production") return true;
  const token = headers.get("cf-access-jwt-assertion");
  const teamDomain = secret("CF_ACCESS_TEAM_DOMAIN");
  const audience = secret("CF_ACCESS_AUD");
  if (!token || !teamDomain || !audience) return false;
  try {
    const [headerPart, payloadPart, signaturePart] = token.split(".");
    const header = JSON.parse(new TextDecoder().decode(b64urlToBytes(headerPart))) as { kid?: string; alg?: string };
    const payload = JSON.parse(new TextDecoder().decode(b64urlToBytes(payloadPart))) as { aud?: string[] | string; exp?: number; email?: string };
    if (header.alg !== "RS256") return false;
    const keys = await getKeys(teamDomain);
    const jwk = keys.find((key) => key.kid === header.kid);
    if (!jwk) return false;
    const cryptoKey = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const valid = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", cryptoKey, b64urlToBytes(signaturePart), new TextEncoder().encode(`${headerPart}.${payloadPart}`));
    if (!valid) return false;
    const audiences = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
    if (!audiences.includes(audience)) return false;
    if (!payload.exp || payload.exp * 1000 < Date.now()) return false;
    const allowed = secret("ADMIN_EMAILS").split(",").map((email) => email.trim().toLowerCase()).filter(Boolean);
    return allowed.length === 0 ? true : allowed.includes((payload.email ?? "").toLowerCase());
  } catch {
    return false;
  }
}
