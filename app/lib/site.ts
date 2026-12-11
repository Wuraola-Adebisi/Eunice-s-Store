export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    const normalised = configured.endsWith("/") ? configured : configured + "/";
    return new URL(normalised);
  }

  return new URL("http://localhost:3000/");
}
