import { NextResponse } from "next/server";
import { createProduct, deleteProduct, getAdminProducts, writeKey } from "../../../lib/cms";
import { isAdminRequest } from "../../../lib/admin-auth";

async function guard(request: Request) {
  return (await isAdminRequest(request.headers)) ? null : NextResponse.json({ error: "Not allowed" }, { status: 403 });
}

/** Adds a new product. It starts hidden. */
export async function POST(request: Request) {
  const denied = await guard(request); if (denied) return denied;
  const { slug, name } = (await request.json()) as { slug?: string; name?: string };
  const result = await createProduct(String(slug ?? "").trim().toLowerCase(), String(name ?? ""));
  return result.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: result.error }, { status: 400 });
}

/** Saves the order products are listed in. Only ids that already exist are kept. */
export async function PUT(request: Request) {
  const denied = await guard(request); if (denied) return denied;
  const { ids } = (await request.json()) as { ids?: unknown };
  const existing = new Set((await getAdminProducts()).map((p) => p.id));
  const next = (Array.isArray(ids) ? ids : []).filter((id): id is string => typeof id === "string" && existing.has(id));
  if (next.length !== existing.size) return NextResponse.json({ error: "The list does not match the products." }, { status: 400 });
  await writeKey("catalogue", { ids: next });
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const denied = await guard(request); if (denied) return denied;
  const { slug } = (await request.json()) as { slug?: string };
  if (!slug || !(await getAdminProducts()).some((p) => p.id === slug)) return NextResponse.json({ error: "No such product." }, { status: 404 });
  await deleteProduct(slug);
  return NextResponse.json({ ok: true });
}
