"use client";

import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useCart } from "./useCart";

function Inner() {
  const params = useSearchParams();
  const router = useRouter();
  const { replaceItems } = useCart();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const token = params.get("token") ?? "";
    const code = params.get("code");
    fetch(`/api/cart/recover?token=${encodeURIComponent(token)}`)
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data: { items: { productId: string; quantity: number; options?: Record<string, string> }[]; email: string; name: string }) => {
        if (!data.items.length) return Promise.reject();
        replaceItems(data.items);
        try { sessionStorage.setItem("eunices-prefill", JSON.stringify({ email: data.email, name: data.name })); } catch { /* storage can be blocked */ }
        router.replace(`/checkout${code ? `?code=${encodeURIComponent(code)}` : ""}`);
      })
      .catch(() => setFailed(true));
    // Runs once when the page opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="page-hero">
      <h1>{failed ? "That cart is no longer available" : "Opening your cart"}</h1>
      <p>{failed ? "Some items may have sold out, or the link is old. You can start again from the shop." : "One moment while we put your things back."}</p>
      {failed && <Link className="button-primary" href="/#shop">Back to the shop</Link>}
    </section>
  );
}

export default function RecoverCart() {
  return <Suspense fallback={null}><Inner /></Suspense>;
}
