"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import type { Promo } from "../../lib/promo";
import { adminCall } from "./adminApi";
import { Area, Check, Field, MediaPicker, Section, Text } from "./fields";

const THEMES: [Promo["theme"], string][] = [["brand", "Brand blue"], ["accent", "Lime"], ["deep", "Deep navy"]];

/** The big offer banner near the top of the homepage. One offer at a time, with an optional end time and countdown. */
export default function PromoTab({ promo }: { promo: Promo }) {
  const [draft, setDraft] = useState(promo);
  const [saved, setSaved] = useState(() => JSON.stringify(promo));
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const set = (next: Partial<Promo>) => setDraft((d) => ({ ...d, ...next }));
  const dirty = JSON.stringify(draft) !== saved;

  async function save() {
    setBusy(true); setMsg("");
    try {
      const value = { ...draft, title: draft.title.trim(), link: draft.link.trim(), media: draft.media.trim() };
      await adminCall("/api/admin/content", "PUT", { key: "promo", value });
      setSaved(JSON.stringify(draft)); setMsg("Saved. The homepage updates right away.");
    } catch (e) { setMsg((e as Error).message); }
    setBusy(false);
  }

  return (
    <article className="ed-product">
      <p className="ed-intro">The big banner under the homepage headline. Use it for your main offer or news. Keep it to one message: a short headline, one line and one button.</p>
      <div className="ed-bar">
        <a className="ed-btn" href="/" target="_blank" rel="noopener"><ExternalLink size={16} aria-hidden="true" /> Open homepage</a>
        <button type="button" className="ed-btn ed-primary" onClick={save} disabled={busy || !dirty}>{busy ? "Saving..." : "Save changes"}</button>
        {msg && <span role="status" className="ed-msg">{msg}</span>}
      </div>
      <Section title="The offer" hint="What it says and where the button goes" open>
        <div className="ed-checks ed-wide">
          <Check label="Show the banner" checked={draft.enabled} onChange={(v) => set({ enabled: v })} />
          <Check label="Also show it at the top of the shop page" checked={draft.onShop} onChange={(v) => set({ onShop: v })} />
        </div>
        <Text label="Small line above (optional)" value={draft.eyebrow} onChange={(v) => set({ eyebrow: v })} placeholder="This weekend only" max={40} />
        <Text label="Headline" value={draft.title} onChange={(v) => set({ title: v })} placeholder="Free delivery on every order" max={70} />
        <Area label="One line under it" rows={2} value={draft.text} onChange={(v) => set({ text: v })} />
        <Text label="Button" value={draft.button} onChange={(v) => set({ button: v })} placeholder="Find yours" max={30} />
        <Text label="Button goes to" value={draft.link} onChange={(v) => set({ link: v })} placeholder="/shop or /shop/lug-sole-mules" hint="A page on this site, like /shop, or a full link" />
        <Field label="Colours"><select value={draft.theme} onChange={(e) => set({ theme: e.target.value as Promo["theme"] })}>{THEMES.map(([v, label]) => <option key={v} value={v}>{label}</option>)}</select></Field>
      </Section>
      <Section title="Picture or video" hint="Optional. Without one, the banner shows a colour shape" open>
        <MediaPicker label="Picture, GIF or video" value={draft.media} onChange={(v) => set({ media: v })} hint="Square works best (1600 x 1600). Videos play silently on a loop" />
        <Field label="How to show it"><select value={draft.fit} onChange={(e) => set({ fit: e.target.value as Promo["fit"] })}><option value="fill">Fill the frame (photos and clips)</option><option value="whole">Show the whole picture (designed graphics with words)</option></select></Field>
      </Section>
      <Section title="End time" hint="Optional. The banner hides itself when the offer ends" open>
        <Field label="Offer ends (Lagos time)"><input type="datetime-local" value={draft.endsAt} onChange={(e) => set({ endsAt: e.target.value })} /></Field>
        <div className="ed-checks"><Check label="Show a countdown" checked={draft.countdown} onChange={(v) => set({ countdown: v })} /></div>
        <p className="ed-hint ed-wide">A countdown only works when it is true. If the offer will run again next week, leave the end time empty.</p>
      </Section>
    </article>
  );
}
