"use client";

import { Share2 } from "lucide-react";
import { useState } from "react";

export default function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // The person closed the share sheet, or the browser blocked copying.
    }
  }

  return (
    <button type="button" className="wishlist-button has-label" onClick={handleShare} aria-live="polite">
      <Share2 size={19} strokeWidth={1.9} aria-hidden="true" />
      <span>{copied ? "Link copied" : "Share"}</span>
    </button>
  );
}
