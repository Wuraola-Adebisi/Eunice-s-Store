"use client";

import { useStoreData } from "./StoreData";

/** The store's logo: a heavy name followed by a small tag on a tilted lime highlight. The words come from Admin > Settings. */
export default function Wordmark({ size = "md" }: { size?: "md" | "xl" }) {
  const { settings } = useStoreData();
  const brand = settings.brand ?? { short: "", tag: "" };
  return (
    <span className={`wm wm-${size}`} aria-hidden="true">
      <span className="wm-name">{brand.short}</span>
      {brand.tag && <span className="wm-tag">{brand.tag}</span>}
    </span>
  );
}
