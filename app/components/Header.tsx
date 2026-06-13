"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { mainNavLinks, isNavActive } from "@/lib/navigation";
import { CartLink } from "./CartLink";
import { Logo } from "./Logo";
import { SearchModal } from "./SearchModal";
import { WishlistLink } from "./WishlistLink";
import { MenuIcon, SearchIcon } from "./icons";
import { Sidebar } from "./Sidebar";

export function Header() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="w-full">
        <div className="gradient-announcement border-b border-mauve/20 px-3 py-2 text-center">
          <p className="text-[9px] font-medium tracking-[0.18em] uppercase text-mauve-deep sm:text-[10px] sm:tracking-[0.24em]">
            <span className="hidden sm:inline">✦ Complimentary Worldwide Shipping &amp; Returns ✦</span>
            <span className="sm:hidden">✦ Free Shipping &amp; Returns ✦</span>
          </p>
        </div>

        <nav className="gradient-nav border-b border-rose-blush">
          <div className="site-container mx-auto grid w-full max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center gap-3 py-3 sm:gap-4 sm:py-4 lg:py-[18px]">
            <div className="flex min-w-0 items-center gap-4 lg:gap-8">
              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setSidebarOpen(true)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-rose-blush bg-cream-light text-charcoal transition-all hover:border-mauve hover:bg-pastel-pink lg:hidden"
              >
                <MenuIcon />
              </button>

              <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
                {mainNavLinks.map((link) => {
                  const active = isNavActive(pathname, link.href);
                  return (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className={`nav-link ${active ? "text-gold" : ""}`}
                        aria-current={active ? "page" : undefined}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <Logo size="lg" layout="horizontal" className="justify-self-center" />

            <div className="flex min-w-0 items-center justify-end gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="nav-utility-btn nav-utility-btn--pill nav-utility-btn--responsive group"
                aria-label="Open search"
              >
                <SearchIcon className="nav-utility-icon h-[18px] w-[18px]" />
                <span className="hidden md:inline">Search</span>
              </button>
              <WishlistLink />
              <CartLink />
            </div>
          </div>
        </nav>
      </header>

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
