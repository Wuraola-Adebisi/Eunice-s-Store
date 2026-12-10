"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { FormEvent } from "react";
import Link from "next/link";
import { useCurrency } from "./CurrencyProvider";
import { formatPrice } from "../lib/products";
import { useCart } from "./useCart";
import { usePricedCart, useStoreData } from "./StoreData";
import type { AppliedDiscount, DeliveryChoice } from "../lib/pricing";

export default function CheckoutForm() {
  const { items } = useCart();
  const { settings } = useStoreData();
  const currency = useCurrency();
  const [type, setType] = useState<"park" | "home">("park");
  const [parkId, setParkId] = useState(settings.parks[0]?.id ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const delivery = useMemo<DeliveryChoice>(() => ({ type, parkId }), [type, parkId]);
  const [applied, setApplied] = useState<AppliedDiscount | null>(null);
  const [codeText, setCodeText] = useState("");
  const [codeMessage, setCodeMessage] = useState("");
  const [prefill, setPrefill] = useState<{ email?: string; name?: string }>({});
  const priced = usePricedCart(items, delivery, applied);
  const formRef = useRef<HTMLFormElement>(null);
  const params = useSearchParams();
  const cartPayload = useMemo(() => items.map((line) => ({ productId: line.productId, quantity: line.quantity, options: line.options })), [items]);

  async function applyCode(raw: string) {
    const code = raw.trim();
    if (!code) return;
    setCodeMessage("Checking...");
    const response = await fetch("/api/discount/check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code, items: cartPayload }) });
    const result = await response.json().catch(() => ({ ok: false, message: "Could not check that code." }));
    if (result.ok) { setApplied(result.discount); setCodeText(result.discount.code); setCodeMessage(""); } else { setApplied(null); setCodeMessage(result.message || "That code is not valid."); }
  }

  // A link from a reminder email can carry a code and the buyer's details.
  useEffect(() => {
    try { const saved = sessionStorage.getItem("eunices-prefill"); if (saved) setPrefill(JSON.parse(saved)); } catch { /* storage can be blocked */ }
    const fromLink = params.get("code");
    if (fromLink && items.length) { setCodeText(fromLink); void applyCode(fromLink); }
    // Only on first load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Once a valid email is typed, the cart is saved so a reminder can go out if they leave. */
  function rememberCart() {
    const form = formRef.current;
    if (!form || !items.length) return;
    const email = String(new FormData(form).get("email") ?? "").trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) return;
    void fetch("/api/cart/capture", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, name: new FormData(form).get("name"), items: cartPayload }), keepalive: true }).catch(() => undefined);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!priced.lines.length) {
      setError("Your cart is empty. Add an item before checking out.");
      return;
    }
    setBusy(true);
    const form = new FormData(event.currentTarget);
    const payload = {
      customer: { name: form.get("name"), email: form.get("email"), phone: form.get("phone") },
      delivery: { type, parkId: type === "park" ? parkId : undefined, address: form.get("address"), city: form.get("city"), state: form.get("state"), notes: form.get("notes") },
      items: priced.lines.map((line) => ({ productId: line.product.id, quantity: line.quantity, options: line.options })),
      discountCode: applied?.code,
    };
    try {
      const response = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok || !result.authorizationUrl) throw new Error(result.error || "Checkout could not be started.");
      window.location.assign(result.authorizationUrl);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Checkout could not be started. Please try again.");
      setBusy(false);
    }
  }

  if (!priced.lines.length) {
    return <section className="checkout-layout"><div className="checkout-empty"><h2>Your cart is empty.</h2><p>Add something before continuing.</p><Link className="button-primary" href="/">Keep browsing</Link></div></section>;
  }

  const feeText = priced.freeDelivery ? "Free" : formatPrice(priced.deliveryFeeKobo);

  return (
    <section className="checkout-layout">
      <form className="checkout-form" onSubmit={submit} ref={formRef}>
        <div className="checkout-form-section">
          <h2>1. Your details</h2>
          <div className="checkout-fields">
            <label>Full name<input name="name" autoComplete="name" required maxLength={120} defaultValue={prefill.name} key={`n${prefill.name ?? ""}`} /></label>
            <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={254} defaultValue={prefill.email} key={`e${prefill.email ?? ""}`} onBlur={rememberCart} /></label>
            <label className="field-wide">Phone number<input name="phone" type="tel" autoComplete="tel" required maxLength={40} /></label>
          </div>
          <p className="checkout-hint">We email your receipt and delivery code here. If you leave before paying, we may send one or two reminders, and each has a link to stop them.</p>
        </div>

        <div className="checkout-form-section">
          <h2>2. How do you want to get it?</h2>
          <div className="delivery-choice" role="radiogroup" aria-label="Delivery method">
            <label className={type === "park" ? "is-selected" : ""}>
              <input type="radio" name="deliveryType" checked={type === "park"} onChange={() => setType("park")} />
              <span className="choice-title">Park pickup</span>
              <span className="choice-note">Collect at a motor park near you</span>
              <span className="choice-fee">{priced.freeDelivery ? "Free" : "From " + formatPrice(Math.min(...settings.parks.map((park) => park.feeKobo)))}</span>
            </label>
            <label className={type === "home" ? "is-selected" : ""}>
              <input type="radio" name="deliveryType" checked={type === "home"} onChange={() => setType("home")} />
              <span className="choice-title">Home delivery</span>
              <span className="choice-note">A rider brings it to your door</span>
              <span className="choice-fee">{priced.freeDelivery ? "Free" : formatPrice(settings.homeDeliveryFeeKobo)}</span>
            </label>
          </div>

          {type === "park" ? (
            <div className="checkout-fields">
              <label className="field-wide">Pickup park
                <select name="park" value={parkId} onChange={(event) => setParkId(event.target.value)} required>
                  {settings.parks.map((park) => <option key={park.id} value={park.id}>{park.name}, {park.city}</option>)}
                </select>
              </label>
            </div>
          ) : (
            <div className="checkout-fields">
              <label className="field-wide">Street address<input name="address" autoComplete="street-address" required maxLength={500} /></label>
              <label>City<input name="city" autoComplete="address-level2" required maxLength={120} /></label>
              <label>State<input name="state" autoComplete="address-level1" required maxLength={120} /></label>
            </div>
          )}
          <div className="checkout-fields">
            <label className="field-wide">Delivery notes <span>(optional)</span><textarea name="notes" rows={2} maxLength={500} placeholder="Landmarks or anything the rider should know" /></label>
          </div>
          <p className="code-note">You pay online now. We do not take payment on delivery, and the rider or park agent never collects money. After you pay, you get a 4-digit delivery code by email. Say it to the {type === "park" ? "park agent" : "rider"} when your order arrives. They only hand it over if it matches.</p>
        </div>

        {error && <p className="checkout-error" role="alert">{error}</p>}
        <button className="button-primary checkout-submit" type="submit" disabled={busy}>
          {busy ? "Preparing your order…" : `Pay ${formatPrice(priced.totalKobo)}`}
        </button>
        <p className="checkout-legal">You will pay on a secure Bachs page. We never see or store your card details.</p>
      </form>

      <aside className="checkout-order">
        <h2>Order summary</h2>
        {!applied && (
          <div className="discount-box">
            <label htmlFor="discount-code">Discount code</label>
            <div><input id="discount-code" value={codeText} onChange={(event) => setCodeText(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") { event.preventDefault(); void applyCode(codeText); } }} autoComplete="off" autoCapitalize="characters" maxLength={32} /><button type="button" className="button-secondary" onClick={() => applyCode(codeText)}>Apply</button></div>
            {codeMessage && <p role="status">{codeMessage}</p>}
          </div>
        )}
        {priced.lines.map((line) => (
          <div className="checkout-order-line" key={line.product.id + JSON.stringify(line.options)}>
            <span>{line.product.name} <small>x {line.quantity}{line.freeUnits > 0 ? `, ${line.freeUnits} free` : ""}</small>{Object.keys(line.options).length > 0 && <small className="order-options">{Object.values(line.options).join(" · ")}</small>}</span>
            <strong>{formatPrice(line.totalKobo)}</strong>
          </div>
        ))}
        {priced.gifts.length > 0 && <p className="summary-gifts">Free gift: {priced.gifts.map((gift) => gift.name).join(", ")}</p>}
        {priced.discountKobo > 0 && <div className="checkout-order-line summary-saved"><span>Discount ({priced.discountCode}) <button type="button" className="text-link" onClick={() => { setApplied(null); setCodeText(""); }}>Remove</button></span><strong>-{formatPrice(priced.discountKobo)}</strong></div>}
        <div className="checkout-order-line"><span>Delivery</span><strong>{feeText}</strong></div>
        <div className="checkout-order-total"><span>Total</span><strong>{formatPrice(priced.totalKobo)}</strong></div>
        {currency.current.code !== "NGN" && <p className="checkout-cur-note">You pay in naira. That is about {currency.format(priced.totalKobo)}. Your bank sets the final rate.</p>}
        <Link className="text-link" href="/cart">Return to cart</Link>
      </aside>
    </section>
  );
}
