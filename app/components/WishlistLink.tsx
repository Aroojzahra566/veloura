"use client";

import Link from "next/link";
import { useMounted } from "@/lib/useMounted";
import { useWishlist } from "../context/WishlistContext";
import { HeartIcon } from "./icons";

export function WishlistLink() {
  const mounted = useMounted();
  const { totalItems } = useWishlist();

  return (
    <Link
      href="/wishlist"
      className="nav-utility-btn nav-utility-btn--icon group relative"
      aria-label={
        mounted && totalItems > 0
          ? `Wishlist, ${totalItems} items`
          : "Wishlist"
      }
    >
      <HeartIcon className="nav-utility-icon h-[18px] w-[18px]" />
      {mounted && totalItems > 0 && (
        <span className="nav-utility-badge -right-1 -top-1">
          {totalItems > 9 ? "9+" : totalItems}
        </span>
      )}
    </Link>
  );
}
