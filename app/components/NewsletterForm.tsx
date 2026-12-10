"use client";

import { useState } from "react";

import { useStoreData } from "./StoreData";

export default function NewsletterForm() {
  const { settings } = useStoreData();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setMessage("Enter a valid email address.");
      return;
    }
    const subject = encodeURIComponent("Keep me updated");
    const body = encodeURIComponent(`Please add ${email.trim()} to the ${settings.brand.name} mailing list.`);
    window.location.href = `mailto:hello@eunicestore.com?subject=${subject}&body=${body}`;
    setMessage("Your email app is opening so you can send your request.");
  }

  return (
    <form className="newsletter" onSubmit={handleSubmit} noValidate>
      <label className="visually-hidden" htmlFor="newsletter-email">Email address</label>
      <input id="newsletter-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" autoComplete="email" required />
      <button type="submit" className="button-primary">Subscribe</button>
      {message && <p className="newsletter-message" role="status">{message}</p>}
    </form>
  );
}
