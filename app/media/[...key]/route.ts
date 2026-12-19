import { getMedia } from "../../lib/db";

/** Reads "bytes=start-end" from a Range header. Phones (iPhones above all) ask for videos in pieces like this. */
function parseRange(header: string | null): { offset: number; length?: number } | { suffix: number } | null {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header?.trim() ?? "");
  if (!match || (!match[1] && !match[2])) return null;
  if (!match[1]) return { suffix: Number(match[2]) };
  const offset = Number(match[1]);
  return match[2] ? { offset, length: Number(match[2]) - offset + 1 } : { offset };
}

export async function GET(request: Request, { params }: { params: Promise<{ key: string[] }> }) {
  const { key } = await params;
  const bucket = getMedia();
  const path = key.join("/");
  const range = parseRange(request.headers.get("range"));
  let object;
  try { object = await bucket?.get(path, range ? { range } : undefined); } catch { return new Response(null, { status: 416 }); }
  if (!object) return new Response("Not found", { status: 404 });
  const headers = new Headers();
  headers.set("Content-Type", object.httpMetadata?.contentType ?? "application/octet-stream");
  headers.set("Content-Security-Policy", "default-src 'none'; sandbox");
  headers.set("Cache-Control", "public, max-age=31536000, immutable");
  headers.set("Accept-Ranges", "bytes");
  if (!range) {
    headers.set("Content-Length", String(object.size));
    return new Response(object.body, { headers });
  }
  // Work out which bytes were sent, so the browser can place the piece.
  const total = object.size;
  const start = "suffix" in range ? Math.max(0, total - range.suffix) : range.offset;
  const end = "suffix" in range || range.length === undefined ? total - 1 : Math.min(total - 1, start + range.length - 1);
  if (start >= total) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${total}` } });
  headers.set("Content-Range", `bytes ${start}-${end}/${total}`);
  headers.set("Content-Length", String(end - start + 1));
  return new Response(object.body, { status: 206, headers });
}
