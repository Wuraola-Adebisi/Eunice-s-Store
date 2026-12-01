"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setMessage("Enter a valid email address.");
      return;
    }
    setMessage("Signup is a preview for now. Nothing has been sent or saved.");
    setEmail("");
  }

  return (
    <form className="newsletter" onSubmit={handleSubmit} noValidate>
      <label className="visually-hidden" htmlFor="newsletter-email">Email address</label>
      <input id="newsletter-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email" autoComplete="email" />
      <button type="submit" className="button-primary">Subscribe</button>
      {message && <p className="newsletter-message" role="status">{message}</p>}
    </form>
  );
}
