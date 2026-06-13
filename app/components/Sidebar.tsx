"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { shopCategories } from "@/lib/data/products";
import {
  mainNavLinks,
  sidebarAccountLinks,
  isNavActive,
} from "@/lib/navigation";
import { CloseIcon } from "./icons";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  onOpenSearch?: () => void;
}

export function Sidebar({ open, onClose, onOpenSearch }: SidebarProps) {
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-mauve-deep/25 backdrop-blur-sm transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-[300px] max-w-[85vw] flex-col bg-cream-light shadow-2xl transition-transform duration-400 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Navigation menu"
      >
        <div className="flex items-center justify-between border-b border-sand px-6 py-5">
          <span className="font-serif text-sm tracking-[0.3em] text-espresso">
            MENU
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="text-espresso transition-colors hover:text-gold"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 py-6">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSearch?.();
            }}
            className="flex w-full items-center gap-2 rounded-full border border-sand bg-cream px-4 py-2.5 text-left text-sm text-taupe transition-colors hover:border-veloura-rose hover:text-charcoal"
          >
            <span className="text-base leading-none">⌕</span>
            Search jewelry...
          </button>

          <p className="mt-8 text-[10px] font-bold tracking-[0.2em] text-espresso">
            NAVIGATION
          </p>
          <ul className="mt-3 space-y-0.5">
            {mainNavLinks.map((link) => {
              const active = isNavActive(pathname, link.href);
              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={`block border-l-2 py-2.5 pl-4 text-sm font-medium transition-all duration-300 ${
                      active
                        ? "border-gold text-espresso"
                        : "border-transparent text-charcoal hover:border-gold hover:text-espresso"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label.charAt(0) + link.label.slice(1).toLowerCase()}
                  </Link>
                </li>
              );
            })}
          </ul>

          <p className="mt-8 text-[10px] font-bold tracking-[0.2em] text-espresso">
            SHOP BY CATEGORY
          </p>
          <ul className="mt-3 space-y-0.5">
            {shopCategories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={cat.href}
                  onClick={onClose}
                  className="block border-l-2 border-transparent py-2.5 pl-4 text-sm font-medium text-charcoal transition-all duration-300 hover:border-gold hover:text-espresso"
                >
                  {cat.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-[10px] font-bold tracking-[0.2em] text-espresso">
            ACCOUNT
          </p>
          <ul className="mt-3 space-y-0.5">
            {sidebarAccountLinks.map((link) => {
              const active = isNavActive(pathname, link.href);
              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={`block py-2.5 text-sm font-medium transition-colors ${
                      active ? "text-gold" : "text-charcoal hover:text-gold"
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-sand px-6 py-5">
          <p className="text-[10px] font-medium tracking-[0.12em] text-taupe">
            Complimentary shipping worldwide
          </p>
        </div>
      </aside>
    </>
  );
}
