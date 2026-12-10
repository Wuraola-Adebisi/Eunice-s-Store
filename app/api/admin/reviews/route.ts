import { NextResponse } from "next/server";
import { isAdminRequest } from "../../../lib/admin-auth";
import { getSiteUrl } from "../../../lib/site";
import { ensureReviewToken, sendReviewRequestNow, setReviewStatus } from "../../../lib/reviews";

export async function POST(request: Request) {
  if (!(await isAdminRequest(request.headers))) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  const body = (await request.json().catch(() => ({}))) as { action?: string; id?: string };
  if (!body.id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  if (body.action === "approve") await setReviewStatus(body.id, "approved");
  else if (body.action === "reject") await setReviewStatus(body.id, "rejected");
  else if (body.action === "delete") await setReviewStatus(body.id, "delete");
  else if (body.action === "request") return NextResponse.json({ ok: await sendReviewRequestNow(body.id) });
  else if (body.action === "link") { const token = await ensureReviewToken(body.id); return NextResponse.json({ url: token ? `${getSiteUrl().toString().replace(/\/$/, "")}/review?token=${token}` : null }); }
  else return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  return NextResponse.json({ ok: true });
}
