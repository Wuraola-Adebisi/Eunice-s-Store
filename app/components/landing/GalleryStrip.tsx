"use client";

import Image from "next/image";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** A swipeable strip of product photos. On a phone you swipe, on a laptop you use the arrows. */
export default function GalleryStrip({ images, alt }: { images: string[]; alt: string }) {
  const track = useRef<HTMLUListElement>(null);
  const move = (direction: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: direction * Math.max(280, el.clientWidth * 0.8), behavior: "smooth" });
  };
  return (
    <div className="lp-strip">
      <ul ref={track} className="lp-strip-track" aria-label="More photos">
        {images.map((src, i) => (
          <li key={src + i}><Image src={src} alt={`${alt}, photo ${i + 1}`} width={640} height={800} sizes="(max-width: 700px) 78vw, 340px" /></li>
        ))}
      </ul>
      <button type="button" className="lp-strip-btn is-prev" onClick={() => move(-1)} aria-label="Previous photos"><ChevronLeft size={22} aria-hidden="true" /></button>
      <button type="button" className="lp-strip-btn is-next" onClick={() => move(1)} aria-label="Next photos"><ChevronRight size={22} aria-hidden="true" /></button>
    </div>
  );
}
