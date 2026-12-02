"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { useDialog } from "./useDialog";

type Props = { name: string; image: string; imageAlt: string; images?: string[] };

export default function ProductGallery({ name, image, imageAlt, images = [] }: Props) {
  // Repeated image entries are kept on purpose: they hold gallery positions until more product photography is added.
  const gallery = [image, ...images].filter(Boolean);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const closeZoom = useCallback(() => setZoomOpen(false), []);
  const zoomRef = useDialog(zoomOpen, closeZoom);

  function onScroll() {
    const track = trackRef.current;
    if (!track || !track.clientWidth) return;
    setActive(Math.round(track.scrollLeft / track.clientWidth));
  }

  function goTo(index: number) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
    setActive(index);
  }

  const step = (direction: number) => setActive((current) => (current + direction + gallery.length) % gallery.length);

  return (
    <div className="product-gallery">
      <div className="product-gallery-main">
        <div className="product-gallery-track" ref={trackRef} onScroll={onScroll}>
          {gallery.map((src, index) => (
            <button key={index} type="button" className="product-gallery-slide" onClick={() => { setActive(index); setZoomOpen(true); }} aria-label={`Zoom image ${index + 1} of ${gallery.length}`}>
              <Image src={src} alt={index === 0 ? imageAlt : `${name}, view ${index + 1}`} fill priority={index === 0} sizes="(max-width: 900px) 92vw, 45vw" />
            </button>
          ))}
        </div>
        {gallery.length > 1 && <span className="product-gallery-count">{String(active + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}</span>}
        <span className="product-gallery-zoom-hint" aria-hidden="true">Tap to enlarge</span>
      </div>

      {gallery.length > 1 && (
        <>
          <div className="gallery-dots" aria-hidden="true">
            {gallery.map((_, index) => <span key={index} className={index === active ? "is-active" : ""} />)}
          </div>
          <div className="product-gallery-thumbnails" aria-label="Product images">
            {gallery.map((src, index) => (
              <button key={index} type="button" className={index === active ? "is-active" : ""} onClick={() => goTo(index)} aria-label={`Show image ${index + 1} of ${gallery.length}`} aria-pressed={index === active}>
                <Image src={src} alt="" fill sizes="88px" />
              </button>
            ))}
          </div>
        </>
      )}

      {zoomOpen && (
        <div ref={zoomRef} className="lightbox" role="dialog" aria-modal="true" aria-label={`${name} images`} tabIndex={-1}>
          <button type="button" className="lightbox-close icon-button" aria-label="Close image" onClick={closeZoom}><X size={26} aria-hidden="true" /></button>
          <div className="lightbox-stage">
            <Image src={gallery[active] ?? image} alt={imageAlt} fill sizes="100vw" />
          </div>
          {gallery.length > 1 && (
            <>
              <button type="button" className="lightbox-nav is-prev icon-button" aria-label="Previous image" onClick={() => step(-1)}><ChevronLeft size={28} aria-hidden="true" /></button>
              <button type="button" className="lightbox-nav is-next icon-button" aria-label="Next image" onClick={() => step(1)}><ChevronRight size={28} aria-hidden="true" /></button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
