import Link from "next/link";
import { MoonStar } from "lucide-react";
export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footgrid">
          <div>
            <Link className="brand" href="/">
              <MoonStar />
              CoreBed
            </Link>
            <p>Everyday essentials for a well-made bed.</p>
            <a href="mailto:contact@corebed.com">contact@corebed.com</a>
          </div>
          <div>
            <h2>Discover</h2>
            <Link href="/shop">Shop all</Link>
            <Link href="/craftsmanship">Sleep guide</Link>
            <Link href="/about">Our story</Link>
            <Link href="/wishlist">Saved items</Link>
          </div>
          <div>
            <h2>Customer care</h2>
            <Link href="/contact">Contact us</Link>
            <Link href="/faq">FAQs</Link>
            <Link href="/shipping">Shipping</Link>
            <Link href="/returns">Returns</Link>
          </div>
          <div>
            <h2>Orders</h2>
            <Link href="/account">My account</Link>
            <Link href="/cart">Shopping bag</Link>
            <Link href="/search">Search</Link>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} CoreBed</span>
          <Link href="/privacy-policy">Privacy</Link>
          <Link href="/terms-of-service">Terms</Link>
          <Link href="/cookie-policy">Cookies</Link>
        </div>
      </div>
    </footer>
  );
}
