"use client";

import Image from "next/image";
import { useState, type SyntheticEvent } from "react";
import { loaderFor } from "../lib/cloudinary-loader";

type Props = {
  src: string; alt: string; sizes: string; priority?: boolean; className?: string; quality?: number;
  /** What to do when the photo cannot be read (for example a host that blocks it): product photos stay whole, scene photos fill. */
  whenUnsure?: "contain" | "cover";
};
type Fit = { mode: "cover" } | { mode: "contain"; colour: string };

/**
 * Looks at the edges of a loaded photo that would show next to it if it were fitted whole into its frame.
 * If those edges are mostly one plain colour (a studio shot on white or cream), the photo can be shown whole
 * on exactly that colour with no visible join. Otherwise (a room, a scene, a busy background) it fills the frame.
 */
function chooseFit(img: HTMLImageElement): Fit {
  const frame = img.parentElement?.getBoundingClientRect();
  if (!frame?.width || !frame.height || !img.naturalWidth || !img.naturalHeight) return { mode: "cover" };
  const imageRatio = img.naturalWidth / img.naturalHeight;
  const frameRatio = frame.width / frame.height;
  // Close enough to the frame's shape: filling it trims almost nothing.
  if (Math.abs(imageRatio / frameRatio - 1) < 0.1) return { mode: "cover" };

  const n = 48;
  const canvas = document.createElement("canvas");
  canvas.width = n;
  canvas.height = n;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (!ctx) return { mode: "cover" };
  ctx.drawImage(img, 0, 0, n, n);
  const data = ctx.getImageData(0, 0, n, n).data;

  // Wider than the frame: space shows above and below, so read the top and bottom rows. Taller: the sides.
  const bandsAboveBelow = imageRatio > frameRatio;
  const pixels: [number, number, number][] = [];
  for (let a = 0; a < n; a += 1) {
    for (const b of [0, 1, n - 2, n - 1]) {
      const [x, y] = bandsAboveBelow ? [a, b] : [b, a];
      const i = (y * n + x) * 4;
      pixels.push([data[i], data[i + 1], data[i + 2]]);
    }
  }
  // The most common colour along those edges, and how much of the edge it covers.
  const buckets = new Map<string, [number, number, number, number]>();
  for (const [r, g, b] of pixels) {
    const key = `${r >> 4},${g >> 4},${b >> 4}`;
    const bucket = buckets.get(key) ?? [0, 0, 0, 0];
    buckets.set(key, [bucket[0] + r, bucket[1] + g, bucket[2] + b, bucket[3] + 1]);
  }
  const [r, g, b, count] = [...buckets.values()].sort((x, y) => y[3] - x[3])[0];
  // Studio shots measure 0.58 and up even when the product touches an edge; rooms and scenes measure 0.45 and below.
  if (count / pixels.length < 0.52) return { mode: "cover" };
  return { mode: "contain", colour: `rgb(${Math.round(r / count)}, ${Math.round(g / count)}, ${Math.round(b / count)})` };
}

/**
 * A product photo that looks right in any frame, whatever its shape. Studio shots show whole on their own
 * background colour, scene photos fill the frame. The choice is made per photo once it loads.
 */
export default function FitImage({ src, alt, sizes, priority, className = "", quality = 90, whenUnsure = "cover" }: Props) {
  const [fit, setFit] = useState<Fit | null>(null);
  // Cloudinary photos are requested so their colours can be read. If that ever fails, load them the plain way.
  const [readable, setReadable] = useState(true);
  const loader = loaderFor(src);
  const unsure: Fit = whenUnsure === "contain" ? { mode: "contain", colour: "#ffffff" } : { mode: "cover" };

  function onLoad(event: SyntheticEvent<HTMLImageElement>) {
    try { setFit(chooseFit(event.currentTarget)); } catch { setFit(unsure); }
  }

  const classes = ["fit-img", fit ? `is-ready is-${fit.mode}` : "", className].filter(Boolean).join(" ");
  return (
    <span className={classes} style={fit?.mode === "contain" ? { backgroundColor: fit.colour } : undefined}>
      <Image
        key={readable ? "cors" : "plain"}
        className="fit-img-fg"
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={quality}
        priority={priority}
        onLoad={onLoad}
        loader={loader}
        crossOrigin={loader && readable ? "anonymous" : undefined}
        onError={() => { if (loader && readable) setReadable(false); else setFit(unsure); }}
      />
    </span>
  );
}
