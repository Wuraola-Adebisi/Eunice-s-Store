"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { CONSENT_EVENT, marketingAllowed } from "../../lib/consent";
import { useStoreData } from "../StoreData";

const SCRIPT = "https://connect.facebook.net/en_US/fbevents.js";

/**
 * Loads the Meta Pixel once a pixel ID is saved in Admin > Settings and the visitor has allowed marketing cookies.
 * Page views are sent on every route change.
 */
export default function MetaPixel() {
  const id = useStoreData().settings.metaPixelId;
  const path = usePathname();
  const started = useRef(false);

  useEffect(() => {
    if (!/^\d{8,20}$/.test(id)) return;
    const start = () => {
      if (started.current || !marketingAllowed()) return;
      started.current = true;
      const w = window as Window & { _fbq?: unknown };
      if (!w.fbq) {
        const queue: unknown[][] = [];
        const fbq = ((...args: unknown[]) => { queue.push(args); }) as unknown as typeof window.fbq & { queue: unknown[][]; loaded: boolean; version: string };
        fbq.queue = queue; fbq.loaded = true; fbq.version = "2.0";
        w.fbq = fbq; w._fbq = fbq;
        const tag = document.createElement("script"); tag.async = true; tag.src = SCRIPT; document.head.appendChild(tag);
      }
      window.fbq?.("init", id);
      window.fbq?.("track", "PageView");
    };
    start();
    window.addEventListener(CONSENT_EVENT, start);
    return () => window.removeEventListener(CONSENT_EVENT, start);
  }, [id]);

  useEffect(() => {
    if (started.current) window.fbq?.("track", "PageView");
  }, [path]);

  return null;
}
