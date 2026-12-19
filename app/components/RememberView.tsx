"use client";

import { useEffect } from "react";
import { rememberView } from "../lib/recommend";

/** Notes that this product was looked at, for "Recently viewed" and better suggestions. Stays on the shopper's phone. */
export default function RememberView({ id }: { id: string }) {
  useEffect(() => { rememberView(id); }, [id]);
  return null;
}
