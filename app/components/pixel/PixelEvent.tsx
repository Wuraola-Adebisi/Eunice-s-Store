"use client";

import { useEffect } from "react";
import { pixelEvent } from "../../lib/pixel";

/** Fires one pixel event when it appears on screen. For pages rendered on the server. */
export default function PixelEvent({ name, params, eventId }: { name: string; params?: Record<string, unknown>; eventId?: string }) {
  useEffect(() => {
    const t = window.setTimeout(() => pixelEvent(name, params, eventId), 400);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
