import { NextResponse } from "next/server";
import { rateLimit } from "../../lib/rate-limit";
import { getMedia } from "../../lib/db";
import { optimiseUpload } from "../../lib/optimise-image";
import { sniffImage } from "../../lib/image-type";
import { saveReview } from "../../lib/reviews";

const MAX_PHOTO = 6 * 1024 * 1024;

/** A buyer submits a review. It waits for approval in the admin before it shows. */
export async function POST(request: Request) {
  const limited = await rateLimit(request, "review-save", 12, 3600);
  if (limited) return limited;
  const form = await request.formData();
  const photos: string[] = [];
  const bucket = getMedia();
  for (const file of form.getAll("photos").slice(0, 3)) {
    if (!(file instanceof File) || !file.size) continue;
    if (!bucket || file.size > MAX_PHOTO) return NextResponse.json({ error: "Photos must be JPG, PNG or WebP files under 6 MB." }, { status: 400 });
    const bytes = await file.arrayBuffer();
    const image = sniffImage(new Uint8Array(bytes.slice(0, 16)));
    if (!image) return NextResponse.json({ error: "Photos must be JPG, PNG or WebP files under 6 MB." }, { status: 400 });
    const stored = await optimiseUpload({ bytes, type: image.type, ext: image.ext }, 1200);
    const key = `reviews/${crypto.randomUUID()}.${stored.ext}`;
    await bucket.put(key, stored.bytes, { httpMetadata: { contentType: stored.type } });
    photos.push(`/media/${key}`);
  }
  const result = await saveReview({
    token: String(form.get("token") ?? ""), productId: String(form.get("productId") ?? ""), rating: Number(form.get("rating")),
    title: String(form.get("title") ?? ""), body: String(form.get("body") ?? ""), displayName: String(form.get("displayName") ?? ""), photos,
  });
  return result.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: result.error }, { status: 400 });
}
