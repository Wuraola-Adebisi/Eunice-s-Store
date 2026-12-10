"use client";

import { useState } from "react";
import { Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import { isPageSlug, type PageMenu, type PageRecord } from "../../lib/page-types";
import { Area, Check, Field, Text } from "./fields";
import { adminCall, reloadTo, slugify } from "./adminApi";

const MENUS: { value: PageMenu; label: string }[] = [
  { value: "none", label: "Not linked (only people with the address)" },
  { value: "help", label: "Help menu and footer, Customer care" },
  { value: "policy", label: "Footer, Policies" },
];

const blank = (): PageRecord => ({ slug: "", title: "", eyebrow: "", heading: "", intro: "", body: "", published: false, menu: "none", description: "" });

export default function PagesTab({ pages }: { pages: PageRecord[] }) {
  const [list, setList] = useState(pages);
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [draft, setDraft] = useState<PageRecord | null>(null);
  const [fresh, setFresh] = useState(false);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function persist(next: PageRecord[], done: string) {
    setBusy(true); setMsg("");
    try { await adminCall("/api/admin/content", "PUT", { key: "pages", value: { pages: next } }); setList(next); setMsg(done); return true; }
    catch (e) { setMsg((e as Error).message); return false; }
    finally { setBusy(false); }
  }

  const start = (page: PageRecord, isNew = false) => { setDraft(structuredClone(page)); setOpenSlug(page.slug); setFresh(isNew); setMsg(""); };
  const set = (patch: Partial<PageRecord>) => setDraft((d) => (d ? { ...d, ...patch } : d));

  async function save() {
    if (!draft) return;
    if (!draft.title.trim()) return setMsg("Give the page a title.");
    if (!isPageSlug(draft.slug)) return setMsg("The address needs lowercase letters, numbers and dashes, and cannot be one the store already uses.");
    if (fresh && list.some((p) => p.slug === draft.slug)) return setMsg("A page with that address already exists.");
    const next = fresh ? [...list, draft] : list.map((p) => (p.slug === openSlug ? draft : p));
    if (await persist(next, "Saved. The live page is updated.")) { setOpenSlug(draft.slug); setFresh(false); }
  }

  async function toggle(page: PageRecord) {
    await persist(list.map((p) => (p.slug === page.slug ? { ...p, published: !p.published } : p)), page.published ? "Page hidden." : "Page published.");
    if (draft?.slug === page.slug) set({ published: !page.published });
  }

  async function remove(page: PageRecord) {
    if (!window.confirm(`Delete "${page.title}" for good? Unpublish it instead if you may want it back.`)) return;
    if (await persist(list.filter((p) => p.slug !== page.slug), "Page deleted.")) { setDraft(null); setOpenSlug(null); }
  }

  return (
    <section className="ed-pages">
      <p className="ed-intro">Policy and information pages, and any new page you want. Unpublished pages show a not found message to visitors. The shop pages, FAQs and tracking are built in and do not appear here.</p>
      {msg && <p role="status" className="ed-msg">{msg}</p>}
      <ul className="ed-rows">
        {list.map((page) => (
          <li key={page.slug} className="ed-row-card">
            <div className="ed-row-main"><strong>{page.title}</strong><small>/{page.slug} · {page.published ? "Live" : "Hidden"}</small></div>
            <div className="ed-item-tools">
              <button type="button" className="ed-btn" disabled={busy} onClick={() => toggle(page)}>{page.published ? <><EyeOff size={16} aria-hidden="true" /> Unpublish</> : <><Eye size={16} aria-hidden="true" /> Publish</>}</button>
              <button type="button" className="ed-btn" onClick={() => start(page)}>Edit</button>
              <button type="button" className="ed-icon ed-danger" aria-label={`Delete ${page.title}`} disabled={busy} onClick={() => remove(page)}><Trash2 size={16} /></button>
            </div>
          </li>
        ))}
      </ul>
      <button type="button" className="ed-btn" onClick={() => start(blank(), true)}><Plus size={16} aria-hidden="true" /> New page</button>

      {draft && (
        <div className="ed-new">
          <h2>{fresh ? "New page" : `Edit: ${draft.title}`}</h2>
          <div className="ed-grid">
            <Text label="Title" value={draft.title} onChange={(v) => set(fresh ? { title: v, heading: draft.heading || v, slug: draft.slug && draft.slug !== slugify(draft.title) ? draft.slug : slugify(v) } : { title: v })} hint="Shown in the browser tab and in menus" />
            <Text label="Web address" value={draft.slug} onChange={(v) => set({ slug: slugify(v) })} hint={fresh ? `The page will live at /${draft.slug || "your-page"}` : "Changing this breaks old links to the page"} />
            <Text label="Small line above the heading (optional)" value={draft.eyebrow} onChange={(v) => set({ eyebrow: v })} />
            <Text label="Heading" value={draft.heading} onChange={(v) => set({ heading: v })} />
            <Area label="Short intro under the heading (optional)" value={draft.intro} onChange={(v) => set({ intro: v })} rows={2} />
            <Area label="Page text" value={draft.body} onChange={(v) => set({ body: v })} rows={16}
              hint="Start a heading with ## . Start list lines with - or 1. . Make a link like [text](/shop). Use **bold**. Leave a blank line between paragraphs. Placeholders that fill themselves in: {brand}, {supportEmail}, {returnDays}, {whatsappLink}." />
            <Area label="Description for Google (optional)" value={draft.description} onChange={(v) => set({ description: v })} rows={2} hint="One or two sentences" />
            <Field label="Where it is linked">
              <select value={draft.menu} onChange={(e) => set({ menu: e.target.value as PageMenu })}>{MENUS.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}</select>
            </Field>
            <Check label="Published (visible to everyone)" checked={draft.published} onChange={(v) => set({ published: v })} />
          </div>
          <div className="ed-row">
            <button type="button" className="ed-btn ed-primary" disabled={busy} onClick={save}>{busy ? "Saving..." : "Save page"}</button>
            {!fresh && <a className="ed-btn" href={`/${draft.slug}`} target="_blank" rel="noopener">Open live page</a>}
            <button type="button" className="ed-btn" onClick={() => { setDraft(null); setOpenSlug(null); }}>Close</button>
            {!fresh && <button type="button" className="ed-btn" onClick={() => reloadTo("pages")}>Reload list</button>}
          </div>
        </div>
      )}
    </section>
  );
}
