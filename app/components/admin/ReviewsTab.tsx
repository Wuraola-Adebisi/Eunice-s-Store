"use client";

import { useState } from "react";
import type { StoredReview } from "../../lib/reviews";

async function act(id: string, action: string) {
  const response = await fetch("/api/admin/reviews", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, action }) });
  if (!response.ok) throw new Error("Request failed");
}

/** New reviews wait here until you approve them. Approved ones show on the product page. */
export default function ReviewsTab({ reviews }: { reviews: StoredReview[] }) {
  const [msg, setMsg] = useState("");
  const run = async (id: string, action: string, done: string) => { try { await act(id, action); setMsg(`${done} Reload to see the list.`); } catch (e) { setMsg((e as Error).message); } };
  const pending = reviews.filter((r) => r.status === "pending");
  return (
    <>
      <p>Buyers write these from the link in the email we send after delivery, or from the Review your order page. New ones wait for you here. {pending.length ? `${pending.length} waiting.` : "Nothing waiting."}</p>
      {msg && <p role="status">{msg}</p>}
      {reviews.length === 0 && <p>No reviews yet.</p>}
      {reviews.map((r) => (
        <article className="admin-card" key={r.id}>
          <header><strong>{r.name}</strong> <span className={`admin-status ${r.status === "approved" ? "is-paid" : r.status === "pending" ? "is-pending" : "is-cancelled"}`}>{r.status}</span> <span>{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span> <span>{r.productId}</span></header>
          {r.title && <p><strong>{r.title}</strong></p>}
          <p>{r.body}</p>
          {r.photos && r.photos.length > 0 && <p>{r.photos.map((src) => <a key={src} href={src} target="_blank" rel="noopener">Photo </a>)}</p>}
          <div className="admin-actions">
            {r.status !== "approved" && <button onClick={() => run(r.id, "approve", "Approved.")}>Approve</button>}
            {r.status !== "rejected" && <button onClick={() => run(r.id, "reject", "Hidden.")}>Hide</button>}
            <button onClick={() => { if (confirm("Delete this review?")) void run(r.id, "delete", "Deleted."); }}>Delete</button>
          </div>
        </article>
      ))}
    </>
  );
}
