import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wishlist | Veloura",
  description: "Your saved Veloura pieces.",
};

export default function WishlistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
