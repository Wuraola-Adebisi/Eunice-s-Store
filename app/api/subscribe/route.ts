import { NextResponse } from "next/server";
import { rateLimit } from "../../lib/rate-limit";
import { subscribe } from "../../lib/subscribers";
import { sendWelcome } from "../../lib/email-automation";

/** Public sign-up for the email list and back-in-stock alerts. */
export async function POST(request: Request) {
  const limited = await rateLimit(request, "subscribe", 8, 600);
  if (limited) return limited;
  const body = (await request.json().catch(() => ({}))) as { email?: string; name?: string; source?: string; tag?: string; website?: string };
  // A hidden field people never fill. Bots do, and get a quiet "ok".
  if (body.website) return NextResponse.json({ ok: true });
  const source = ["footer", "restock", "popup"].includes(body.source ?? "") ? body.source! : "footer";
  const tag = typeof body.tag === "string" && /^restock:[a-z0-9-]{1,60}$/.test(body.tag) ? body.tag : undefined;
  try {
    const result = await subscribe(String(body.email ?? ""), { name: body.name, source, tag, resubscribe: true });
    if (!result.ok) return NextResponse.json({ error: result.error }, { status: 400 });
    // A welcome email for people who joined the list itself. Back-in-stock sign-ups get their alert instead.
    if (source !== "restock") await sendWelcome(String(body.email)).catch((e) => console.error("Welcome email failed", e));
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Subscribe failed", error);
    return NextResponse.json({ error: "We could not add you right now. Please try again." }, { status: 500 });
  }
}
