import CartDrawer from "./CartDrawer";
import FloatingActions from "./FloatingActions";
import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import CookieConsent from "./CookieConsent";
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return <div className="site-shell"><SiteHeader/>{children}<SiteFooter/><CartDrawer/><FloatingActions/><CookieConsent/></div>;
}
