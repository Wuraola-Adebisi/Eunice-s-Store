"use client";

import { useState } from "react";
import type { Referral, ReferralSettings } from "../../lib/referrals";
import { adminCall } from "./adminApi";
import { Check, Field, Naira, Num, Section } from "./fields";

type Kind = ReferralSettings["friendKind"];

/** Percent is stored as is, a fixed amount as kobo. */
function Amount({ label, kind, value, onKind, onValue }: { label: string; kind: Kind; value: number; onKind: (k: Kind) => void; onValue: (v: number) => void }) {
  return (
    <>
      <Field label={`${label}: type`}><select value={kind} onChange={(e) => onKind(e.target.value as Kind)}><option value="fixed">Naira off</option><option value="percent">Percent off</option></select></Field>
      {kind === "fixed"
        ? <Naira label={`${label}: amount`} kobo={value} onChange={(v) => onValue(v ?? 0)} />
        : <Num label={`${label}: percent`} value={value} onChange={(v) => onValue(Math.min(100, v ?? 0))} />}
    </>
  );
}

/** Sharing codes: what friends get, what sharers get, and who has shared the most. */
export default function ReferralsTab({ settings, referrals }: { settings: ReferralSettings; referrals: Referral[] }) {
  const [s, setS] = useState(settings);
  const [saved, setSaved] = useState(() => JSON.stringify(settings));
  const [msg, setMsg] = useState("");
  const set = (next: Partial<ReferralSettings>) => setS((d) => ({ ...d, ...next }));
  const dirty = JSON.stringify(s) !== saved;
  async function save() {
    try {
      if (s.friendKind === "percent" && (s.friendValue < 1 || s.friendValue > 100)) throw new Error("The friend's percent must be between 1 and 100.");
      if (s.rewardKind === "percent" && (s.rewardValue < 1 || s.rewardValue > 100)) throw new Error("The thank-you percent must be between 1 and 100.");
      await adminCall("/api/admin/content", "PUT", { key: "referrals", value: s });
      setSaved(JSON.stringify(s)); setMsg("Saved.");
    } catch (e) { setMsg((e as Error).message); }
  }
  const naira = (k: number) => `₦${(k / 100).toLocaleString("en-NG")}`;
  return (
    <article className="ed-product">
      <p className="ed-intro">Every buyer gets a personal sharing code on their thank-you page. A friend who uses it saves on their first order. When that order is paid, the sharer gets a single-use thank-you code by email. Friends cannot use their own code, and the code only works on a first order.</p>
      <div className="ed-bar">
        <button type="button" className="ed-btn ed-primary" onClick={save} disabled={!dirty}>Save changes</button>
        {msg && <span role="status" className="ed-msg">{msg}</span>}
      </div>
      <Section title="How sharing works" hint="Amounts are money, so check them before you switch this on" open>
        <div className="ed-checks ed-wide"><Check label="Switch on sharing codes" checked={s.enabled} onChange={(v) => set({ enabled: v })} /></div>
        <Amount label="What the friend gets" kind={s.friendKind} value={s.friendValue} onKind={(k) => set({ friendKind: k })} onValue={(v) => set({ friendValue: v })} />
        <Naira label="Friend's order must be at least" kobo={s.friendMinKobo} onChange={(v) => set({ friendMinKobo: v ?? 0 })} />
        <Amount label="Thank-you for the sharer" kind={s.rewardKind} value={s.rewardValue} onKind={(k) => set({ rewardKind: k })} onValue={(v) => set({ rewardValue: v })} />
        <Naira label="Thank-you works on orders of at least" kobo={s.rewardMinKobo} onChange={(v) => set({ rewardMinKobo: v ?? 0 })} />
        <Num label="Thank-you code lasts (days)" value={s.rewardDays} onChange={(v) => set({ rewardDays: Math.max(1, v ?? 90) })} />
      </Section>
      <Section title="Top sharers" hint="People whose code friends used" open>
        {referrals.length === 0 ? <p className="ed-empty ed-wide">No sharing codes yet. They are made when orders are paid while sharing is switched on.</p> : (
          <div className="ins-table-wrap ed-wide">
            <table className="ins-table">
              <thead><tr><th>Code</th><th>Customer</th><th>Friends who ordered</th><th>Last used</th></tr></thead>
              <tbody>{referrals.map((r) => <tr key={r.code}><td><strong>{r.code}</strong></td><td>{r.name || r.email}<small>{r.email}</small></td><td>{r.uses}</td><td>{r.lastUsedAt ? new Date(r.lastUsedAt).toLocaleDateString("en-NG") : "Not yet"}</td></tr>)}</tbody>
            </table>
          </div>
        )}
        <p className="ed-hint ed-wide">Thank-you codes appear under Discounts, starting THANKS-. A friend&apos;s saving is shown on their order as the sharer&apos;s code. Example now: friends get {s.friendKind === "fixed" ? naira(s.friendValue) : `${s.friendValue}%`} off.</p>
      </Section>
    </article>
  );
}
