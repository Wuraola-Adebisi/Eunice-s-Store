/** Reads the first bytes of a file to find out what it really is, because the browser-supplied type can be faked. */
export function sniffImage(bytes: Uint8Array): { type: string; ext: string } | null {
  const starts = (...sig: number[]) => sig.every((byte, i) => bytes[i] === byte);
  if (starts(0xff, 0xd8, 0xff)) return { type: "image/jpeg", ext: "jpg" };
  if (starts(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)) return { type: "image/png", ext: "png" };
  if (starts(0x52, 0x49, 0x46, 0x46) && bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return { type: "image/webp", ext: "webp" };
  return null;
}

/** GIFs and short videos for page sections. They are stored exactly as uploaded so they keep moving. */
export function sniffMoving(bytes: Uint8Array): { type: string; ext: string } | null {
  const ascii = (from: number, to: number) => String.fromCharCode(...bytes.slice(from, to));
  if (ascii(0, 6) === "GIF87a" || ascii(0, 6) === "GIF89a") return { type: "image/gif", ext: "gif" };
  if (bytes[0] === 0x1a && bytes[1] === 0x45 && bytes[2] === 0xdf && bytes[3] === 0xa3) return { type: "video/webm", ext: "webm" };
  if (ascii(4, 8) === "ftyp") {
    // iPhone recordings are QuickTime ("qt  "). Most phones and editors save MP4.
    return ascii(8, 12) === "qt  " ? { type: "video/quicktime", ext: "mov" } : { type: "video/mp4", ext: "mp4" };
  }
  return null;
}
