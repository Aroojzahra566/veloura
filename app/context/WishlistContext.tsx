"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/lib/data/products";

export interface WishlistItem {
  slug: string;
  name: string;
  price: number;
  thumbnail: string;
  metal: string;
}

export interface WishlistToast {
  id: number;
  text: string;
  action: "added" | "removed";
}

interface WishlistContextValue {
  items: WishlistItem[];
  toggleItem: (product: Product) => void;
  removeItem: (slug: string) => void;
  isWishlisted: (slug: string) => boolean;
  totalItems: number;
  toast: WishlistToast | null;
  dismissToast: () => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);
const STORAGE_KEY = "veloura-wishlist";

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<WishlistToast | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setItems(JSON.parse(stored));
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const removeItem = useCallback((slug: string) => {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  }, []);

  const toggleItem = useCallback((product: Product) => {
    setItems((prev) => {
      const exists = prev.some((i) => i.slug === product.slug);
      if (exists) {
        setToast({
          id: Date.now(),
          text: `${product.name} removed from wishlist`,
          action: "removed",
        });
        return prev.filter((i) => i.slug !== product.slug);
      }
      setToast({
        id: Date.now(),
        text: `${product.name} saved to wishlist`,
        action: "added",
      });
      return [
        ...prev,
        {
          slug: product.slug,
          name: product.name,
          price: product.price,
          thumbnail: product.thumbnail,
          metal: product.metal,
        },
      ];
    });
  }, []);

  const isWishlisted = useCallback(
    (slug: string) => items.some((i) => i.slug === slug),
    [items]
  );

  const totalItems = items.length;

  const value = useMemo(
    () => ({
      items,
      toggleItem,
      removeItem,
      isWishlisted,
      totalItems,
      toast,
      dismissToast,
    }),
    [items, toggleItem, removeItem, isWishlisted, totalItems, toast, dismissToast]
  );

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
