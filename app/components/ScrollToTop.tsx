"use client";

import { useEffect, useState } from "react";

export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 500);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className="btn-interactive fixed bottom-24 right-6 z-50 flex h-11 w-11 items-center justify-center rounded-full border-2 border-gold/50 bg-cream-light text-bronze shadow-lg transition-all hover:border-gold hover:bg-blush hover:text-gold lg:bottom-8"
    >
      ↑
    </button>
  );
}
