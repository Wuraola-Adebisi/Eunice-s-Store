"use client";

import { savedRef } from "./RefCapture";
import MiniSuggestions from "./MiniSuggestions";
import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { KeepBrowsing } from "./HomeLink";
import { formatPrice } from "../lib/products";
import type { DeliveryChoice } from "../lib/pricing";
import { useCart } from "./useCart";
import { pixelEvent, trackingInfo } from "../lib/pixel";
import { gaEvent, naira, variantOf } from "../lib/analytics";
import { currentVisit } from "../lib/visit-source";
import { usePricedCart, useStoreData } from "./StoreData";
import DetailsFields from "./checkout/DetailsFields";
import DeliveryFields, { type DeliveryType } from "./checkout/DeliveryFields";
import OrderSummary from "./checkout/OrderSummary";
import { useDiscount } from "./checkout/useDiscount";
import PaymentMethods from "./PaymentMethods";
import { startPayment } from "./checkout/startPayment";

export default function CheckoutForm() {
  const { items } = useCart();
  const { settings } = useStoreData();
  const [type, setType] = useState<DeliveryType>("park");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [prefill, setPrefill] = useState<{ email?: string; name?: string }>({});
  const formRef = useRef<HTMLFormElement>(null);
  const params = useSearchParams();
  const cart = useMemo(() => items.map((line) => ({ productId: line.productId, quantity: line.quantity, options: line.options })), [items]);
  const discount = useDiscount(cart);
  const delivery = useMemo<DeliveryChoice>(() => ({ type }), [type]);
  const priced = usePricedCart(items, delivery, discount.applied);

  const gaItems = () => priced.lines.map((line) => ({ item_id: line.product.id, item_name: line.product.name, price: naira(line.product.priceKobo), quantity: line.quantity, item_variant: variantOf(line.options) }));

  // Once, when the checkout page opens with items in the cart.
  useEffect(() => {
    if (items.length) pixelEvent("InitiateCheckout", { num_items: items.reduce((n, l) => n + l.quantity, 0), currency: "NGN" });
    if (items.length) gaEvent("begin_checkout", { currency: "NGN", value: naira(priced.totalKobo), items: gaItems() });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A link from a reminder email can carry a code and the buyer's details.
  useEffect(() => {
    try { const saved = sessionStorage.getItem("eunices-prefill"); if (saved) setPrefill(JSON.parse(saved)); } catch { /* storage can be blocked */ }
    const fromLink = params.get("code");
    if (fromLink && items.length) { discount.setText(fromLink); void discount.apply(fromLink); }
    else if (items.length) {
      // A friend's code from a shared link, applied for them.
      const ref = savedRef();
      if (ref) { discount.setText(ref); void discount.apply(ref); }
    }
    // Only on first load.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Once a valid email is typed, the cart is saved so a reminder can go out if they leave. */
  function rememberCart() {
    const form = formRef.current;
    if (!form || !items.length) return;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    if (!/^\S+@\S+\.\S+$/.test(email)) return;
    void fetch("/api/cart/capture", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, name: data.get("name"), items: cart }), keepalive: true }).catch(() => undefined);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    gaEvent("add_shipping_info", { currency: "NGN", value: naira(priced.totalKobo), shipping_tier: type === "home" ? "Home delivery" : "Park pickup", coupon: discount.applied?.code, items: gaItems() });
    gaEvent("add_payment_info", { currency: "NGN", value: naira(priced.totalKobo), coupon: discount.applied?.code, items: gaItems() });
    setError("");
    setBusy(true);
    const form = new FormData(event.currentTarget);
    try {
      window.location.assign(await startPayment({
        customer: { name: form.get("name"), email: form.get("email"), phone: form.get("phone") },
        delivery: { type, address: form.get("address"), city: form.get("city"), state: form.get("state"), notes: form.get("notes") },
        items: cart,
        discountCode: discount.applied?.code,
        tracking: trackingInfo(),
        visit: currentVisit(),
      }));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Checkout could not be started. Please try again.");
      setBusy(false);
    }
  }

  if (!priced.lines.length) {
    return <section className="checkout-layout"><div className="checkout-empty"><h2>Your cart is empty.</h2><p>Add something you love first, then come back to pay.</p><MiniSuggestions title="Popular right now" /><KeepBrowsing className="button-primary" /></div></section>;
  }

  return (
    <section className="checkout-layout">
      <form className="checkout-form" onSubmit={submit} ref={formRef}>
        <DetailsFields prefill={prefill} onEmailBlur={rememberCart} />
        <DeliveryFields type={type} onType={setType} free={priced.freeDelivery} parkFeeKobo={settings.parkPickupFeeKobo} homeFeeKobo={settings.homeDeliveryFeeKobo} />
        {error && <p className="checkout-error" role="alert">{error}</p>}
        <div className="checkout-pay">
          <button className="button-primary checkout-submit" type="submit" disabled={busy}>{busy ? "Preparing your order…" : `Pay ${formatPrice(priced.totalKobo)}`}</button>
          <PaymentMethods />
        </div>
      </form>
      <OrderSummary priced={priced} discount={discount} />
    </section>
  );
}
