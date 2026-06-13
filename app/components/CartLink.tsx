"use client";

import Link from "next/link";
import { useMounted } from "@/lib/useMounted";
import { useCart } from "../context/CartContext";
import { CartIcon } from "./icons";

export function CartLink() {
  const mounted = useMounted();
  const { totalItems } = useCart();

  return (
    <Link
      href="/cart"
      className="nav-utility-btn nav-utility-btn--icon nav-utility-btn--responsive group relative gap-2"
    >
      <span className="relative flex items-center justify-center">
        <CartIcon className="nav-utility-icon h-[18px] w-[18px]" />
        {mounted && totalItems > 0 && (
          <span className="nav-utility-badge -right-2.5 -top-2.5">
            {totalItems > 9 ? "9+" : totalItems}
          </span>
        )}
      </span>
      <span className="sr-only sm:not-sr-only sm:inline">Cart</span>
    </Link>
  );
}
