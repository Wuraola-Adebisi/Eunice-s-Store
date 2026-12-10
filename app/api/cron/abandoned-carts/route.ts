import { NextResponse } from "next/server";
import { sendDueReminders } from "../../../lib/carts";
import { sendDueReviewRequests } from "../../../lib/reviews";
import { safeEqual } from "../../../lib/codes";
import { secret } from "../../../lib/db";

/** Called by the Cloudflare cron trigger every 30 minutes. Sends cart reminders and review requests. Needs the CRON_SECRET header. */
async function run(request: Request) {
  const expected = secret("CRON_SECRET");
  const given = request.headers.get("x-cron-secret") ?? "";
  if (!expected || !safeEqual(expected, given)) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  const carts = await sendDueReminders();
  const reviews = await sendDueReviewRequests().catch((error) => { console.error("Review requests failed", error); return { checked: 0, sent: 0 }; });
  return NextResponse.json({ ...carts, reviews });
}
export const GET = run;
export const POST = run;
