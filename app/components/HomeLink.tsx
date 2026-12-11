"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStoreData } from "./StoreData";

/** True when ad pages keep visitors on one product. Set in Admin > Settings. */
export const useFocused = () => Boolean(useStoreData().settings.focusedPages);

/** The logo or brand mark. A link to the homepage, or plain (not clickable) when ad pages are focused. */
export function BrandMark({ className, label, children }: { className: string; label: string; children: React.ReactNode }) {
  if (useFocused()) return <span className={className}>{children}</span>;
  return <Link className={className} href="/" aria-label={label}>{children}</Link>;
}

/** A "Keep browsing" link to the homepage. When ad pages are focused it goes back one page, or runs onClick (such as closing the cart) when one is given, or is left out ("hide"). */
export function KeepBrowsing({ className, whenFocused = "back", onClick, children = "Keep browsing" }: { className?: string; whenFocused?: "back" | "hide"; onClick?: () => void; children?: React.ReactNode }) {
  const router = useRouter();
  if (!useFocused()) return <Link className={className} href="/" onClick={onClick}>{children}</Link>;
  if (whenFocused === "hide") return null;
  return <button type="button" className={className} onClick={onClick ?? (() => router.back())}>{onClick ? "Close" : "Go back"}</button>;
}
