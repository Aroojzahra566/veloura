"use client";

import { type ReactNode } from "react";
import { CartProvider } from "../context/CartContext";
import { WishlistProvider } from "../context/WishlistContext";
import { OfferModal } from "./OfferModal";
import { Toast } from "./ui/Toast";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <WishlistProvider>
        {children}
        <Toast />
        <OfferModal />
      </WishlistProvider>
    </CartProvider>
  );
}
