"use client";

import { useMemo, useState } from "react";
import type { ProductRecord } from "../../lib/cms";
import type { Sale } from "../../lib/insights";
import { SALE_SOURCES } from "../../lib/sources";
import { adminCall, reloadTo } from "./adminApi";

type Line = { key: number; productId: string; quantity: string; price: string; options: Record<string, string> };

const naira = (kobo: number) => new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(kobo / 100);
const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" });
const toKobo = (text: string) => Math.max(0, Math.round((Number(text) || 0) * 100));
const lastTen = (phone: string) => phone.replace(/\D/g, "").slice(-10);
let nextKey = 1;

export default function RecordSaleTab({ products, sales }: { products: ProductRecord[]; sales: Sale[] }) {
  const firstLine = (): Line => { const p = products[0]; return { key: nextKey++, productId: p?.id ?? "", quantity: "1", price: p ? String(p.priceKobo / 100) : "", options: {} }; };
  const [source, setSource] = useState<string>("whatsapp");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [lines, setLines] = useState<Line[]>(() => [firstLine()]);
  const [deliveryType, setDeliveryType] = useState("home");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [fee, setFee] = useState("");
  const [discount, setDiscount] = useState("");
  const [paidOn, setPaidOn] = useState(today());
  const [delivered, setDelivered] = useState(false);
  const [emailReceipt, setEmailReceipt] = useState(true);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ number: string; deliveryCode: string | null; emailed: boolean } | null>(null);

  // A phone number that has bought before fills in the rest and says so.
  const known = useMemo(() => {
    const digits = lastTen(phone);
    if (digits.length < 10) return null;
    const past = sales.filter((s) => lastTen(s.phone) === digits);
    return past.length ? { orders: past.length, latest: past[0] } : null;
  }, [phone, sales]);

  const product = (id: string) => products.find((p) => p.id === id);
  const setLine = (key: number, change: Partial<Line>) => setLines((all) => all.map((l) => (l.key === key ? { ...l, ...change } : l)));
  const subtotal = lines.reduce((sum, l) => sum + toKobo(l.price) * Math.max(1, Math.floor(Number(l.quantity) || 1)), 0);
  const total = subtotal - Math.min(toKobo(discount), subtotal) + toKobo(fee);

  function fillKnown() {
    if (!known) return;
    const s = known.latest;
    setName(s.name); if (s.email) setEmail(s.email);
    if (s.city) setCity(s.city); if (s.state) setState(s.state);
    setDeliveryType(s.deliveryType);
  }

  async function submit() {
    setError("");
    for (const l of lines) {
      const p = product(l.productId);
      const missing = p?.landing.options.find((o) => !l.options[o.name]);
      if (p && missing) return setError(`Choose a ${missing.name.toLowerCase()} for ${p.name}.`);
    }
    setBusy(true);
    try {
      const result = await adminCall("/api/admin/sales", "POST", {
        source, customer: { name, phone, email }, delivery: { type: deliveryType, address, city, state },
        items: lines.map((l) => ({ productId: l.productId, quantity: Number(l.quantity), unitKobo: toKobo(l.price), options: l.options })),
        deliveryFeeKobo: toKobo(fee), discountKobo: toKobo(discount), paidOn, delivered, note, emailReceipt: emailReceipt && !!email && !delivered,
      });
      setDone({ number: result.number, deliveryCode: result.deliveryCode, emailed: result.emailed });
    } catch (e) { setError((e as Error).message); }
    setBusy(false);
  }

  if (done) {
    return (
      <article className="admin-card rs-done">
        <h2>Sale recorded</h2>
        <p>Order <strong>{done.number}</strong> is saved. It counts in Insights and the stock has been updated.</p>
        {!delivered && done.deliveryCode && <p>Delivery code: <strong className="rs-code">{done.deliveryCode}</strong>. {done.emailed ? "The customer has it in their email receipt." : "Send it to the customer and give the rider the order number. The rider hands over the parcel only when the customer says the code."}</p>}
        <div className="admin-actions">
          <button type="button" onClick={() => reloadTo("record")}>Record another sale</button>
          <button type="button" onClick={() => reloadTo("orders")}>Go to orders</button>
        </div>
      </article>
    );
  }

  if (!products.length) return <p>Add a product first.</p>;

  return (
    <div className="rs">
      <p className="ed-intro">For sales paid outside the website, such as a WhatsApp transfer or a buyer in person. The sale gets an order number and a delivery code, takes units off stock and counts in Insights.</p>

      <section className="admin-card">
        <h2>Customer</h2>
        <div className="admin-form">
          <label>Came in through<select value={source} onChange={(e) => setSource(e.target.value)}>{SALE_SOURCES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}</select></label>
          <label>Phone number<input type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0803 000 0000" /></label>
          {known && <p className="rs-known admin-wide">Bought before: {known.orders} {known.orders === 1 ? "order" : "orders"}, last as {known.latest.name}. <button type="button" onClick={fillKnown}>Fill in their details</button></p>}
          <label>Name<input value={name} onChange={(e) => setName(e.target.value)} maxLength={120} /></label>
          <label>Email (optional)<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="For the receipt" /></label>
        </div>
      </section>

      <section className="admin-card">
        <h2>What they bought</h2>
        <div className="rs-lines">
          {lines.map((l) => {
            const p = product(l.productId);
            return (
              <div className="rs-line" key={l.key}>
                <label className="rs-product">Product
                  <select value={l.productId} onChange={(e) => { const next = product(e.target.value); setLine(l.key, { productId: e.target.value, price: next ? String(next.priceKobo / 100) : "", options: {} }); }}>
                    {products.map((x) => <option key={x.id} value={x.id}>{x.name}{typeof x.stock === "number" ? ` (${x.stock} in stock)` : ""}</option>)}
                  </select>
                </label>
                {p?.landing.options.map((o) => (
                  <label key={o.name}>{o.name}
                    <select value={l.options[o.name] ?? ""} onChange={(e) => setLine(l.key, { options: { ...l.options, [o.name]: e.target.value } })}>
                      <option value="">Choose</option>
                      {o.values.map((v) => <option key={v} value={v}>{v}</option>)}
                    </select>
                  </label>
                ))}
                <label className="rs-small">Quantity<input type="number" inputMode="numeric" min={1} value={l.quantity} onChange={(e) => setLine(l.key, { quantity: e.target.value })} /></label>
                <label className="rs-small">Price each (₦)<input type="number" inputMode="decimal" min={0} value={l.price} onChange={(e) => setLine(l.key, { price: e.target.value })} /></label>
                {lines.length > 1 && <button type="button" className="rs-remove" onClick={() => setLines((all) => all.filter((x) => x.key !== l.key))}>Remove</button>}
              </div>
            );
          })}
        </div>
        <div className="admin-actions"><button type="button" onClick={() => setLines((all) => [...all, firstLine()])}>Add another product</button></div>
      </section>

      <section className="admin-card">
        <h2>Delivery and payment</h2>
        <div className="admin-form">
          <label>Delivery<select value={deliveryType} onChange={(e) => setDeliveryType(e.target.value)}><option value="home">Home delivery</option><option value="park">Park pickup</option></select></label>
          <label>{deliveryType === "park" ? "Park name and address" : "Address"} (optional)<input value={address} onChange={(e) => setAddress(e.target.value)} maxLength={500} /></label>
          <label>City<input value={city} onChange={(e) => setCity(e.target.value)} maxLength={120} /></label>
          <label>State<input value={state} onChange={(e) => setState(e.target.value)} maxLength={120} /></label>
          <label>Delivery fee charged (₦)<input type="number" inputMode="decimal" min={0} value={fee} onChange={(e) => setFee(e.target.value)} placeholder="0" /></label>
          <label>Discount given (₦)<input type="number" inputMode="decimal" min={0} value={discount} onChange={(e) => setDiscount(e.target.value)} placeholder="0" /></label>
          <label>Date paid<input type="date" value={paidOn} max={today()} onChange={(e) => setPaidOn(e.target.value)} /></label>
          <label className="admin-wide">Note to yourself (optional)<input value={note} onChange={(e) => setNote(e.target.value)} maxLength={500} placeholder="Paid by transfer to Moniepoint" /></label>
          <label className="admin-check admin-wide"><input type="checkbox" checked={delivered} onChange={(e) => setDelivered(e.target.checked)} /> Already delivered or handed over</label>
          {!delivered && <label className="admin-check admin-wide"><input type="checkbox" checked={emailReceipt && !!email} disabled={!email} onChange={(e) => setEmailReceipt(e.target.checked)} /> Email the receipt and delivery code{email ? "" : " (add an email above first)"}</label>}
        </div>
        <p className="rs-total">Total paid <strong>{naira(total)}</strong></p>
        {error && <p role="alert" className="rs-error">{error}</p>}
        <div className="admin-actions"><button type="button" className="rs-submit" disabled={busy} onClick={submit}>{busy ? "Saving..." : "Record sale"}</button></div>
      </section>
    </div>
  );
}
