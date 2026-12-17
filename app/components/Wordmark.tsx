"use client";

import { useStoreData } from "./StoreData";

/** The store's logo: the store name set in plain bold type. The name comes from Admin > Settings. */
export default function Wordmark({ size = "md" }: { size?: "md" | "xl" }) {
  const { settings } = useStoreData();
  const name = settings.brand?.name ?? "";
  return (
    <span className={`wm wm-text wm-${size}`} aria-hidden="true">
      {name}
    </span>
  );
}
