"use client";

import { useEffect, useRef } from "react";

/**
 * A short silent clip that plays on its own like a moving photo. It only loads and plays while it is on screen,
 * which saves data on phones, and it stays still for people who ask their phone for less motion.
 */
export default function SectionVideo({ src, poster, label, className = "" }: { src: string; poster?: string; label?: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => { video.controls = true; });
      else video.pause();
    }, { rootMargin: "200px 0px" });
    watcher.observe(video);
    return () => watcher.disconnect();
  }, []);

  return (
    <video ref={ref} className={className} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label} />
  );
}
