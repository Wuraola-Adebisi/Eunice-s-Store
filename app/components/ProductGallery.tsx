"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function ProductGallery({ name, image, imageAlt, images = [] }: { name: string; image: string; imageAlt: string; images?: string[] }) {
  // Keep repeated image entries: they provide temporary gallery positions until more product photography is available.
  const galleryImages = [image, ...images].filter(Boolean);
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const activeImage = galleryImages[activeIndex] ?? image;

  useEffect(() => {
    if (!zoomOpen) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setZoomOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [zoomOpen]);

  return (
    <div className="product-gallery">
      <div className="product-gallery-main">
        <button
          className="product-gallery-zoom-trigger"
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label={`Enlarge image of ${name}`}
        >
          <Image src={activeImage} alt={imageAlt} fill priority sizes="(max-width: 800px) 100vw, 58vw" />
        </button>
        <span className="product-gallery-count">
          {String(activeIndex + 1).padStart(2, "0")} / {String(galleryImages.length).padStart(2, "0")}
        </span>
        <span className="product-gallery-zoom-hint" aria-hidden="true">Tap to enlarge</span>
      </div>

      {galleryImages.length > 1 && (
        <div className="product-gallery-thumbnails" aria-label="Product images">
          {galleryImages.map((src, index) => (
            <button
              key={index}
              type="button"
              className={index === activeIndex ? "is-active" : ""}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show image ${index + 1} of ${galleryImages.length}`}
              aria-pressed={index === activeIndex}
            >
              <Image src={src} alt="" fill sizes="88px" />
            </button>
          ))}
        </div>
      )}

      <p className="product-gallery-caption">
        {name}<span>{galleryImages.length > 1 ? "Select a view" : "Product image"}</span>
      </p>

      {zoomOpen && (
        <div className="product-image-lightbox" role="dialog" aria-modal="true" aria-label={`Image of ${name}`}>
          <button className="product-image-lightbox-close" type="button" onClick={() => setZoomOpen(false)}>
            Close <span aria-hidden="true">×</span>
          </button>
          <div className="product-image-lightbox-frame">
            <Image src={activeImage} alt={imageAlt} fill sizes="100vw" priority />
          </div>
        </div>
      )}
    </div>
  );
}
