"use client";
/* eslint-disable @next/next/no-img-element */

import { useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, ImagePlus, Plus, Trash2, Upload } from "lucide-react";

/** Sends an image to storage and returns its address on the site, for example /media/abc.jpg. */
async function uploadImage(file: File, moving = false): Promise<string> {
  const form = new FormData();
  form.set("file", file);
  const response = await fetch(moving ? "/api/admin/upload?moving=1" : "/api/admin/upload", { method: "POST", body: form });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error || "Upload failed");
  return result.url as string;
}

export function Field({ label, hint, wide, children }: { label: string; hint?: string; wide?: boolean; children: ReactNode }) {
  return (
    <label className={wide ? "ed-field ed-wide" : "ed-field"}>
      <span className="ed-label">{label}</span>
      {children}
      {hint && <span className="ed-hint">{hint}</span>}
    </label>
  );
}

export function Text({ label, value, onChange, hint, wide, placeholder, max }: { label: string; value: string | undefined; onChange: (v: string) => void; hint?: string; wide?: boolean; placeholder?: string; max?: number }) {
  return <Field label={label} hint={hint} wide={wide}><input value={value ?? ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} maxLength={max} /></Field>;
}

export function Area({ label, value, onChange, hint, rows = 4, placeholder }: { label: string; value: string | undefined; onChange: (v: string) => void; hint?: string; rows?: number; placeholder?: string }) {
  return <Field label={label} hint={hint} wide><textarea rows={rows} value={value ?? ""} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} /></Field>;
}

/** The person types naira. It is stored as kobo (1 naira = 100 kobo). */
export function Naira({ label, kobo, onChange, hint, optional }: { label: string; kobo: number | undefined; onChange: (kobo: number | undefined) => void; hint?: string; optional?: boolean }) {
  return (
    <Field label={label} hint={hint}>
      <span className="ed-money"><b>₦</b><input type="number" min={0} step="any" value={kobo === undefined ? "" : kobo / 100} onChange={(e) => onChange(e.target.value === "" ? (optional ? undefined : 0) : Math.max(0, Math.round(Number(e.target.value) * 100)))} /></span>
    </Field>
  );
}

export function Num({ label, value, onChange, hint }: { label: string; value: number | undefined; onChange: (v: number | undefined) => void; hint?: string }) {
  return <Field label={label} hint={hint}><input type="number" min={0} value={value ?? ""} onChange={(e) => onChange(e.target.value === "" ? undefined : Math.max(0, Math.floor(Number(e.target.value))))} /></Field>;
}

export function Check({ label, checked, onChange }: { label: string; checked: boolean | undefined; onChange: (v: boolean) => void }) {
  return <label className="ed-check"><input type="checkbox" checked={!!checked} onChange={(e) => onChange(e.target.checked)} /> {label}</label>;
}

/** A comma separated list such as "Cream, Amber". It is saved when you click away, so typing commas feels normal. */
export function Csv({ label, values, onChange, hint }: { label: string; values: string[]; onChange: (v: string[]) => void; hint?: string }) {
  const [text, setText] = useState(values.join(", "));
  return <Field label={label} hint={hint} wide><input value={text} onChange={(e) => setText(e.target.value)} onBlur={() => onChange(text.split(",").map((s) => s.trim()).filter(Boolean))} /></Field>;
}

/** A photo with a preview, a Replace button and optional Remove. */
export function Photo({ label, value, onChange, onRemove, hint }: { label: string; value: string | undefined; onChange: (url: string) => void; onRemove?: () => void; hint?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function pick(file?: File) {
    if (!file) return;
    setBusy(true); setError("");
    try { onChange(await uploadImage(file)); } catch (e) { setError((e as Error).message); }
    setBusy(false);
    if (input.current) input.current.value = "";
  }
  return (
    <div className="ed-photo">
      <div className="ed-thumb">{value ? <img src={value} alt="" /> : <ImagePlus size={28} aria-hidden="true" />}</div>
      <div className="ed-photo-side">
        <span className="ed-label">{label}</span>
        {hint && <span className="ed-hint">{hint}</span>}
        <div className="ed-row">
          <button type="button" className="ed-btn" onClick={() => input.current?.click()} disabled={busy}><Upload size={16} aria-hidden="true" /> {busy ? "Uploading..." : value ? "Replace photo" : "Upload photo"}</button>
          {onRemove && value && <button type="button" className="ed-btn ed-danger" onClick={onRemove}><Trash2 size={16} aria-hidden="true" /> Remove</button>}
        </div>
        <input ref={input} type="file" accept="image/*" hidden onChange={(e) => pick(e.target.files?.[0])} />
        {error && <span className="ed-error" role="alert">{error}</span>}
      </div>
    </div>
  );
}

const looksLikeVideo = (url: string) => /\/video\/upload\//.test(url) || /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(url);

/**
 * A picture, GIF or short video: upload one, or paste a link (for example from Cloudinary).
 * Videos are previewed playing, silently, the way they show on the page.
 */
export function MediaPicker({ label, value, onChange, hint }: { label: string; value: string | undefined; onChange: (url: string) => void; hint?: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function pick(file?: File) {
    if (!file) return;
    setBusy(true); setError("");
    try { onChange(await uploadImage(file, true)); } catch (e) { setError((e as Error).message); }
    setBusy(false);
    if (input.current) input.current.value = "";
  }
  return (
    <div className="ed-photo">
      <div className="ed-thumb">
        {!value ? <ImagePlus size={28} aria-hidden="true" /> : looksLikeVideo(value) ? <video src={value} muted loop playsInline autoPlay preload="metadata" /> : <img src={value} alt="" />}
      </div>
      <div className="ed-photo-side">
        <span className="ed-label">{label}</span>
        {hint && <span className="ed-hint">{hint}</span>}
        <div className="ed-row">
          <button type="button" className="ed-btn" onClick={() => input.current?.click()} disabled={busy}><Upload size={16} aria-hidden="true" /> {busy ? "Uploading..." : value ? "Replace" : "Upload picture or video"}</button>
          {value && <button type="button" className="ed-btn ed-danger" onClick={() => onChange("")}><Trash2 size={16} aria-hidden="true" /> Remove</button>}
        </div>
        <input className="ed-input" value={value ?? ""} onChange={(e) => onChange(e.target.value.trim())} placeholder="Or paste a link: https://res.cloudinary.com/..." aria-label={`${label} link`} />
        <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/quicktime,video/webm" hidden onChange={(e) => pick(e.target.files?.[0])} />
        {error && <span className="ed-error" role="alert">{error}</span>}
      </div>
    </div>
  );
}

/** A list you can add to, reorder and delete from. */
export function List<T>({ label, hint, items, onChange, blank, addLabel, render, max }: { label: string; hint?: string; items: T[]; onChange: (items: T[]) => void; blank: () => T; addLabel: string; render: (item: T, set: (next: T) => void, index: number) => ReactNode; max?: number }) {
  const move = (i: number, d: -1 | 1) => { const next = [...items]; const j = i + d; if (j < 0 || j >= next.length) return; [next[i], next[j]] = [next[j], next[i]]; onChange(next); };
  return (
    <div className="ed-list ed-wide">
      <div className="ed-list-head"><span className="ed-label">{label}</span>{hint && <span className="ed-hint">{hint}</span>}</div>
      {items.length === 0 && <p className="ed-empty">Nothing here yet.</p>}
      {items.map((item, i) => (
        <div className="ed-item" key={i}>
          <div className="ed-item-body">{render(item, (next) => onChange(items.map((x, k) => (k === i ? next : x))), i)}</div>
          <div className="ed-item-tools">
            <button type="button" className="ed-icon" aria-label="Move up" onClick={() => move(i, -1)} disabled={i === 0}><ArrowUp size={16} /></button>
            <button type="button" className="ed-icon" aria-label="Move down" onClick={() => move(i, 1)} disabled={i === items.length - 1}><ArrowDown size={16} /></button>
            <button type="button" className="ed-icon ed-danger" aria-label="Delete" onClick={() => onChange(items.filter((_, k) => k !== i))}><Trash2 size={16} /></button>
          </div>
        </div>
      ))}
      {(!max || items.length < max) && <button type="button" className="ed-btn" onClick={() => onChange([...items, blank()])}><Plus size={16} aria-hidden="true" /> {addLabel}</button>}
    </div>
  );
}

export function Section({ title, hint, open, children }: { title: string; hint?: string; open?: boolean; children: ReactNode }) {
  return (
    <details className="ed-section" open={open}>
      <summary><span>{title}</span>{hint && <small>{hint}</small>}</summary>
      <div className="ed-grid">{children}</div>
    </details>
  );
}
