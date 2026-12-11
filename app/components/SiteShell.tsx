import CartDrawer from "./CartDrawer";
import FloatingActions from "./FloatingActions";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import CookieConsent from "./CookieConsent";
import LandingHeader from "./landing/LandingHeader";
import LandingFooter from "./landing/LandingFooter";
import { getSettings } from "../lib/cms";

/** The full shop menu and footer. With focused ad pages on, only the homepage and shop pages (`full`) keep them. Everything else gets the short header and footer. */
export default async function SiteShell({ children, full = false }: { children: React.ReactNode; full?: boolean }) {
  const compact = !full && (await getSettings()).focusedPages;
  return <div className="site-shell">{compact ? <LandingHeader /> : <SiteHeader />}{children}{compact ? <LandingFooter /> : <SiteFooter />}<CartDrawer /><FloatingActions /><CookieConsent /></div>;
}
