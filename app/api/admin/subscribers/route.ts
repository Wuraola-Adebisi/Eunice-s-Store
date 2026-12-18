import { NextResponse } from "next/server";
import { isAdminRequest } from "../../../lib/admin-auth";
import { removeSubscribers, removeTag, sendNewsletter, sendTest, sendToRecipients, setStatus, subscribe, type NewsletterDraft } from "../../../lib/subscribers";
import { audienceRecipients, cancelJob, scheduleJob } from "../../../lib/email-automation";

type Body = { action?: string; ids?: string[]; tag?: string; emails?: string; draft?: NewsletterDraft; audience?: string; sendAt?: string; id?: string };

const AUDIENCE = /^(all|customers|repeat|not-customers|bought:[a-z0-9-]{1,60}|lapsed:\d{1,4}|restock:[a-z0-9-]{1,60}|new:\d{1,4})$/;

export async function POST(request: Request) {
  if (!(await isAdminRequest(request.headers))) return NextResponse.json({ error: "Not allowed" }, { status: 403 });
  const body = (await request.json().catch(() => ({}))) as Body;
  const ids = Array.isArray(body.ids) ? body.ids.filter((id) => typeof id === "string").slice(0, 5000) : [];
  const draft = body.draft;
  const draftOk = !!draft && typeof draft.subject === "string" && draft.subject.trim() && typeof draft.body === "string" && draft.body.trim();

  switch (body.action) {
    case "add": {
      // People added by hand, for example from a paper sign-up sheet. Anyone who unsubscribed stays unsubscribed.
      const emails = String(body.emails ?? "").split(/[\s,;]+/).filter(Boolean).slice(0, 500);
      let added = 0;
      for (const email of emails) if ((await subscribe(email, { source: "admin" })).ok) added += 1;
      return NextResponse.json({ ok: true, added, skipped: emails.length - added });
    }
    case "unsubscribe": await setStatus(ids, "unsubscribed"); return NextResponse.json({ ok: true });
    case "delete": await removeSubscribers(ids); return NextResponse.json({ ok: true });
    case "untag": if (body.tag) await removeTag(ids, body.tag); return NextResponse.json({ ok: true });
    case "test":
      if (!draftOk) return NextResponse.json({ error: "Add a subject and a message first." }, { status: 400 });
      return NextResponse.json({ ok: await sendTest(draft!) });
    case "send":
      if (!draftOk) return NextResponse.json({ error: "Add a subject and a message first." }, { status: 400 });
      if (body.audience && AUDIENCE.test(body.audience)) return NextResponse.json({ ok: true, ...(await sendToRecipients(await audienceRecipients(body.audience), draft!, draft!.subject)) });
      if (!ids.length) return NextResponse.json({ error: "Select at least one subscriber." }, { status: 400 });
      return NextResponse.json({ ok: true, ...(await sendNewsletter(ids, draft!)) });
    case "schedule": {
      if (!draftOk) return NextResponse.json({ error: "Add a subject and a message first." }, { status: 400 });
      if (!body.audience || !AUDIENCE.test(body.audience)) return NextResponse.json({ error: "Choose who it goes to. Ticked people can only get an email sent now." }, { status: 400 });
      const at = new Date(String(body.sendAt ?? ""));
      if (Number.isNaN(at.getTime()) || at.getTime() < Date.now() - 60_000) return NextResponse.json({ error: "Pick a time in the future." }, { status: 400 });
      await scheduleJob({ kind: "newsletter", draft: draft!, audience: body.audience, sendAt: at.toISOString() });
      return NextResponse.json({ ok: true });
    }
    case "cancel": if (body.id) await cancelJob(body.id); return NextResponse.json({ ok: true });
    default:
      return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  }
}
