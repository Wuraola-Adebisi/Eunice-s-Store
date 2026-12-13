"use client";

import { useMemo, useState } from "react";
import type { Newsletter, NewsletterDraft, Subscriber } from "../../lib/subscribers";
import type { ProductRecord } from "../../lib/cms";
import { adminCall, reloadTo } from "./adminApi";
import { Area, Photo, Text } from "./fields";

type Props = { subscribers: Subscriber[]; newsletters: Newsletter[]; products: ProductRecord[]; supportEmail: string };

const SOURCES: Record<string, string> = { footer: "Footer sign-up", checkout: "Checkout", restock: "Back-in-stock form", admin: "Added by hand", popup: "Pop-up" };
const date = (iso: string | null) => (iso ? new Date(iso).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" }) : "Never");

/** Everyone on the email list: filter them, tick the ones you want, write the email and send. */
export default function SubscribersTab({ subscribers, newsletters, products, supportEmail }: Props) {
  const [filter, setFilter] = useState("subscribed");
  const [search, setSearch] = useState("");
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [draft, setDraft] = useState<NewsletterDraft>({ subject: "", heading: "", body: "", buttonLabel: "", buttonLink: "" });
  const [adding, setAdding] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const productName = (id: string) => products.find((p) => p.id === id)?.name ?? id;
  const restockTags = useMemo(() => [...new Set(subscribers.flatMap((s) => s.tags.filter((t) => t.startsWith("restock:"))))], [subscribers]);
  const counts = { subscribed: subscribers.filter((s) => s.status === "subscribed").length, unsubscribed: subscribers.filter((s) => s.status === "unsubscribed").length };

  const shown = subscribers.filter((s) => {
    if (filter === "unsubscribed") { if (s.status !== "unsubscribed") return false; }
    else if (s.status !== "subscribed") return false;
    if (filter.startsWith("source:") && s.source !== filter.slice(7)) return false;
    if (filter.startsWith("restock:") && !s.tags.includes(filter)) return false;
    const q = search.trim().toLowerCase();
    return !q || s.email.includes(q) || s.name.toLowerCase().includes(q);
  });
  const shownPicked = shown.filter((s) => picked.has(s.id));
  const allShownPicked = shown.length > 0 && shownPicked.length === shown.length;
  const sendable = shownPicked.filter((s) => s.status === "subscribed");

  const toggle = (id: string) => setPicked((current) => { const next = new Set(current); if (next.has(id)) next.delete(id); else next.add(id); return next; });
  const toggleAll = () => setPicked(allShownPicked ? new Set() : new Set(shown.map((s) => s.id)));
  const set = (patch: Partial<NewsletterDraft>) => setDraft((d) => ({ ...d, ...patch }));

  async function run(body: Record<string, unknown>, done: (result: Record<string, number | boolean>) => string, reload = false) {
    setBusy(true); setMsg("");
    try {
      const result = await adminCall("/api/admin/subscribers", "POST", body);
      setMsg(done(result));
      if (reload) window.setTimeout(() => reloadTo("subscribers"), 900);
    } catch (e) { setMsg((e as Error).message); }
    setBusy(false);
  }

  function restockTemplate(tag: string) {
    const id = tag.slice("restock:".length);
    const name = productName(id);
    setDraft({ subject: `${name} is back in stock`, heading: "It is back, {name}.", body: `You asked us to tell you when the ${name} was back. It is in stock now, and the last batch went quickly.\n\nTap below to order yours.`, buttonLabel: "Shop it now", buttonLink: `/shop/${id}` });
    setPicked(new Set(subscribers.filter((s) => s.status === "subscribed" && s.tags.includes(tag)).map((s) => s.id)));
  }

  function exportCsv() {
    const rows = [["Email", "Name", "Joined via", "Lists", "Status", "Joined", "Last emailed"], ...shown.map((s) => [s.email, s.name, SOURCES[s.source] ?? s.source, s.tags.join(" "), s.status, s.createdAt.slice(0, 10), s.lastSentAt?.slice(0, 10) ?? ""])];
    const csv = rows.map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "subscribers.csv";
    link.click();
  }

  return (
    <div className="sub-tab">
      <p>People who joined the email list from the footer, ticked the box at checkout, or asked to hear when a sold-out product is back. Tick the people you want, write the email on the right, send a test to yourself, then send.</p>
      <div className="sub-stats">
        <div><strong>{counts.subscribed}</strong><span>subscribed</span></div>
        <div><strong>{counts.unsubscribed}</strong><span>unsubscribed</span></div>
        <div><strong>{restockTags.length}</strong><span>back-in-stock lists</span></div>
      </div>

      <div className="sub-layout">
        <section className="sub-list">
          <div className="sub-toolbar">
            <select value={filter} onChange={(e) => { setFilter(e.target.value); setPicked(new Set()); }} aria-label="Show">
              <option value="subscribed">Everyone subscribed ({counts.subscribed})</option>
              {Object.entries(SOURCES).map(([key, label]) => <option key={key} value={`source:${key}`}>Joined via: {label}</option>)}
              {restockTags.map((tag) => <option key={tag} value={tag}>Waiting for: {productName(tag.slice(8))}</option>)}
              <option value="unsubscribed">Unsubscribed ({counts.unsubscribed})</option>
            </select>
            <input type="search" placeholder="Search email or name" value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search" />
            <button type="button" onClick={exportCsv} disabled={!shown.length}>Export CSV</button>
          </div>

          {filter.startsWith("restock:") && (
            <p className="sub-hint">These people are waiting for <strong>{productName(filter.slice(8))}</strong>. <button type="button" className="sub-link" onClick={() => restockTemplate(filter)}>Write the back-in-stock email for them</button></p>
          )}

          {shownPicked.length > 0 && (
            <div className="sub-bulk">
              <span>{shownPicked.length} selected</span>
              {filter !== "unsubscribed" && <button type="button" disabled={busy} onClick={() => { if (confirm(`Unsubscribe ${shownPicked.length}? They will stop getting newsletters.`)) void run({ action: "unsubscribe", ids: shownPicked.map((s) => s.id) }, () => "Unsubscribed.", true); }}>Unsubscribe</button>}
              {filter.startsWith("restock:") && <button type="button" disabled={busy} onClick={() => void run({ action: "untag", tag: filter, ids: shownPicked.map((s) => s.id) }, () => "Taken off this waiting list. They stay on the newsletter.", true)}>Take off this waiting list</button>}
              <button type="button" disabled={busy} onClick={() => { if (confirm(`Delete ${shownPicked.length} for good?`)) void run({ action: "delete", ids: shownPicked.map((s) => s.id) }, () => "Deleted.", true); }}>Delete</button>
            </div>
          )}

          {shown.length === 0 ? <p className="sub-empty">No one here yet.</p> : (
            <div className="sub-table-wrap">
              <table className="sub-table">
                <thead><tr>
                  <th><input type="checkbox" checked={allShownPicked} onChange={toggleAll} aria-label="Select everyone shown" /></th>
                  <th>Email</th><th>Joined via</th><th>Joined</th><th>Last emailed</th>
                </tr></thead>
                <tbody>{shown.map((s) => (
                  <tr key={s.id} className={picked.has(s.id) ? "is-picked" : undefined} onClick={(e) => { if ((e.target as HTMLElement).tagName !== "INPUT") toggle(s.id); }}>
                    <td><input type="checkbox" checked={picked.has(s.id)} onChange={() => toggle(s.id)} aria-label={`Select ${s.email}`} /></td>
                    <td><strong>{s.email}</strong>{s.name && <small>{s.name}</small>}{s.tags.map((t) => <em key={t}>Waiting for {productName(t.slice(8))}</em>)}</td>
                    <td>{SOURCES[s.source] ?? s.source}</td>
                    <td>{date(s.createdAt)}</td>
                    <td>{date(s.lastSentAt)}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          )}

          <details className="sub-add">
            <summary>Add people by hand</summary>
            <p>Only add people who agreed to get emails from you, for example on a sign-up sheet. Paste emails separated by commas or new lines. Anyone who unsubscribed stays unsubscribed.</p>
            <textarea rows={4} value={adding} onChange={(e) => setAdding(e.target.value)} placeholder={"ada@example.com\nseyi@example.com"} />
            <button type="button" disabled={busy || !adding.trim()} onClick={() => void run({ action: "add", emails: adding }, (r) => `Added ${r.added}.${r.skipped ? ` ${r.skipped} skipped (not valid).` : ""}`, true)}>Add to the list</button>
          </details>
        </section>

        <section className="sub-compose">
          <h2>Write the email</h2>
          <Text label="Subject" wide value={draft.subject} onChange={(v) => set({ subject: v })} placeholder="New in: the Glow lamp in amber" />
          <Text label="Heading (optional)" wide value={draft.heading} onChange={(v) => set({ heading: v })} placeholder="Hi {name}, something new." />
          <Area label="Message" rows={8} value={draft.body} onChange={(v) => set({ body: v })} hint="Leave a blank line between paragraphs. {name} becomes each person's first name" />
          <Photo label="Picture (optional)" value={draft.image} onChange={(url) => set({ image: url })} onRemove={() => set({ image: undefined })} />
          <Text label="Button words (optional)" value={draft.buttonLabel} onChange={(v) => set({ buttonLabel: v })} placeholder="Shop now" />
          <Text label="Button link" value={draft.buttonLink} onChange={(v) => set({ buttonLink: v })} placeholder="/shop/glow-table-lamp" />
          <p className="sub-footnote">Every email has an unsubscribe link at the bottom, added for you.</p>
          <div className="sub-send">
            <button type="button" disabled={busy} onClick={() => void run({ action: "test", draft }, (r) => (r.ok ? `Test sent to ${supportEmail}.` : "The test did not send. Check that RESEND_API_KEY and EMAIL_FROM are set in Cloudflare."))}>Send a test to {supportEmail}</button>
            <button type="button" className="is-primary" disabled={busy || !sendable.length} onClick={() => { if (confirm(`Send "${draft.subject}" to ${sendable.length} ${sendable.length === 1 ? "person" : "people"}?`)) void run({ action: "send", ids: sendable.map((s) => s.id), draft }, (r) => `Sent to ${r.sent} of ${r.recipients}.${r.failed ? ` ${r.failed} failed, check the email settings.` : ""}`, true); }}>
              {sendable.length ? `Send to ${sendable.length} selected` : "Tick people to send"}
            </button>
          </div>
          {msg && <p className="sub-msg" role="status">{msg}</p>}

          {newsletters.length > 0 && (
            <div className="sub-history">
              <h3>Sent before</h3>
              <ul>{newsletters.map((n) => <li key={n.id}><strong>{n.subject}</strong><span>{date(n.createdAt)} · sent to {n.sent} of {n.recipients}{n.failed ? ` · ${n.failed} failed` : ""}</span></li>)}</ul>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
