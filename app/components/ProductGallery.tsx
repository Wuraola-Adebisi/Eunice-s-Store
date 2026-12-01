"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductGallery({ name, image, imageAlt, images = [] }: { name: string; image: string; imageAlt: string; images?: string[] }) {
  const galleryImages = Array.from(new Set([image, ...images].filter(Boolean)));
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = galleryImages[activeIndex] ?? image;

  return (
    <div className="product-gallery">
      <div className="product-gallery-main">
        <Image src={activeImage} alt={imageAlt} fill priority sizes="(max-width: 800px) 100vw, 58vw" />
        <span className="product-detail-index">THE EDIT · {String(activeIndex + 1).padStart(2, "0")}</span>
        <span className="product-gallery-count">{String(activeIndex + 1).padStart(2, "0")} / {String(galleryImages.length).padStart(2, "0")}</span>
      </div>
      {galleryImages.length > 1 && (
        <div className="product-gallery-thumbnails" aria-label="Product images">
          {galleryImages.map((src, index) => (
            <button key={src} type="button" className={index === activeIndex ? "is-active" : ""} onClick={() => setActiveIndex(index)} aria-label={`Show image ${index + 1} of ${galleryImages.length}`} aria-pressed={index === activeIndex}>
              <Image src={src} alt="" fill sizes="88px" />
            </button>
          ))}
        </div>
      )}
      <p className="product-gallery-caption">{name}<span>Product imagery</span></p>
    </div>
  );
}
