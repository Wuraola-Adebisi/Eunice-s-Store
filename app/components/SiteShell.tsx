import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import { CartProvider } from "./CartProvider";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return <CartProvider><div className="site-shell"><SiteHeader />{children}<SiteFooter /></div></CartProvider>;
}
