"use client";

import Image from "next/image";
import { useState, type SyntheticEvent } from "react";
import { loaderFor } from "../lib/cloudinary-loader";

type Props = { src: string; alt: string; sizes: string; priority?: boolean; className?: string; quality?: number };

/** The average colour along a photo's outer edge, so the frame around it can match its background. */
function edgeColour(img: HTMLImageElement): string | undefined {
  const n = 16;
  const canvas = document.createElement("canvas");
  canvas.width = n;
  canvas.height = n;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return undefined;
  ctx.drawImage(img, 0, 0, n, n);
  const data = ctx.getImageData(0, 0, n, n).data;
  let r = 0, g = 0, b = 0, count = 0;
  for (let y = 0; y < n; y += 1) {
    for (let x = 0; x < n; x += 1) {
      if (x !== 0 && y !== 0 && x !== n - 1 && y !== n - 1) continue;
      const i = (y * n + x) * 4;
      r += data[i]; g += data[i + 1]; b += data[i + 2]; count += 1;
    }
  }
  return `rgb(${Math.round(r / count)}, ${Math.round(g / count)}, ${Math.round(b / count)})`;
}

/**
 * A photo that always shows in full, whatever its shape and whatever the frame. Once it loads, the frame
 * takes the colour of the photo's own edges, so a product shot on white or cream blends in with no bars,
 * and a lifestyle photo gets a matching tone around it.
 */
export default function FitImage({ src, alt, sizes, priority, className = "", quality = 90 }: Props) {
  const [fill, setFill] = useState<string>();
  // Cloudinary photos are requested so their colours can be read. If that ever fails, load them the plain way.
  const [readable, setReadable] = useState(true);
  const loader = loaderFor(src);
  function onLoad(event: SyntheticEvent<HTMLImageElement>) {
    try { setFill(edgeColour(event.currentTarget)); } catch { /* a photo from another site cannot be read; the frame stays light */ }
  }
  return (
    <span className={`fit-img ${className}`.trim()} style={fill ? { backgroundColor: fill } : undefined}>
      <Image className="fit-img-fg" src={src} alt={alt} fill sizes={sizes} quality={quality} priority={priority} onLoad={onLoad} loader={loader} crossOrigin={loader && readable ? "anonymous" : undefined} onError={() => { if (loader && readable) setReadable(false); }} key={readable ? "cors" : "plain"} />
    </span>
  );
}
