"use client";

import { useMemo, useState } from "react";
import { COPY_FIELDS, mergeCopy, type QA, type SiteText } from "../../lib/copy";
import { Area, List, Section, Text } from "./fields";
import { adminCall } from "./adminApi";

type Props = { saved: SiteText; faqs: QA[]; productFaqs: QA[] };

const GROUPS = Array.from(new Set(COPY_FIELDS.map((field) => field.group)));
const blankQa = (): QA => ({ q: "", a: "" });

/** Questions and answers with an optional button. */
function QaList({ label, hint, items, onChange }: { label: string; hint: string; items: QA[]; onChange: (items: QA[]) => void }) {
  return (
    <List<QA> label={label} hint={hint} items={items} onChange={onChange} blank={blankQa} addLabel="Add a question"
      render={(item, set) => <>
        <Text label="Question" value={item.q} onChange={(v) => set({ ...item, q: v })} wide />
        <Area label="Answer" rows={4} value={item.a} onChange={(v) => set({ ...item, a: v })} />
        <Text label="Button address (optional)" value={item.link} onChange={(v) => set({ ...item, link: v })} placeholder="/returns" />
        <Text label="Button words" value={item.linkLabel} onChange={(v) => set({ ...item, linkLabel: v })} placeholder="Read more" />
      </>} />
  );
}

export default function SiteTextTab({ saved, faqs, productFaqs }: Props) {
  const [text, setText] = useState<Record<string, string>>(saved.text ?? {});
  const [faqList, setFaqList] = useState(faqs);
  const [productList, setProductList] = useState(productFaqs);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const defaults = useMemo(() => mergeCopy(), []);

  async function save() {
    setBusy(true); setMsg("");
    try {
      const keep = Object.fromEntries(Object.entries(text).filter(([key, value]) => key in defaults && value.trim() && value.trim() !== defaults[key]).map(([key, value]) => [key, value.trim()]));
      const clean = (list: QA[]) => list.filter((item) => item.q.trim() && item.a.trim());
      await adminCall("/api/admin/content", "PUT", { key: "site-copy", value: { text: keep, faqs: clean(faqList), productFaqs: clean(productList) } satisfies SiteText });
      setMsg("Saved. The live site is updated.");
    } catch (e) { setMsg((e as Error).message); }
    setBusy(false);
  }

  return (
    <section className="ed-product">
      <p className="ed-intro">The fixed wording around the shop. Leave a box empty to keep the standard wording shown in grey. These markers fill themselves in: <code>{"{brand}"}</code> the store name, <code>{"{days}"}</code> the return days, <code>{"{minDays}"}</code> and <code>{"{maxDays}"}</code> the delivery window.</p>
      <div className="ed-bar">
        <button type="button" className="ed-btn ed-primary" onClick={save} disabled={busy}>{busy ? "Saving..." : "Save changes"}</button>
        {msg && <span role="status" className="ed-msg">{msg}</span>}
      </div>
      {GROUPS.map((group) => (
        <Section key={group} title={group}>
          {COPY_FIELDS.filter((field) => field.group === group).map((field) => field.long
            ? <Area key={field.key} label={field.label} hint={field.hint} rows={field.value.includes("\n") ? 6 : 3} value={text[field.key]} placeholder={field.value} onChange={(v) => setText((t) => ({ ...t, [field.key]: v }))} />
            : <Text key={field.key} label={field.label} hint={field.hint} value={text[field.key]} placeholder={field.value} wide onChange={(v) => setText((t) => ({ ...t, [field.key]: v }))} />)}
        </Section>
      ))}
      <Section title="Questions on the FAQ page and homepage" hint="The first five also show on the homepage">
        <QaList label="Questions" hint="Markers such as {brand} and {days} work here too" items={faqList} onChange={setFaqList} />
      </Section>
      <Section title="Questions on every product page" hint="Shown after the product's own first question">
        <QaList label="Questions" hint="{registered} adds the registered business sentence once your CAC details are filled in" items={productList} onChange={setProductList} />
      </Section>
    </section>
  );
}
