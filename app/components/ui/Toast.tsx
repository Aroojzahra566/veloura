"use client";

import Link from "next/link";
import { useCart } from "@/app/context/CartContext";
import { useWishlist } from "@/app/context/WishlistContext";

export function Toast() {
  const { toast: cartToast, dismissToast: dismissCart } = useCart();
  const { toast: wishlistToast, dismissToast: dismissWishlist } = useWishlist();

  const toast = cartToast ?? wishlistToast;
  const dismiss = cartToast ? dismissCart : dismissWishlist;
  const isWishlist = !cartToast && !!wishlistToast;

  if (!toast) return null;

  return (
    <div
      className="animate-fade-up fixed bottom-6 left-4 right-4 z-[100] mx-auto flex max-w-sm items-center gap-4 border border-gold/30 bg-cream-light px-5 py-4 shadow-lg sm:left-auto sm:right-6"
      role="status"
      aria-live="polite"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blush text-sm text-bronze">
        {isWishlist ? "♥" : "✓"}
      </span>
      <div className="flex-1 min-w-0">
        <p className="truncate text-sm font-medium text-bronze">{toast.text}</p>
        <Link
          href={isWishlist ? "/wishlist" : "/cart"}
          onClick={dismiss}
          className="mt-1 inline-block text-[10px] tracking-[0.15em] text-gold transition-colors hover:text-bronze"
        >
          {isWishlist ? "VIEW WISHLIST →" : "VIEW CART →"}
        </Link>
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss"
        className="shrink-0 text-taupe transition-colors hover:text-charcoal"
      >
        ✕
      </button>
    </div>
  );
}
