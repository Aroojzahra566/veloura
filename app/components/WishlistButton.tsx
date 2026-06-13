"use client";

import { useWishlist } from "../context/WishlistContext";
import { HeartIcon } from "./icons";
import type { Product } from "@/lib/data/products";

interface WishlistButtonProps {
  product: Product;
  variant?: "icon" | "text";
  className?: string;
}

export function WishlistButton({
  product,
  variant = "icon",
  className = "",
}: WishlistButtonProps) {
  const { isWishlisted, toggleItem } = useWishlist();
  const active = isWishlisted(product.slug);

  function handleClick(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
  }

  if (variant === "text") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.15em] transition-colors hover:text-gold ${active ? "text-gold" : "text-charcoal"} ${className}`}
        aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
        aria-pressed={active}
      >
        <HeartIcon className="h-4 w-4" filled={active} />
        {active ? "SAVED TO WISHLIST" : "ADD TO WISHLIST"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`flex h-9 w-9 items-center justify-center rounded-full border border-sand bg-cream/90 text-charcoal backdrop-blur-sm transition-all duration-300 hover:border-gold hover:text-gold ${active ? "border-gold text-gold" : ""} ${className}`}
      aria-label={active ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={active}
    >
      <HeartIcon className="h-4 w-4" filled={active} />
    </button>
  );
}
