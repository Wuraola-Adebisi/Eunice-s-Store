import { Eye, Footprints, Heart, Layers, Palette, ShieldCheck, Sun, Truck } from "lucide-react";
import type { LandingContent } from "../../../lib/landing-content";

const icons: Record<string, typeof Heart> = { palette: Palette, footprints: Footprints, eye: Eye, heart: Heart, truck: Truck, shield: ShieldCheck, sun: Sun, layers: Layers };

/** The icon for a benefit, from the fixed set the admin can choose from. Older saved values that are no longer in the set fall back to the heart. */
export default function FeatureIcon({ name }: { name: LandingContent["benefits"][number]["icon"] }) {
  const Icon = icons[name] ?? Heart;
  return <Icon size={30} strokeWidth={1.8} aria-hidden="true" />;
}
