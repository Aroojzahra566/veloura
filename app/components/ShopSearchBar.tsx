"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { SearchIcon } from "./icons";

export function ShopSearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    const trimmed = query.trim();

    if (trimmed) {
      params.set("q", trimmed);
    } else {
      params.delete("q");
    }

    const qs = params.toString();
    router.push(qs ? `/shop?${qs}` : "/shop");
  }

  return (
    <form onSubmit={handleSubmit} className="relative max-w-xl">
      <SearchIcon className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-taupe" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by name, style, or metal..."
        className="w-full rounded-full border border-sand bg-cream-light py-3 pr-24 pl-11 text-sm text-charcoal outline-none transition-colors placeholder:text-taupe/70 focus:border-veloura-rose focus:ring-1 focus:ring-veloura-rose/30"
        aria-label="Search jewelry"
      />
      <button
        type="submit"
        className="absolute top-1/2 right-1.5 -translate-y-1/2 rounded-full bg-gradient-to-r from-veloura-rose to-berry-velvet px-4 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-ivory-blush uppercase transition-opacity hover:opacity-90"
      >
        Search
      </button>
    </form>
  );
}
