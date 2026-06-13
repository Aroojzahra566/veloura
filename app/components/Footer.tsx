import Link from "next/link";
import { Container } from "./ui/Container";
import { Logo } from "./Logo";
import { InstagramIcon, PinterestIcon, TikTokIcon } from "./icons";

const footerLinks = [
  {
    title: "Navigate",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Shop", href: "/shop" },
      { label: "Collections", href: "/collections" },
    ],
  },
  {
    title: "Shop",
    links: [
      { label: "All Jewelry", href: "/shop" },
      { label: "Necklaces", href: "/shop?category=necklaces" },
      { label: "Rings", href: "/shop?category=rings" },
      { label: "Earrings", href: "/shop?category=earrings" },
      { label: "Bracelets", href: "/shop?category=bracelets" },
    ],
  },
  {
    title: "Collections",
    links: [
      { label: "View All", href: "/collections" },
      { label: "New In", href: "/shop?collection=new-in" },
      { label: "Bestsellers", href: "/shop?collection=bestsellers" },
      { label: "Engagement", href: "/shop?collection=engagement" },
      { label: "Gifts", href: "/shop?collection=gifts" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Shipping & Delivery", href: "/help/shipping" },
      { label: "Returns", href: "/help/returns" },
      { label: "Care Guide", href: "/help/care-guide" },
      { label: "FAQ", href: "/help/faq" },
    ],
  },
];

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com", icon: InstagramIcon },
  { label: "Pinterest", href: "https://pinterest.com", icon: PinterestIcon },
  { label: "TikTok", href: "https://tiktok.com", icon: TikTokIcon },
];

export function Footer() {
  return (
    <footer className="gradient-footer border-t border-mauve/25 text-charcoal">
      <Container className="py-8 lg:py-10">
        <div className="grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-6 lg:gap-x-8">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <Logo size="sm" layout="horizontal" showWordmark />
            <p className="mt-3 text-[11px] leading-relaxed text-taupe">
              Fine jewelry for life&apos;s most precious moments.
            </p>
          </div>

          {footerLinks.map((column) => (
            <div key={column.title}>
              <h3 className="text-[9px] font-semibold tracking-[0.2em] text-mauve-deep">
                {column.title.toUpperCase()}
              </h3>
              <ul className="mt-3 space-y-1.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[11px] text-taupe transition-colors hover:text-mauve-deep"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-[9px] font-semibold tracking-[0.2em] text-mauve-deep">
              CONTACT
            </h3>
            <ul className="mt-3 space-y-1.5 text-[11px] text-taupe">
              <li>
                <a
                  href="mailto:concierge@veloura.com"
                  className="transition-colors hover:text-mauve-deep"
                >
                  concierge@veloura.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+18005551234"
                  className="transition-colors hover:text-mauve-deep"
                >
                  +1 (800) 555-1234
                </a>
              </li>
              <li className="leading-relaxed">
                48 Madison Avenue, New York
              </li>
            </ul>
            <div className="mt-4 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-taupe transition-colors hover:text-mauve"
                >
                  <social.icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-mauve/20 pt-5 sm:flex-row">
          <p className="text-[9px] tracking-wider text-taupe">
            © 2024 Veloura. All Rights Reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-5 text-[9px] tracking-[0.1em] text-taupe">
            <Link href="/help/faq" className="transition-colors hover:text-mauve-deep">
              FAQ
            </Link>
            <Link href="/contact" className="transition-colors hover:text-mauve-deep">
              Contact
            </Link>
            <Link href="/help/shipping" className="transition-colors hover:text-mauve-deep">
              Shipping
            </Link>
            <Link href="/help/returns" className="transition-colors hover:text-mauve-deep">
              Returns
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
