"use client";

import FitImage from "./FitImage";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

/** The big photo changes when you tap a thumbnail. Tapping the big photo opens the product page. */
export default function SpotlightGallery({ photos, alt, href, name, priority }: { photos: string[]; alt: string; href: string; name: string; priority?: boolean }) {
  const [active, setActive] = useState(0);
  return (
    <>
      <Link href={href} className="spot-main" aria-label={`Open the ${name} page`}>
        {photos.map((src, i) => (
          <FitImage key={src} src={src} alt={i === 0 ? alt : ""} priority={priority && i === 0} sizes="(max-width: 860px) 100vw, 50vw" className={i === active ? "is-active" : ""} />
        ))}
      </Link>
      {photos.length > 1 && (
        <ul className="spot-thumbs">
          {photos.map((src, i) => (
            <li key={src}>
              <button type="button" className={i === active ? "is-on" : ""} aria-label={`Show photo ${i + 1} of ${name}`} aria-pressed={i === active} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)}>
                <Image src={src} alt="" fill sizes="120px" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
