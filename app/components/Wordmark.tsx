"use client";

import { useStoreData } from "./StoreData";
import { splitBrandName } from "../lib/brand-name";

/** The store's logo: the store name in bold type, with a leading "The" small and raised. The name comes from Admin > Settings. */
export default function Wordmark({ size = "md" }: { size?: "md" | "xl" }) {
  const { settings } = useStoreData();
  const { pre, main } = splitBrandName(settings.brand?.name ?? "");
  return (
    <span className={`wm wm-text wm-${size}`} aria-hidden="true">
      {pre && <span className="wm-pre">{pre}</span>}
      <span className="wm-main">{main}</span>
    </span>
  );
}
