"use client";

import { useEffect, useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import type { ProductRecord } from "../../lib/cms";
import { packList, packsFromLegacy } from "../../lib/offers";
import { perksAt } from "../../lib/pricing";
import { formatPrice, type PackOffer } from "../../lib/products";
import PalettePicker from "./PalettePicker";
import { Area, Check, Csv, Field, List, MediaPicker, Naira, Num, Photo, Section, Text } from "./fields";
import { MEDIA_SLOTS, type MediaSlot, type PageBanner } from "../../lib/landing-content";

type Landing = ProductRecord["landing"];
type Icon = Landing["benefits"][number]["icon"];
const ICONS: [Icon, string][] = [["palette", "Palette"], ["footprints", "Footprints"], ["eye", "Eye"], ["heart", "Heart"], ["truck", "Delivery truck"], ["shield", "Shield"], ["sun", "Sun"], ["layers", "Layers"]];
const SLOT_NAMES: Record<MediaSlot, [string, string]> = {
  features: ["What you get", "Beside the icon circles"],
  how: ["How it works", "Beside the numbered steps"],
  different: ["What makes it different", "Under the heading, beside the reason cards"],
  know: ["How to order", "Beside the ordering steps"],
  faq: ["Questions and answers", "Beside the questions. Stays in view while people scroll on a computer"],
  promise: ["Return promise", "A small round picture by the return days badge. Best for a photo or a short loop"],
  chat: ["Chat with us", "A small round picture by the WhatsApp icon. Best for a photo or a short loop"],
};
const BANNER_PLACES: [string, string][] = [["buy", "Right under the buy box"], ["details", "After Up close"], ["reviews", "After Reviews"], ["different", "After What makes it different"], ["features", "After What you get"], ["how", "After How it works"], ["offers", "After Packs"], ["trust", "After Why you can trust us"], ["promise", "After Return promise"], ["know", "After How to order"], ["faq", "After Questions and answers"], ["chat", "After Chat with us"]];
const ARTS: [Landing["art"], string][] = [["cushion", "Cushion"], ["shoe", "Sneaker"], ["mule", "Mule"], ["lamp", "Lamp"]];

/** Removes empty rows and empty optional fields before saving. */
function cleaned(draft: ProductRecord): ProductRecord {
  const d = structuredClone(draft);
  const l = d.landing;
  const keep = (s: string | undefined) => !!s?.trim();
  d.name = d.name.trim();
  d.galleryImages = (d.galleryImages ?? []).filter(keep);
  d.videos = (d.videos ?? []).map((v) => v.trim()).filter((v) => /^https:\/\//.test(v));
  if (!d.videos.length) delete d.videos;
  if (!d.compareAtPriceKobo) delete d.compareAtPriceKobo;
  if (!d.badge?.trim()) delete d.badge;
  if (Array.isArray(d.packs)) {
    // Packs replace the older "buy this many" fields, so those are dropped once packs are saved.
    d.packs = packList(d) ?? [];
    delete d.bundleMinUnits; delete d.bundleSaveKobo; delete d.giftMinUnits; delete d.freeDeliveryMinUnits;
  } else {
    if (!d.bundleMinUnits || !d.bundleSaveKobo) { delete d.bundleMinUnits; delete d.bundleSaveKobo; }
    if (!d.giftMinUnits) delete d.giftMinUnits;
  }
  if (!d.soldCount) delete d.soldCount;
  if (d.stock === undefined) delete d.stock;
  if (d.lowStockAt === undefined) delete d.lowStockAt;
  if (!d.freeUnitEvery) delete d.freeUnitEvery;
  if (l.media) {
    for (const slot of MEDIA_SLOTS) {
      const m = l.media[slot];
      if (!m?.src?.trim()) { delete l.media[slot]; continue; }
      m.src = m.src.trim();
      if (!m.alt?.trim()) delete m.alt;
      if (m.fit !== "whole") delete m.fit;
    }
    if (!Object.keys(l.media).length) delete l.media;
  }
  if (l.banners) {
    l.banners = l.banners.filter((b) => keep(b.src)).map((b) => {
      const out: PageBanner = { ...b, src: b.src.trim() };
      if (!out.phoneSrc?.trim()) delete out.phoneSrc;
      if (!out.alt?.trim()) delete out.alt;
      if (out.link !== "buy") delete out.link;
      return out;
    });
    if (!l.banners.length) delete l.banners;
  }
  if (l.seo) { if (!l.seo.title?.trim()) delete l.seo.title; if (!l.seo.description?.trim()) delete l.seo.description; if (!l.seo.title && !l.seo.description) delete l.seo; }
  l.highlights = l.highlights.filter(keep);
  l.strip = (l.strip ?? []).filter(keep);
  l.options = l.options.filter((o) => keep(o.name) && o.values.length);
  if (!l.gift?.name?.trim()) delete l.gift; else if (!l.gift.image) delete l.gift.image;
  l.benefits = l.benefits.filter((b) => keep(b.title));
  if (l.about) {
    const a = l.about;
    a.body = (a.body ?? "").trim();
    a.details = (a.details ?? []).map((x) => x.trim()).filter(Boolean);
    a.care = (a.care ?? []).map((x) => x.trim()).filter(Boolean);
    if (!a.note?.trim()) delete a.note;
    if (!a.fit?.trim()) delete a.fit;
    if (!a.details.length) delete a.details;
    if (!a.care.length) delete a.care;
    if (!a.body && !a.note && !a.fit && !a.details && !a.care) delete l.about;
  }
  l.steps = l.steps.filter((s) => keep(s.title));
  l.reviews = l.reviews.filter((r) => keep(r.name) && keep(r.body)).map((r) => {
    const photos = (r.photos ?? []).filter(keep);
    const out: Landing["reviews"][number] = { ...r, photos };
    if (!photos.length) delete out.photos;
    return out;
  });
  l.faqs = l.faqs.filter(([q, a]) => keep(q) && keep(a));
  if (l.specs) l.specs = l.specs.filter(([k, v]) => keep(k) && keep(v));
  if (!l.story.image) delete l.story.image;
  if (l.statement && !l.statement.text.trim()) delete l.statement;
  if (l.intro) { l.intro.lines = l.intro.lines.filter(keep); if (!keep(l.intro.title)) delete l.intro; }
  if (l.problem) { l.problem.points = l.problem.points.filter((p) => keep(p.title)); if (!keep(l.problem.title) || !l.problem.points.length) delete l.problem; }
  if (l.different) { l.different.points = l.different.points.filter((p) => keep(p.title)); if (!keep(l.different.title) || !l.different.points.length) delete l.different; }
  if (l.callouts) { l.callouts.items = l.callouts.items.filter((p) => keep(p.title)); if (!l.callouts.items.length) delete l.callouts; }
  return d;
}

export default function ProductEditor({ product }: { product: ProductRecord }) {
  const [saved, setSaved] = useState(() => JSON.stringify(product));
  // The count this page last loaded or saved. Sales made since then are kept unless you change the number.
  const [stockWas, setStockWas] = useState(product.stock ?? null);
  const [draft, setDraft] = useState<ProductRecord>(() => structuredClone(product));
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const dirty = useMemo(() => JSON.stringify(draft) !== saved, [draft, saved]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const edit = (fn: (d: ProductRecord) => void) => { setMsg(""); setDraft((current) => { const next = structuredClone(current); fn(next); return next; }); };
  const L = (fn: (l: Landing) => void) => edit((d) => fn(d.landing));
  const about = draft.landing.about ?? { body: "" };
  const A = (fn: (x: NonNullable<Landing["about"]>) => void) => L((x) => { x.about = x.about ?? { body: "" }; fn(x.about); });
  // Products saved before packs existed show their old offers as packs, and are switched over when saved.
  const packs = draft.packs ?? packsFromLegacy(draft);

  async function save() {
    if (!draft.name.trim()) return setMsg("Give the product a name first.");
    if (!(draft.priceKobo > 0)) return setMsg("Enter a price above zero.");
    if (draft.published !== false && !draft.image) return setMsg("Add a main photo before publishing, or untick Published.");
    if (draft.packs) {
      const sizes = draft.packs.map((pack) => pack.units);
      if (sizes.some((units) => !(units >= 1))) return setMsg("Every pack needs at least 1 piece.");
      if (new Set(sizes).size !== sizes.length) return setMsg("Two packs have the same number of pieces. Give each pack a different size.");
      if (draft.packs.some((pack) => pack.gift) && !draft.landing.gift?.name?.trim()) return setMsg("A pack includes the free gift, so give the gift a name.");
    }
    setBusy(true);
    try {
      const value = cleaned(draft);
      const response = await fetch("/api/admin/content", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key: `product:${draft.id}`, value, stockWas }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Could not save.");
      if (typeof result.stock === "number") value.stock = result.stock; else delete value.stock;
      setStockWas(value.stock ?? null);
      setDraft(value); setSaved(JSON.stringify(value)); setMsg("Saved. The live page is updated.");
    } catch (e) { setMsg((e as Error).message); }
    setBusy(false);
  }

  const l = draft.landing;
  const different = l.different ?? { title: "", intro: "", points: [] };
  const callouts = l.callouts ?? { title: "", subtitle: "", items: [] };

  return (
    <article className="ed-product">
      {dirty && <header className="ed-title"><em className="ed-dirty">Unsaved changes</em></header>}
      <div className="ed-bar">
        {draft.published === false ? <em className="ed-hint">Hidden: not visible to shoppers until published</em> : <a className="ed-btn" href={`/shop/${draft.id}`} target="_blank" rel="noopener"><ExternalLink size={16} aria-hidden="true" /> Open live page</a>}
        <button type="button" className="ed-btn ed-primary" onClick={save} disabled={busy || !dirty}>{busy ? "Saving..." : "Save changes"}</button>
        {msg && <span role="status" className="ed-msg">{msg}</span>}
      </div>

      <Section title="The basics" hint="Name, price and what shows on cards" open>
        <Text label="Product name" value={draft.name} onChange={(v) => edit((d) => { d.name = v; })} />
        <Text label="Category" value={draft.category} onChange={(v) => edit((d) => { d.category = v; })} hint="For example Kitchen or Lamps" />
        <Text label="Tagline" value={draft.tagline} onChange={(v) => edit((d) => { d.tagline = v; })} hint="One short line shown on product cards" wide />
        <Area label="Short description" value={draft.description} onChange={(v) => edit((d) => { d.description = v; })} rows={3} hint="Used for search results and sharing" />
        <Naira label="Price" kobo={draft.priceKobo} onChange={(v) => edit((d) => { d.priceKobo = v ?? 0; })} />
        <Naira label="Old price (optional)" kobo={draft.compareAtPriceKobo} optional onChange={(v) => edit((d) => { d.compareAtPriceKobo = v; })} hint="Shows as a crossed-out price when higher than the price" />
        <Field label="Availability"><select value={draft.availability ?? "inStock"} onChange={(e) => edit((d) => { d.availability = e.target.value as ProductRecord["availability"]; })}><option value="inStock">In stock</option><option value="outOfStock">Sold out</option><option value="comingSoon">Coming soon</option></select></Field>
        <Num label="Units in stock (optional)" value={draft.stock} onChange={(v) => edit((d) => { d.stock = v; })} hint="Leave empty to not count stock. Each paid order takes units off, and at 0 the product shows as sold out. Restocks are easier in Stock, which keeps a record" />
        <Num label="Email me when stock drops to" value={draft.lowStockAt} onChange={(v) => edit((d) => { d.lowStockAt = v; })} hint="Empty means 5. Only used when stock is counted" />
        <Field label="Little drawing on cards"><select value={l.art} onChange={(e) => L((x) => { x.art = e.target.value as Landing["art"]; })}>{ARTS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></Field>
        <Text label="Card badge (optional)" value={draft.badge} onChange={(v) => edit((d) => { d.badge = v; })} hint="For example New or Limited" max={20} />
        <div className="ed-checks ed-wide"><Check label="Published (visible and buyable)" checked={draft.published !== false} onChange={(v) => edit((d) => { d.published = v; })} /><Check label="Featured on the homepage" checked={draft.isFeatured} onChange={(v) => edit((d) => { d.isFeatured = v; })} /><Check label="Mark as new" checked={draft.isNew} onChange={(v) => edit((d) => { d.isNew = v; })} /><Check label="Mark as bestseller" checked={draft.isBestseller} onChange={(v) => edit((d) => { d.isBestseller = v; })} /></div>
      </Section>

      <Section title="Photos" hint="The first photo is the main one. Upload, replace, reorder">
        <Photo label="Main photo" value={draft.image} onChange={(url) => edit((d) => { d.image = url; })} />
        <Text label="Describe the main photo" value={draft.imageAlt} onChange={(v) => edit((d) => { d.imageAlt = v; })} hint="Read aloud for people who cannot see it, and used by Google" wide />
        <List<string> label="More photos" items={draft.galleryImages ?? []} onChange={(items) => edit((d) => { d.galleryImages = items; })} blank={() => ""} addLabel="Add a photo slot" max={10}
          render={(url, set) => <Photo label="Photo" value={url} onChange={set} onRemove={() => set("")} />} />
        <List<string> label="Videos (links)" hint="Paste a video link, for example from Cloudinary. Videos play muted in the photo gallery and the close-up row" items={draft.videos ?? []} onChange={(items) => edit((d) => { d.videos = items; })} blank={() => ""} addLabel="Add a video link" max={4}
          render={(v, set) => <input className="ed-input" value={v} onChange={(e) => set(e.target.value)} placeholder="https://res.cloudinary.com/.../video/upload/....mp4" />} />
      </Section>

      <Section title="Page colours" hint="Pick the colours this product's page uses. The rest of the shop stays as it is">
        <PalettePicker value={draft.palette} onChange={(id) => edit((d) => { d.palette = id === "default" ? undefined : id; })} />
      </Section>
      <Section title="Section pictures and videos" hint="Swap the product photo in any section for your own picture, GIF or short video">
        <p className="ed-hint ed-wide">Sections left empty use the product photos in turn. Upload JPG, PNG, WebP or GIF up to 8 MB, or MP4, MOV or WebM video up to 30 MB. Videos play silently on a loop, only while on screen. For designed graphics with words on them, pick Show the whole picture so nothing gets cut off. 4:5 portrait (1600 x 2000) fits best.</p>
        {MEDIA_SLOTS.map((slot) => {
          const m = l.media?.[slot];
          const set = (next: Partial<NonNullable<typeof m>>) => L((x) => { x.media = { ...(x.media ?? {}), [slot]: { src: "", ...(x.media?.[slot] ?? {}), ...next } }; });
          return (
            <div key={slot} className="ed-media-slot ed-wide">
              <MediaPicker label={SLOT_NAMES[slot][0]} hint={SLOT_NAMES[slot][1]} value={m?.src} onChange={(src) => set({ src })} />
              {m?.src && <div className="ed-media-opts">
                <Field label="How to show it"><select value={m.fit ?? "fill"} onChange={(e) => set({ fit: e.target.value as "fill" | "whole" })}><option value="fill">Fill the frame (good for photos and clips)</option><option value="whole">Show the whole picture (designed graphics with words)</option></select></Field>
                <Text label="Describe it" value={m.alt} onChange={(v) => set({ alt: v })} hint="Read aloud for people who cannot see it. If it has words on it, type them here" />
              </div>}
            </div>
          );
        })}
      </Section>
      <Section title="Designed banners" hint="Full width graphics or videos between sections, shown whole">
        <List<PageBanner> label="Banners" hint="Good for offers, delivery promises or a styled shot with words. A wide banner gets small on phones, so add a tall phone version where you can (1080 x 1350 works well)" items={l.banners ?? []} onChange={(items) => L((x) => { x.banners = items; })} blank={() => ({ src: "", after: "reviews" })} addLabel="Add a banner" max={6}
          render={(b, set) => <>
            <MediaPicker label="Banner" value={b.src} onChange={(src) => set({ ...b, src })} hint="Computer and tablet, or every screen if you skip the phone version" />
            <MediaPicker label="Phone version (optional)" value={b.phoneSrc} onChange={(phoneSrc) => set({ ...b, phoneSrc })} hint="Shown on phones instead" />
            <Field label="Where it goes"><select value={b.after} onChange={(e) => set({ ...b, after: e.target.value })}>{BANNER_PLACES.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></Field>
            <Field label="When tapped"><select value={b.link ?? "none"} onChange={(e) => set({ ...b, link: e.target.value as "buy" | "none" })}><option value="none">Nothing</option><option value="buy">Go to the order form</option></select></Field>
            <Text label="Describe it" value={b.alt} onChange={(v) => set({ ...b, alt: v })} hint="Type the words on the banner so people who cannot see it still get the message" wide />
          </>} />
      </Section>
      <Section title="Top of the page" hint="Headline, short line, choices like size or colour">
        <Text label="Headline" value={l.headline} onChange={(v) => L((x) => { x.headline = v; })} wide />
        <Area label="Line under the headline" value={l.subheadline} onChange={(v) => L((x) => { x.subheadline = v; })} rows={2} />
        <Area label="Feeling line (band after the reviews)" rows={2} value={l.statement?.text ?? ""} onChange={(v) => L((x) => { x.statement = { ...(x.statement ?? {}), text: v }; })} hint="One or two sentences about how your buyer feels, shown big on the page colour. Leave empty to hide the band" />
        {l.statement?.text && <Text label="Words to highlight in that line" value={l.statement.highlight} onChange={(v) => L((x) => { x.statement = { text: x.statement?.text ?? "", highlight: v || undefined }; })} hint="Copy a few words exactly from the line, for example We'll handle the rest." />}
        <Text label="Round sticker words" value={l.sticker} onChange={(v) => L((x) => { x.sticker = v; })} hint="Two short words, for example Soft landing" max={24} />
        <List<string> label="Quick selling points" hint="Short ticks under the headline" items={l.highlights} onChange={(items) => L((x) => { x.highlights = items; })} blank={() => ""} addLabel="Add a point" max={6}
          render={(s, set) => <input className="ed-input" value={s} onChange={(e) => set(e.target.value)} placeholder="Soft velvet" />} />
        <List<string> label="Strip under the buy box" hint="Two or three words each, about the product itself" items={l.strip ?? []} onChange={(items) => L((x) => { x.strip = items; })} blank={() => ""} addLabel="Add a word" max={10}
          render={(s, set) => <input className="ed-input" value={s} onChange={(e) => set(e.target.value)} placeholder="Easy to clean" />} />
        <List<{ name: string; values: string[] }> label="Choices the buyer must make" hint="Size, colour, style" items={l.options} onChange={(items) => L((x) => { x.options = items; })} blank={() => ({ name: "", values: [] })} addLabel="Add a choice"
          render={(o, set) => <><Text label="Name of the choice" value={o.name} onChange={(v) => set({ ...o, name: v })} placeholder="Size (EU)" /><Csv label="The options, separated by commas" values={o.values} onChange={(values) => set({ ...o, values })} hint="Cream, Amber" /></>} />
        <List<{ title: string; body: string; icon: Icon }> label="Small benefit cards" hint="Shown under the photos, each with an icon" items={l.benefits} onChange={(items) => L((x) => { x.benefits = items.map((b) => ({ ...b, icon: b.icon ?? "heart" })); })} blank={() => ({ title: "", body: "", icon: "heart" as Icon })} addLabel="Add a card" max={6}
          render={(b, set) => <><Field label="Icon"><select value={b.icon ?? "heart"} onChange={(e) => set({ ...b, icon: e.target.value as Icon })}>{ICONS.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></Field><Text label="Title" value={b.title} onChange={(v) => set({ ...b, title: v })} /><Area label="Sentence" rows={2} value={b.body} onChange={(v) => set({ ...b, body: v })} /></>} />
      </Section>

      <Section title="Product description" hint="Folding panels under the buy button: description, details and care">
        <Area label="Description" rows={7} value={about.body} onChange={(v) => A((x) => { x.body = v; })} hint="What it is, what it is made of, how it feels and what to wear or use it with. Leave a blank line between paragraphs" />
        <Text label="Small print (optional)" wide value={about.note} onChange={(v) => A((x) => { x.note = v; })} placeholder="Colour may vary slightly from screen to screen." hint="Shown in italics under the description" />
        <Text label="Fit or size note (optional)" wide value={about.fit} onChange={(v) => A((x) => { x.fit = v; })} placeholder="Fits true to size. Take your usual size." />
        <List<string> label="Details" hint="Short facts, one per line. Materials, measurements, what is in the box" items={about.details ?? []} onChange={(items) => A((x) => { x.details = items; })} blank={() => ""} addLabel="Add a detail" max={14}
          render={(item, set) => <input className="ed-input" value={item} onChange={(e) => set(e.target.value)} placeholder="Upper: polished leather" />} />
        <List<string> label="Care" hint="How to clean and look after it. Leave empty to hide" items={about.care ?? []} onChange={(items) => A((x) => { x.care = items; })} blank={() => ""} addLabel="Add a care point" max={8}
          render={(item, set) => <input className="ed-input" value={item} onChange={(e) => set(e.target.value)} placeholder="Wipe clean with a soft, damp cloth" />} />
      </Section>

      <Section title="Packs and offers" hint="What each pack comes with">
        <Num label="Pieces sold so far" value={draft.soldCount} onChange={(v) => edit((d) => { d.soldCount = v; })} hint="Only enter a real number. It shows in the perks strip. Leave empty to hide it" />
        <List<PackOffer> label="Packs" hint="Up to 3, shown as cards on the product page. An order gets the offers of the biggest pack it reaches. If free delivery is on for the whole store in Settings, every pack gets it anyway" items={packs} onChange={(items) => edit((d) => { d.packs = items; })} blank={() => ({ units: (packs[packs.length - 1]?.units ?? 0) + 1, freeDelivery: false, gift: false, saveKobo: 0 })} addLabel="Add a pack" max={3}
          render={(pack, set) => {
            const saving = perksAt(pack.units, { packs: [pack], priceKobo: draft.priceKobo }).savingKobo;
            return <>
              <Num label="Pieces in this pack" value={pack.units} onChange={(v) => set({ ...pack, units: v ?? 0 })} />
              <Naira label="Money off this pack" kobo={pack.saveKobo || undefined} optional onChange={(v) => set({ ...pack, saveKobo: v ?? 0 })} hint="Leave empty for no money off" />
              <Num label="Or a percentage off" value={pack.savePercent || undefined} onChange={(v) => set({ ...pack, savePercent: v ? Math.min(90, Math.max(0, Math.round(v))) : undefined })} hint="For example 10 for 10% off this pack. Used instead of the money off when filled in" />
              <Check label="Free delivery" checked={pack.freeDelivery} onChange={(v) => set({ ...pack, freeDelivery: v })} />
              <Check label="Free gift" checked={pack.gift} onChange={(v) => set({ ...pack, gift: v })} />
              {pack.units >= 1 && draft.priceKobo > 0 && <p className="ed-hint ed-wide">Shoppers pay {formatPrice(draft.priceKobo * pack.units - saving)} for {pack.units === 1 ? "1 piece" : `${pack.units} pieces`}{saving > 0 ? `, down from ${formatPrice(draft.priceKobo * pack.units)}` : ""}.</p>}
            </>;
          }} />
        <Text label="Free gift" value={l.gift?.name} onChange={(v) => L((x) => { x.gift = { ...(x.gift ?? {}), name: v }; })} hint="For example Pair of crew socks. Tick Free gift on the packs that include it" />
        <Check label="Feeding bottle, teat or pacifier (Nigerian rules bar promoting these, so it is kept out of suggestions and extras)" checked={draft.noPromo} onChange={(v) => edit((d) => { d.noPromo = v || undefined; })} />
        <Csv label="Extras to offer in the buy box" values={draft.addOns ?? []} onChange={(v) => edit((d) => { d.addOns = v.map((x) => x.trim().toLowerCase()).filter(Boolean).slice(0, 3); })} hint="Up to 3 product addresses, separated by commas, for example dr-isla-milk-storage-bags. Shoppers tick them to add them at their own price. Hidden or sold-out ones are skipped" />
        <Text label="Why add this as an extra" value={draft.addOnNote} onChange={(v) => edit((d) => { d.addOnNote = v || undefined; })} hint="One short reason shown under this product when another page offers it as an extra, for example So no drop you pump goes to waste. Leave empty to use the tagline" wide />
        {l.gift?.name && <Naira label="What the gift is worth (optional)" kobo={l.gift.worthKobo || undefined} optional onChange={(v) => L((x) => { x.gift = { ...(x.gift ?? { name: "" }), worthKobo: v || undefined }; })} hint="Its real price if bought alone. Shows as worth ₦X next to the gift. Leave empty if you are not sure" />}
        {l.gift?.name && <Photo label="Gift photo (optional)" value={l.gift.image} onChange={(url) => L((x) => { x.gift = { ...(x.gift ?? { name: "" }), image: url }; })} onRemove={() => L((x) => { if (x.gift) delete x.gift.image; })} />}
      </Section>

      <Section title="What makes it different" hint="A heading, one line, and up to four reasons shown as cards">
        <Text label="Heading" wide value={different.title} onChange={(v) => L((x) => { x.different = { ...different, title: v }; })} />
        <Area label="Short intro" rows={2} value={different.intro} onChange={(v) => L((x) => { x.different = { ...different, intro: v }; })} />
        <List<{ title: string; body: string }> label="Checklist" items={different.points} onChange={(points) => L((x) => { x.different = { ...different, points }; })} blank={() => ({ title: "", body: "" })} addLabel="Add an item" max={6}
          render={(p, set) => <><Text label="Title" value={p.title} onChange={(v) => set({ ...p, title: v })} /><Area label="Explain it" rows={2} value={p.body} onChange={(v) => set({ ...p, body: v })} /></>} />
      </Section>

      <Section title="Up close and specifications" hint="Details labelled around the main photo, then the spec list">
        <Text label="Line under the heading" hint="The heading itself is set once for every product in Site text" wide value={callouts.subtitle} onChange={(v) => L((x) => { x.callouts = { ...callouts, subtitle: v }; })} />
        <List<{ title: string; body: string }> label="Details" items={callouts.items} onChange={(items) => L((x) => { x.callouts = { ...callouts, items }; })} blank={() => ({ title: "", body: "" })} addLabel="Add a detail" max={4}
          render={(p, set) => <><Text label="Title" value={p.title} onChange={(v) => set({ ...p, title: v })} /><Text label="Short line" value={p.body} onChange={(v) => set({ ...p, body: v })} /></>} />
        <List<[string, string]> label="Specifications" hint="Shown under the close-up photos. For example Material: Velvet. Sizes and colours are added on their own" items={l.specs ?? []} onChange={(items) => L((x) => { x.specs = items; })} blank={() => ["", ""]} addLabel="Add a row"
          render={(f, set) => <><Text label="Label" value={f[0]} onChange={(v) => set([v, f[1]])} /><Text label="Value" value={f[1]} onChange={(v) => set([f[0], v])} /></>} />
      </Section>

      <Section title="How it works" hint="Numbered steps for using the product">
        <Text label="Steps heading" wide value={l.stepsTitle} onChange={(v) => L((x) => { x.stepsTitle = v; })} />
        <List<{ title: string; body: string }> label="Steps" items={l.steps} onChange={(items) => L((x) => { x.steps = items; })} blank={() => ({ title: "", body: "" })} addLabel="Add a step" max={8}
          render={(p, set) => <><Text label="Step" value={p.title} onChange={(v) => set({ ...p, title: v })} /><Area label="Explain it" rows={2} value={p.body} onChange={(v) => set({ ...p, body: v })} /></>} />
      </Section>

      <Section title="Customer reviews" hint="Only add real reviews, with their photos if they sent any. Reviews buyers leave through the review link come in under Reviews">
        <List<Landing["reviews"][number]> label="Reviews" items={l.reviews} onChange={(items) => L((x) => { x.reviews = items; })} blank={() => ({ name: "", location: "", rating: 5, body: "" })} addLabel="Add a review"
          render={(r, set) => <>
            <Text label="Name" value={r.name} onChange={(v) => set({ ...r, name: v })} />
            <Text label="City (optional)" value={r.location} onChange={(v) => set({ ...r, location: v })} />
            <Field label="Stars"><select value={r.rating} onChange={(e) => set({ ...r, rating: Number(e.target.value) })}>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n}</option>)}</select></Field>
            <Field label="Date (optional)"><input type="date" value={r.date ?? ""} onChange={(e) => set({ ...r, date: e.target.value || undefined })} /></Field>
            <Text label="Short title (optional)" value={r.title} onChange={(v) => set({ ...r, title: v || undefined })} placeholder="Better than I expected" />
            <Text label="What they bought (optional)" value={r.variant} onChange={(v) => set({ ...r, variant: v || undefined })} placeholder="Colour: Tan" />
            <Area label="What they said" rows={3} value={r.body} onChange={(v) => set({ ...r, body: v })} />
            {[0, 1, 2].map((i) => (r.photos?.[i] !== undefined || i === (r.photos?.length ?? 0)) && (
              <Photo key={i} label={`Their photo ${i + 1} (optional)`} value={r.photos?.[i]} hint={i === 0 ? "Photos the buyer sent you, for example on WhatsApp. The first one also shows beside their name" : undefined}
                onChange={(url) => { const next = [...(r.photos ?? [])]; next[i] = url; set({ ...r, photos: next.filter(Boolean) }); }}
                onRemove={() => set({ ...r, photos: (r.photos ?? []).filter((_, j) => j !== i) })} />
            ))}
          </>} />
      </Section>

      <Section title="Questions and answers" hint="Up to 6 questions about this product, in plain words. The paying, delivery and returns questions are added from Site text">
        <List<[string, string]> label="FAQs" items={l.faqs} onChange={(items) => L((x) => { x.faqs = items; })} blank={() => ["", ""]} addLabel="Add a question"
          render={(f, set) => <><Text label="Question" wide value={f[0]} onChange={(v) => set([v, f[1]])} /><Area label="Answer" rows={3} value={f[1]} onChange={(v) => set([f[0], v])} /></>} />
      </Section>

      <Section title="Search engines" hint="What Google shows for this page. Leave empty to use the automatic version">
        <Text label="Page title" value={l.seo?.title} onChange={(v) => L((x) => { x.seo = { ...(x.seo ?? {}), title: v }; })} placeholder={`${draft.name}: price in Nigeria`} hint={`About 50 to 60 characters. Start with what people type, for example the product name and "price in Nigeria". Now ${(l.seo?.title ?? "").length}`} wide max={90} />
        <Area label="Description" rows={3} value={l.seo?.description} onChange={(v) => L((x) => { x.seo = { ...(x.seo ?? {}), description: v }; })} placeholder={`Buy the ${draft.name} online in Nigeria...`} hint={`About 140 to 160 characters. Say what it is, the price, and that you deliver across Nigeria. Now ${(l.seo?.description ?? "").length}`} />
        <p className="ed-hint ed-wide">Use the words shoppers really search with, in plain sentences. Describe every photo too, under Photos. Google reads those words.</p>
      </Section>

      <div className="ed-bar ed-bar-bottom">
        <button type="button" className="ed-btn ed-primary" onClick={save} disabled={busy || !dirty}>{busy ? "Saving..." : "Save changes"}</button>
        {msg && <span role="status" className="ed-msg">{msg}</span>}
      </div>
    </article>
  );
}
