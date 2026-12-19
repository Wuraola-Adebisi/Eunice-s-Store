"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

/** A buyer's photos as small squares. Tap one to see it full size, and swipe through with the arrows. */
export default function ReviewPhotos({ photos, alt }: { photos: string[]; alt: string }) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % photos.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + photos.length) % photos.length));
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, photos.length]);

  return (
    <>
      <div className="rv-photos">
        {photos.map((src, i) => (
          <button key={src} type="button" className="rv-photo" onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1} of ${photos.length}`}>
            <Image src={src} alt={alt} width={160} height={160} sizes="80px" />
          </button>
        ))}
      </div>
      {open !== null && (
        <div className="rv-viewer" role="dialog" aria-modal="true" aria-label={alt} onClick={() => setOpen(null)}>
          <button type="button" className="rv-viewer-close" onClick={() => setOpen(null)} aria-label="Close"><X size={22} aria-hidden="true" /></button>
          <div className="rv-viewer-frame" onClick={(e) => e.stopPropagation()}>
            <Image src={photos[open]} alt={alt} fill sizes="(max-width: 700px) 100vw, 700px" />
          </div>
          {photos.length > 1 && <>
            <button type="button" className="rv-viewer-nav is-prev" onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + photos.length) % photos.length); }} aria-label="Previous photo"><ChevronLeft size={24} aria-hidden="true" /></button>
            <button type="button" className="rv-viewer-nav is-next" onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % photos.length); }} aria-label="Next photo"><ChevronRight size={24} aria-hidden="true" /></button>
            <p className="rv-viewer-count">{open + 1} / {photos.length}</p>
          </>}
        </div>
      )}
    </>
  );
}
