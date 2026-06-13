"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { formatPrice, searchProducts } from "@/lib/data/products";
import { CloseIcon, SearchIcon } from "./icons";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchProducts(query).slice(0, 6);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  function goToResults(term: string) {
    const q = term.trim();
    if (!q) return;
    onClose();
    router.push(`/shop?q=${encodeURIComponent(q)}`);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    goToResults(query);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[85] flex items-start justify-center px-4 pt-20 sm:pt-28">
      <div
        className="absolute inset-0 bg-mauve-deep/30 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="animate-fade-up relative w-full max-w-2xl overflow-hidden rounded-sm border border-rose-blush bg-cream-light shadow-2xl">
        <form onSubmit={handleSubmit} className="border-b border-sand">
          <div className="flex items-center gap-3 px-4 py-4 sm:px-5">
            <SearchIcon className="nav-utility-icon h-5 w-5 shrink-0" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search necklaces, rings, earrings..."
              className="min-w-0 flex-1 bg-transparent font-sans text-sm text-charcoal outline-none placeholder:text-taupe/70"
              aria-label="Search jewelry"
              autoComplete="off"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="shrink-0 text-taupe transition-colors hover:text-bronze"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
        </form>

        <div className="max-h-[min(60vh,420px)] overflow-y-auto">
          {query.trim() && results.length === 0 && (
            <p className="px-5 py-8 text-center text-sm text-taupe">
              No pieces found for &ldquo;{query.trim()}&rdquo;
            </p>
          )}

          {results.length > 0 && (
            <ul className="divide-y divide-sand/80">
              {results.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-4 px-4 py-3 transition-colors hover:bg-petal-cream/60 sm:px-5"
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-sm bg-warm-beige">
                      <Image
                        src={product.thumbnail}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-serif text-sm text-bronze">
                        {product.name}
                      </p>
                      <p className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-taupe">
                        {product.category}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-medium text-charcoal">
                      {formatPrice(product.price)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {query.trim() && results.length > 0 && (
            <button
              type="button"
              onClick={() => goToResults(query)}
              className="w-full border-t border-sand px-5 py-4 text-center text-[10px] font-semibold tracking-[0.2em] text-berry-velvet uppercase transition-colors hover:bg-petal-cream/50 hover:text-veloura-rose"
            >
              View all results for &ldquo;{query.trim()}&rdquo;
            </button>
          )}

          {!query.trim() && (
            <p className="px-5 py-8 text-center text-xs text-taupe">
              Try &ldquo;emerald ring&rdquo;, &ldquo;pearl necklace&rdquo;, or
              &ldquo;gift&rdquo;
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
