import type { ImageLoaderProps } from "next/image";

const CLOUDINARY = /^https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\//;

export const isCloudinary = (src: string) => CLOUDINARY.test(src);

/**
 * Cloudinary photos are resized by Cloudinary itself, straight from the original upload, instead of being
 * downloaded and re-compressed by the site. It never enlarges a photo (c_limit), uses its best quality setting,
 * picks the sharpest format the browser supports, and adds light sharpening to win back detail lost to compression.
 */
export function cloudinaryLoader({ src, width, quality }: ImageLoaderProps) {
  const q = (quality ?? 75) >= 85 ? "q_auto:best" : "q_auto:good";
  return src.replace("/image/upload/", `/image/upload/c_limit,w_${width},${q},f_auto,dpr_1.0,e_sharpen:60/`);
}

/** The loader to hand to next/image for this photo, or nothing so the site's own resizer handles it. */
export const loaderFor = (src: string) => (isCloudinary(src) ? cloudinaryLoader : undefined);
