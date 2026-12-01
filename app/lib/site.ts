export function getSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    const normalised = configured.endsWith("/") ? configured : configured + "/";
    return new URL(normalised);
  }

  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (vercelHost) {
    return new URL("https://" + vercelHost.replace(/^https?:\/\//, "") + "/");
  }

  return new URL("http://localhost:3000/");
}
