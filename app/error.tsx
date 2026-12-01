"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("Storefront route error:", error);
  }, [error]);

  return (
    <main className="error-page">
      <span className="eyebrow">Something went wrong</span>
      <h1>Let&apos;s try that again.</h1>
      <p>The page could not be loaded. Your cart may still be available when you return.</p>
      <button className="button-primary" type="button" onClick={() => reset()}>Try again</button>
    </main>
  );
}
