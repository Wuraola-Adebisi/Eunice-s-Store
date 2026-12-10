import { getEnv } from "./db";

/** The part of the Cloudflare Images binding this app uses. */
interface ImagesBinding {
  input(stream: ReadableStream): {
    transform(options: { width: number; fit: "scale-down" }): { output(options: { format: "image/webp"; quality: number }): Promise<{ response(): Response }> };
  };
}

type Upload = { bytes: ArrayBuffer; type: string; ext: string };

/**
 * Shrinks an uploaded photo to at most `width` pixels across and saves it as WebP, which is usually a fraction of the size.
 * Needs the IMAGES binding in wrangler.jsonc. Without it, or if the conversion fails, the original upload is kept.
 */
export async function optimiseUpload(original: Upload, width = 1600): Promise<Upload> {
  const images = getEnv().IMAGES as ImagesBinding | undefined;
  if (!images) return original;
  try {
    const result = await images.input(new Blob([original.bytes]).stream()).transform({ width, fit: "scale-down" }).output({ format: "image/webp", quality: 85 });
    const bytes = await result.response().arrayBuffer();
    // Keep the original if the result came out bigger or empty.
    return bytes.byteLength > 0 && bytes.byteLength < original.bytes.byteLength ? { bytes, type: "image/webp", ext: "webp" } : original;
  } catch (error) {
    console.error("Image optimisation skipped", error);
    return original;
  }
}
