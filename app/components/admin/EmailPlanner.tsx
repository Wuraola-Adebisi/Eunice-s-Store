"use client";

import { useMemo, useState } from "react";
import type { StoreSettings } from "../../lib/settings";
import type { EmailJob } from "../../lib/email-automation";
import { audienceLabel } from "../../lib/audiences";
import { lagosToday, seasonCalendar, type SeasonDate } from "../../lib/email-templates";
import { adminCall, reloadTo } from "./adminApi";

const TZ = "Africa/Lagos";
const dayLabel = (day: string) => new Date(`${day}T12:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: TZ });
const when = (iso: string) => new Date(iso).toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: TZ });
const hourLabel = (h: number) => `${h % 12 || 12}${h < 12 ? "am" : "pm"}`;

/** The switches for every automatic email, with the hour they go out. */
export function AutomaticEmails({ settings }: { settings: StoreSettings }) {
  const [e, setE] = useState(settings.emails);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  async function save() {
    setBusy(true);
    try { await adminCall("/api/admin/content", "PUT", { key: "settings", value: { ...settings, emails: e } }); setMsg("Saved."); }
    catch (err) { setMsg((err as Error).message); }
    setBusy(false);
  }
  const code = (value: string) => value.toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 32);
  return (
    <section className="admin-card em-card">
      <h2>Automatic emails</h2>
      <p className="em-note">These run on their own every 30 minutes. Each one has an unsubscribe link. Codes must exist in Discounts first.</p>
      <div className="em-autos">
        <div className="em-auto">
          <label className="admin-check"><input type="checkbox" checked={e.welcome.enabled} onChange={(x) => setE({ ...e, welcome: { ...e.welcome, enabled: x.target.checked } })} /> <strong>Welcome</strong></label>
          <p>Right after someone joins from the pop-up or the footer. Explains the delivery code and that you are CAC registered.</p>
          <label>Welcome code (optional)<input value={e.welcome.code} placeholder="WELCOME10" onChange={(x) => setE({ ...e, welcome: { ...e.welcome, code: code(x.target.value) } })} /></label>
        </div>
        <div className="em-auto">
          <label className="admin-check"><input type="checkbox" checked={e.restock.enabled} onChange={(x) => setE({ ...e, restock: { enabled: x.target.checked } })} /> <strong>Back in stock</strong></label>
          <p>As soon as a sold-out product can be bought again, its waiting list gets an email. Only between 8am and 9pm.</p>
        </div>
        <div className="em-auto">
          <label className="admin-check"><input type="checkbox" checked={e.newProducts.enabled} onChange={(x) => setE({ ...e, newProducts: { enabled: x.target.checked } })} /> <strong>New product</strong></label>
          <p>When you publish a product, news of it is queued for the next send time. You can cancel it in Scheduled below before it goes.</p>
        </div>
        <div className="em-auto">
          <label className="admin-check"><input type="checkbox" checked={e.winBack.enabled} onChange={(x) => setE({ ...e, winBack: { ...e.winBack, enabled: x.target.checked } })} /> <strong>We miss you</strong></label>
          <p>For buyers with no order in a while. Each person gets it at most once every 120 days.</p>
          <div className="em-pair">
            <label>After this many days<input type="number" min={14} max={365} value={e.winBack.afterDays} onChange={(x) => setE({ ...e, winBack: { ...e.winBack, afterDays: Math.max(14, Number(x.target.value) || 60) } })} /></label>
            <label>Code (optional)<input value={e.winBack.code} placeholder="COMEBACK" onChange={(x) => setE({ ...e, winBack: { ...e.winBack, code: code(x.target.value) } })} /></label>
          </div>
        </div>
        <div className="em-auto">
          <label className="admin-check"><input type="checkbox" checked={e.popup.enabled} onChange={(x) => setE({ ...e, popup: { ...e.popup, enabled: x.target.checked } })} /> <strong>Sign-up pop-up</strong></label>
          <p>Slides up on shop pages, never on the cart or checkout. Shows once, then stays away for two weeks if closed.</p>
          <label>Heading<input value={e.popup.title} maxLength={60} onChange={(x) => setE({ ...e, popup: { ...e.popup, title: x.target.value } })} /></label>
          <label>Line under it<input value={e.popup.text} maxLength={140} onChange={(x) => setE({ ...e, popup: { ...e.popup, text: x.target.value } })} /></label>
          <label>Show after (seconds)<input type="number" min={5} max={120} value={e.popup.delaySeconds} onChange={(x) => setE({ ...e, popup: { ...e.popup, delaySeconds: Math.max(5, Number(x.target.value) || 20) } })} /></label>
        </div>
        <div className="em-auto">
          <strong>Timing</strong>
          <div className="em-pair">
            <label>Send time<select value={e.sendHour} onChange={(x) => setE({ ...e, sendHour: Number(x.target.value) })}>{Array.from({ length: 15 }, (_, i) => i + 7).map((h) => <option key={h} value={h}>{hourLabel(h)}</option>)}</select></label>
            <label>Rest days between emails<input type="number" min={0} max={30} value={e.minDaysBetween} onChange={(x) => setE({ ...e, minDaysBetween: Math.max(0, Number(x.target.value) || 0) })} /></label>
          </div>
          <p>New product news and &quot;we miss you&quot; go out at the send time. Automatic emails skip anyone you emailed in the rest days. Newsletters you send yourself always go.</p>
        </div>
      </div>
      <div className="admin-actions"><button type="button" disabled={busy} onClick={save}>{busy ? "Saving..." : "Save automatic emails"}</button>{msg && <span role="status" className="em-msg">{msg}</span>}</div>
    </section>
  );
}

/** Emails waiting for their time, and the ones already sent from the queue. */
export function ScheduledList({ jobs, productName }: { jobs: EmailJob[]; productName: (id: string) => string }) {
  const [msg, setMsg] = useState("");
  const waiting = jobs.filter((j) => j.status === "scheduled" || j.status === "sending");
  const done = jobs.filter((j) => j.status === "sent" || j.status === "cancelled").slice(0, 10);
  async function cancel(id: string) {
    if (!confirm("Cancel this email? It will not be sent.")) return;
    try { await adminCall("/api/admin/subscribers", "POST", { action: "cancel", id }); reloadTo("subscribers"); } catch (e) { setMsg((e as Error).message); }
  }
  return (
    <section className="admin-card em-card">
      <h2>Scheduled</h2>
      {waiting.length === 0 ? <p className="em-note">Nothing waiting. Schedule a newsletter above or plan one from the season calendar.</p> : (
        <ul className="em-jobs">
          {waiting.map((j) => (
            <li key={j.id}>
              <div><strong>{j.subject}</strong><span>{when(j.sendAt)} · {audienceLabel(j.audience, productName)}{j.kind === "new-product" ? " · automatic" : ""}</span></div>
              {j.status === "scheduled" ? <button type="button" onClick={() => cancel(j.id)}>Cancel</button> : <em>Sending</em>}
            </li>
          ))}
        </ul>
      )}
      {done.length > 0 && (
        <details className="em-done"><summary>Recently sent or cancelled</summary>
          <ul className="em-jobs">{done.map((j) => <li key={j.id}><div><strong>{j.subject}</strong><span>{j.status === "sent" ? `Sent ${when(j.sentAt ?? j.sendAt)} to ${j.sent} of ${j.recipients}` : "Cancelled"}</span></div></li>)}</ul>
        </details>
      )}
      {msg && <p role="status" className="em-msg">{msg}</p>}
    </section>
  );
}

/** Dates worth an email in the next year, with the day to send so deliveries land in time. */
export function SeasonPlanner({ onPlan }: { onPlan: (season: SeasonDate) => void }) {
  const [all, setAll] = useState(false);
  const list = useMemo(() => seasonCalendar(lagosToday()), []);
  const shown = all ? list : list.slice(0, 6);
  return (
    <section className="admin-card em-card">
      <h2>Season calendar</h2>
      <p className="em-note">Coming up in Nigeria. Press Plan to load a ready email for that moment and set it to go on the suggested day. Read it over and change the words before you schedule.</p>
      <ul className="em-seasons">
        {shown.map((s) => (
          <li key={s.id}>
            <div><strong>{s.name}</strong><span>{dayLabel(s.date)} · send {s.sendOn === lagosToday() ? "today" : dayLabel(s.sendOn)}</span>{s.note && <small>{s.note}</small>}</div>
            <button type="button" onClick={() => onPlan(s)}>Plan</button>
          </li>
        ))}
      </ul>
      {list.length > 6 && <button type="button" className="em-more" onClick={() => setAll(!all)}>{all ? "Show fewer" : `Show all ${list.length}`}</button>}
    </section>
  );
}
