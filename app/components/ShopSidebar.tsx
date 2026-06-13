"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { shopCategories } from "@/lib/data/products";

interface ShopSidebarProps {
  onNavigate?: () => void;
  className?: string;
}

export function ShopSidebar({ onNavigate, className = "" }: ShopSidebarProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category") ?? "all";
  const activeCollection = searchParams.get("collection");

  const collectionLinks = [
    { label: "New In", href: "/shop?collection=new-in" },
    { label: "Bestsellers", href: "/shop?collection=bestsellers" },
    { label: "Engagement", href: "/shop?collection=engagement" },
    { label: "Weddings", href: "/shop?collection=weddings" },
    { label: "Gifts", href: "/shop?collection=gifts" },
  ];

  if (pathname !== "/shop") return null;

  return (
    <aside className={`${className}`}>
      <p className="text-[10px] font-bold tracking-[0.2em] text-espresso">
        SHOP BY CATEGORY
      </p>
      <ul className="mt-4 space-y-1">
        {shopCategories.map((cat) => {
          const isActive =
            !activeCollection &&
            (cat.slug === "all"
              ? !searchParams.get("category")
              : activeCategory === cat.slug);
          return (
            <li key={cat.slug}>
              <Link
                href={cat.href}
                onClick={onNavigate}
                className={`block py-2.5 text-sm transition-all duration-300 ${
                  isActive
                    ? "border-l-2 border-gold pl-4 font-semibold text-espresso"
                    : "pl-4 font-medium text-charcoal hover:border-l-2 hover:border-gold/50 hover:pl-4 hover:text-espresso"
                }`}
              >
                {cat.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <p className="mt-8 text-[10px] font-bold tracking-[0.2em] text-espresso">
        COLLECTIONS
      </p>
      <ul className="mt-4 space-y-1">
        {collectionLinks.map((link) => {
          const collSlug = link.href.split("collection=")[1];
          const isActive = activeCollection === collSlug;
          return (
            <li key={link.label}>
              <Link
                href={link.href}
                onClick={onNavigate}
                className={`block py-2 text-xs transition-all duration-300 ${
                  isActive
                    ? "font-semibold text-espresso"
                    : "font-medium text-charcoal hover:text-gold"
                }`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <Link
        href="/collections"
        onClick={onNavigate}
        className="mt-8 inline-block text-[10px] font-medium tracking-[0.15em] text-charcoal transition-colors hover:text-gold"
      >
        VIEW ALL COLLECTIONS →
      </Link>
    </aside>
  );
}
