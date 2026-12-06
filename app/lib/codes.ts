/** Random 4-digit delivery code, drawn with the Web Crypto API. */
export function newDeliveryCode() {
  const bytes = new Uint32Array(1);
  crypto.getRandomValues(bytes);
  return String(bytes[0] % 10000).padStart(4, "0");
}

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

/** Order reference such as ES-7K4Q2M. Random on purpose so order numbers cannot be guessed in sequence. */
export function newOrderNumber() {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  return "ES-" + Array.from(bytes, (byte) => ALPHABET[byte % ALPHABET.length]).join("");
}

export function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export const MAX_CODE_ATTEMPTS = 5;
