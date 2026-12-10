import { NextResponse } from "next/server";
import { sendDueReminders } from "../../../lib/carts";
import { safeEqual } from "../../../lib/codes";
import { secret } from "../../../lib/db";

/** Called by the Cloudflare cron trigger every 15 minutes. Needs the CRON_SECRET header. */
async function run(request: Request) {
  const expected = secret("CRON_SECRET");
  const given = request.headers.get("x-cron-secret") ?? "";
  if (!expected || !safeEqual(expected, given)) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  return NextResponse.json(await sendDueReminders());
}
export const GET = run;
export const POST = run;
