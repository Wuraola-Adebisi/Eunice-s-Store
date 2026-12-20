import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

initOpenNextCloudflareForDev();

// Scripts and styles are first-party only, apart from the Meta Pixel (loaded only when a pixel ID is saved and marketing cookies are allowed) and Google Analytics (only when a measurement ID is saved and analytics cookies are allowed). Next.js needs inline scripts and styles to hydrate pages.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://connect.facebook.net https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://res.cloudinary.com https://www.facebook.com https://*.google-analytics.com https://*.googletagmanager.com",
  "media-src 'self' https://res.cloudinary.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.facebook.com https://connect.facebook.net https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/about", destination: "/", permanent: true },
      // The cushion was replaced by the juicer. Old links land on the new product.
      { source: "/shop/velvet-cushion", destination: "/shop/cherry-shoulder-bag", permanent: false },
      { source: "/shop/cold-press-juicer", destination: "/shop/cherry-shoulder-bag", permanent: false },
      { source: "/shop/retro-runner-sneakers", destination: "/shop/dr-isla-wearable-breast-pump", permanent: false },
      { source: "/shop/roomba-robot-vacuum", destination: "/shop/dr-isla-wearable-breast-pump", permanent: false },
      { source: "/shop/mamijoy-milk-storage-bags", destination: "/shop/dr-isla-milk-storage-bags", permanent: true },
      { source: "/shop/lansinoh-wearable-breast-pump", destination: "/shop/dr-isla-wearable-breast-pump", permanent: false },
      { source: "/shop/glass-feeding-bottle", destination: "/shop", permanent: false },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          ...(process.env.NODE_ENV === "production" ? [{ key: "Content-Security-Policy", value: csp }] : []),
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ];
  },
  images: {
    // 90 is used for product photos so they stay sharp. 75 is the default for everything else.
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dnkfg07ov/image/upload/**",
      },
      // Still frames Cloudinary makes from product videos, used as thumbnails.
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dnkfg07ov/video/upload/**",
      },
    ],
  },
};

export default nextConfig;
