import { NextResponse } from "next/server";
import { getAllProducts } from "../../lib/cms";
import { addVisit, cleanSource, isBot } from "../../lib/visits";

/** Counts a product page view or an add to cart. Only a daily count is stored, nothing about the person. */
export async function POST(request: Request) {
  if (isBot(request.headers.get("user-agent"))) return new NextResponse(null, { status: 204 });
  try {
    const { kind, productId, source } = (await request.json()) as { kind?: string; productId?: string; source?: string };
    if ((kind === "view" || kind === "add") && typeof productId === "string" && (await getAllProducts()).some((p) => p.id === productId)) {
      await addVisit(kind, productId, cleanSource(source));
    }
  } catch (error) {
    console.error("Visit count failed", error);
  }
  return new NextResponse(null, { status: 204 });
}
