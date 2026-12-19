"use client";

import { useEffect } from "react";
import { pixelEvent } from "../../lib/pixel";
import { gaEvent } from "../../lib/analytics";

/** Fires one pixel event, and optionally its Google Analytics twin, when it appears on screen. For pages rendered on the server. */
export default function PixelEvent({ name, params, eventId, ga }: { name: string; params?: Record<string, unknown>; eventId?: string; ga?: { name: string; params: Record<string, unknown> } }) {
  useEffect(() => {
    // GA loads a moment after the page, so its event waits a little longer.
    const g = ga ? window.setTimeout(() => gaEvent(ga.name, ga.params), 1200) : 0;
    const t = window.setTimeout(() => pixelEvent(name, params, eventId), 400);
    return () => { window.clearTimeout(t); window.clearTimeout(g); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
