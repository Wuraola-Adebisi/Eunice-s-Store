import { NextResponse } from "next/server";
import { isAdminRequest } from "../../../lib/admin-auth";
import { buildEmailPreview } from "../../../lib/email-preview";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!(await isAdminRequest(request.headers))) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  const kind = new URL(request.url).searchParams.get("kind") ?? "confirmation";
  const { subject, html } = await buildEmailPreview(kind);
  return NextResponse.json({ subject, html });
}
