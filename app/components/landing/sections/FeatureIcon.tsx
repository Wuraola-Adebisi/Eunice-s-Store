import { Heart, Layers, ShieldCheck, Sparkles, Sun, Truck } from "lucide-react";
import type { LandingContent } from "../../../lib/landing-content";

const icons = { sparkle: Sparkles, heart: Heart, truck: Truck, shield: ShieldCheck, sun: Sun, layers: Layers };

/** The icon for a benefit, from the fixed set the admin can choose from. */
export default function FeatureIcon({ name }: { name: LandingContent["benefits"][number]["icon"] }) {
  const Icon = icons[name] ?? Sparkles;
  return <Icon size={30} strokeWidth={1.8} aria-hidden="true" />;
}
