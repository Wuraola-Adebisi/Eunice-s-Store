import { NextResponse } from "next/server";
import { writeKey } from "../../../lib/cms";
import { isAdminRequest } from "../../../lib/admin-auth";

export async function PUT(request: Request) {
  if (!(await isAdminRequest(request.headers))) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  const { key, value } = (await request.json()) as { key?: string; value?: unknown };
  if (!key || !/^(settings|pages|catalogue|site-copy|product:[a-z0-9-]+)$/.test(key) || typeof value !== "object" || value === null) {
    return NextResponse.json({ error: "Invalid content" }, { status: 400 });
  }
  await writeKey(key, value);
  return NextResponse.json({ ok: true });
}
