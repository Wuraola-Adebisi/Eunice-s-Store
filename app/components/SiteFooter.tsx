import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link className="wordmark" href="/">EUNICE&apos;S STORE</Link>
          <p>
            Good things earn their place. A thoughtful edit of pieces made to
            be used, loved and kept close.
          </p>
          <div className="footer-socials" aria-label="Follow Eunice's Store">
            <span>Come say hello</span>
            <a href="https://www.instagram.com/_inmyfiles/" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
            <a href="https://www.tiktok.com/@_inmyfiles" target="_blank" rel="noopener noreferrer">TikTok ↗</a>
          </div>
        </div>
        <div className="footer-links">
          <div>
            <strong>Explore</strong>
            <Link href="/shop">Shop all</Link>
            <Link href="/about">Our story</Link>
            <Link href="/contact">Contact</Link>
          </div>
          <div>
            <strong>Need to know</strong>
            <Link href="/faq">FAQs</Link>
            <Link href="/shipping">Shipping</Link>
            <Link href="/returns">Returns &amp; refunds</Link>
          </div>
          <div>
            <strong>The details</strong>
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Eunice&apos;s Store</span>
        <span>Thoughtfully chosen. Never just more.</span>
      </div>
    </footer>
  );
}
