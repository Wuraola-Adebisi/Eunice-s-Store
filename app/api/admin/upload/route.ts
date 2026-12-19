import { NextResponse } from "next/server";
import { getMedia } from "../../../lib/db";
import { isAdminRequest } from "../../../lib/admin-auth";
import { optimiseUpload } from "../../../lib/optimise-image";
import { sniffImage, sniffMoving } from "../../../lib/image-type";

const MB = 1024 * 1024;
const PHOTO_LIMIT = 8 * MB;
const MOVING_LIMIT = 30 * MB;

/**
 * Saves an upload to R2 and returns its address, for example /media/abc.webp.
 * Photos are shrunk and turned into WebP. With ?moving=1 (section pictures), GIFs and MP4, MOV or WebM videos are accepted too and kept as they are.
 */
export async function POST(request: Request) {
  if (!(await isAdminRequest(request.headers))) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  const bucket = getMedia();
  if (!bucket) return NextResponse.json({ error: "The R2 bucket (MEDIA) is not connected." }, { status: 500 });
  const moving = new URL(request.url).searchParams.get("moving") === "1";
  const wrong = moving ? "Upload a JPG, PNG, WebP or GIF under 8 MB, or an MP4, MOV or WebM video under 30 MB." : "Upload a JPG, PNG or WebP image under 8 MB.";
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File) || file.size > (moving ? MOVING_LIMIT : PHOTO_LIMIT)) return NextResponse.json({ error: wrong }, { status: 400 });
  const bytes = await file.arrayBuffer();
  const head = new Uint8Array(bytes.slice(0, 16));
  const image = sniffImage(head);
  const clip = moving && !image ? sniffMoving(head) : null;
  if (!image && !clip) return NextResponse.json({ error: wrong }, { status: 400 });
  if (image && file.size > PHOTO_LIMIT) return NextResponse.json({ error: wrong }, { status: 400 });
  const stored = image ? await optimiseUpload({ bytes, type: image.type, ext: image.ext }) : { bytes, ...clip! };
  const key = `${crypto.randomUUID()}.${stored.ext}`;
  await bucket.put(key, stored.bytes, { httpMetadata: { contentType: stored.type } });
  return NextResponse.json({ url: `/media/${key}` });
}
