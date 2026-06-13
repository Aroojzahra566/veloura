"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CloseIcon } from "./icons";

const STORAGE_KEY = "veloura-offer-dismissed";

export function OfferModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem(STORAGE_KEY);
    if (!dismissed) {
      const timer = window.setTimeout(() => setOpen(true), 1200);
      return () => window.clearTimeout(timer);
    }
  }, []);

  function handleClose() {
    setOpen(false);
    localStorage.setItem(STORAGE_KEY, "true");
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-mauve-deep/20 backdrop-blur-sm"
        onClick={handleClose}
        aria-hidden="true"
      />
      <div className="animate-fade-up relative w-full max-w-md border-2 border-gold/40 bg-gradient-to-br from-cream-light via-blush to-sand p-8 shadow-2xl">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close offer"
          className="absolute right-4 top-4 text-taupe transition-colors hover:text-bronze"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <p className="text-[10px] font-semibold tracking-[0.25em] text-gold">
          EXCLUSIVE OFFER
        </p>
        <h2 className="mt-3 font-serif text-3xl text-bronze">
          15% Off Your First Order
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-taupe">
          Join the world of Veloura and enjoy complimentary shipping plus an
          exclusive welcome discount on your first purchase.
        </p>
        <p className="mt-3 font-serif text-lg tracking-widest text-mocha">
          Code: <span className="text-bronze">VELOURA15</span>
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/shop"
            onClick={handleClose}
            className="btn-pastel btn-interactive flex-1 py-3 text-center text-[10px] font-semibold tracking-[0.2em]"
          >
            SHOP NOW
          </Link>
          <button
            type="button"
            onClick={handleClose}
            className="flex-1 border border-charcoal/25 py-3 text-[10px] font-semibold tracking-[0.2em] text-charcoal transition-colors hover:bg-cream"
          >
            MAYBE LATER
          </button>
        </div>
      </div>
    </div>
  );
}
