"use client";

import { useEffect } from "react";
import { countVisit } from "../lib/visit-source";

/** Counts one view of this product page per browser session. Renders nothing. */
export default function PageView({ productId }: { productId: string }) {
  useEffect(() => { countVisit("view", productId); }, [productId]);
  return null;
}
