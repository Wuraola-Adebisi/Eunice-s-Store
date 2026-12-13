"use client";

import FitImage from "./FitImage";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { useDialog } from "./useDialog";
import { mediaList, videoPoster } from "../lib/video";
import { loaderFor } from "../lib/cloudinary-loader";

type Props = { name: string; image: string; imageAlt: string; images?: string[]; videos?: string[] };

export default function ProductGallery({ name, image, imageAlt, images = [], videos = [] }: Props) {
  // Repeated image entries are kept on purpose: they hold gallery positions until more product photography is added.
  const gallery = mediaList(image, images, videos);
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
          {gallery.map((item, index) => (
            <button key={index} type="button" className={item.kind === "video" ? "product-gallery-slide is-video" : "product-gallery-slide"} onClick={() => { setActive(index); setZoomOpen(true); }} aria-label={item.kind === "video" ? `Play video, ${index + 1} of ${gallery.length}` : `Zoom image ${index + 1} of ${gallery.length}`}>
              {item.kind === "video"
                ? <><video src={item.src} poster={videoPoster(item.src)} muted loop playsInline autoPlay preload="metadata" aria-hidden="true" /><span className="gallery-play" aria-hidden="true"><Play size={22} fill="currentColor" /></span></>
                : <FitImage src={item.src} alt={index === 0 ? imageAlt : `${name}, view ${index + 1}`} priority={index === 0} sizes="(max-width: 900px) 92vw, 45vw" whenUnsure="contain" />}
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
            {gallery.map((item, index) => {
              const thumb = item.kind === "video" ? videoPoster(item.src, 200) : item.src;
              return (
                <button key={index} type="button" className={`${index === active ? "is-active" : ""}${item.kind === "video" ? " is-video" : ""}`.trim()} onClick={() => goTo(index)} aria-label={`Show ${item.kind === "video" ? "video" : "image"} ${index + 1} of ${gallery.length}`} aria-pressed={index === active}>
                  {thumb ? <Image src={thumb} alt="" fill sizes="88px" quality={90} loader={loaderFor(thumb)} /> : <span className="thumb-video" aria-hidden="true" />}
                  {item.kind === "video" && <span className="gallery-play is-small" aria-hidden="true"><Play size={12} fill="currentColor" /></span>}
                </button>
              );
            })}
          </div>
        </>
      )}

      {zoomOpen && (
        <div ref={zoomRef} className="lightbox" role="dialog" aria-modal="true" aria-label={`${name} images`} tabIndex={-1}>
          <button type="button" className="lightbox-close icon-button" aria-label="Close image" onClick={closeZoom}><X size={26} aria-hidden="true" /></button>
          <div className="lightbox-stage">
            {gallery[active]?.kind === "video"
              ? <video key={gallery[active].src} src={gallery[active].src} poster={videoPoster(gallery[active].src)} controls autoPlay playsInline className="lightbox-video" />
              : <Image src={gallery[active]?.src ?? image} alt={imageAlt} fill sizes="100vw" quality={90} className="lightbox-image" loader={loaderFor(gallery[active]?.src ?? image)} />}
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
