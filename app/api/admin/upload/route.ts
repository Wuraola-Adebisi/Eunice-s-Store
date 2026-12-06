import { NextResponse } from "next/server";
import { getMedia } from "../../../lib/db";
import { isAdminRequest } from "../../../lib/admin-auth";

const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/svg+xml": "svg" };

export async function POST(request: Request) {
  if (!(await isAdminRequest(request.headers))) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  const bucket = getMedia();
  if (!bucket) return NextResponse.json({ error: "The R2 bucket (MEDIA) is not connected." }, { status: 500 });
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File) || !TYPES[file.type]) return NextResponse.json({ error: "Upload a JPG, PNG, WebP or SVG image." }, { status: 400 });
  if (file.size > 8 * 1024 * 1024) return NextResponse.json({ error: "Images must be under 8 MB." }, { status: 400 });
  const key = `${crypto.randomUUID()}.${TYPES[file.type]}`;
  await bucket.put(key, await file.arrayBuffer(), { httpMetadata: { contentType: file.type } });
  return NextResponse.json({ url: `/media/${key}` });
}
