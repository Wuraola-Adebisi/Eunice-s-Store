import { NextResponse } from "next/server";
import { getMedia } from "../../../lib/db";
import { isAdminRequest } from "../../../lib/admin-auth";
import { optimiseUpload } from "../../../lib/optimise-image";
import { sniffImage } from "../../../lib/image-type";

export async function POST(request: Request) {
  if (!(await isAdminRequest(request.headers))) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  const bucket = getMedia();
  if (!bucket) return NextResponse.json({ error: "The R2 bucket (MEDIA) is not connected." }, { status: 500 });
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File) || file.size > 8 * 1024 * 1024) return NextResponse.json({ error: "Upload a JPG, PNG or WebP image under 8 MB." }, { status: 400 });
  const bytes = await file.arrayBuffer();
  const image = sniffImage(new Uint8Array(bytes.slice(0, 16)));
  if (!image) return NextResponse.json({ error: "Upload a JPG, PNG or WebP image under 8 MB." }, { status: 400 });
  const stored = await optimiseUpload({ bytes, type: image.type, ext: image.ext });
  const key = `${crypto.randomUUID()}.${stored.ext}`;
  await bucket.put(key, stored.bytes, { httpMetadata: { contentType: stored.type } });
  return NextResponse.json({ url: `/media/${key}` });
}
