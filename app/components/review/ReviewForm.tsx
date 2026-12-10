"use client";

import Image from "next/image";
import { useState } from "react";
import type { FormEvent } from "react";
import StarInput from "./StarInput";

type Item = { productId: string; name: string; image: string; options: Record<string, string> };
type Props = { token: string; item: Item; defaultName: string; startRating: number; thanksCode: string };

/** One product's review: stars, a few words and up to three photos. */
export default function ReviewForm({ token, item, defaultName, startRating, thanksCode }: Props) {
  const [rating, setRating] = useState(startRating);
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");
  const [photoCount, setPhotoCount] = useState(0);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!rating) { setError("Choose a star rating first."); return; }
    const form = new FormData(event.currentTarget);
    form.set("token", token); form.set("productId", item.productId); form.set("rating", String(rating));
    setState("busy"); setError("");
    const response = await fetch("/api/reviews", { method: "POST", body: form });
    const result = await response.json().catch(() => ({}));
    if (response.ok) setState("done");
    else { setError(result.error ?? "Something went wrong. Please try again."); setState("idle"); }
  }

  const options = Object.values(item.options).join(", ");
  if (state === "done") {
    return (
      <article className="review-form is-done">
        <h2>Thank you for reviewing {item.name}.</h2>
        <p>We read every review before it goes live.</p>
        {thanksCode && <p className="review-code">Your code for the next order: <strong>{thanksCode}</strong></p>}
      </article>
    );
  }
  return (
    <form className="review-form" onSubmit={submit}>
      <header>
        <Image src={item.image} alt="" width={72} height={72} />
        <div><h2>{item.name}</h2>{options && <span>{options}</span>}</div>
      </header>
      <StarInput name={`rating-${item.productId}`} value={rating} onChange={setRating} />
      <label>Headline (optional)<input name="title" maxLength={80} placeholder="Sum it up in a few words" /></label>
      <label>Your review<textarea name="body" required minLength={10} maxLength={1200} rows={5} placeholder="What do you like? How does it fit or look in your home?" /></label>
      <label>Name shown on the review<input name="displayName" defaultValue={defaultName} maxLength={40} /></label>
      <label className="review-photos">Add photos (optional, up to 3)
        <input name="photos" type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(e) => setPhotoCount(Math.min(3, e.target.files?.length ?? 0))} />
        {photoCount > 0 && <small>{photoCount} {photoCount === 1 ? "photo" : "photos"} chosen</small>}
      </label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button-primary" type="submit" disabled={state === "busy"}>{state === "busy" ? "Sending" : "Send review"}</button>
    </form>
  );
}
