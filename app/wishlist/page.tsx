"use client";

import Image from "next/image";
import Link from "next/link";
import { PageLayout } from "../components/PageLayout";
import { Container } from "../components/ui/Container";
import { FadeIn } from "../components/ui/FadeIn";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { getProduct, formatPrice } from "@/lib/data/products";

export default function WishlistPage() {
  const { items, removeItem } = useWishlist();
  const { addItem } = useCart();

  return (
    <PageLayout>
      <section className="gradient-sand py-12 lg:py-16">
        <Container>
          <FadeIn>
            <h1 className="text-center font-serif text-2xl text-bronze sm:text-3xl md:text-4xl">
              Your Wishlist
            </h1>
            <p className="mt-3 text-center text-sm text-taupe">
              {items.length === 0
                ? "Save pieces you love and return anytime."
                : `${items.length} saved ${items.length === 1 ? "piece" : "pieces"}`}
            </p>
          </FadeIn>

          {items.length === 0 ? (
            <FadeIn delay={150}>
              <div className="mt-14 text-center">
                <p className="text-4xl text-gold/40">♡</p>
                <p className="mt-4 text-taupe">Your wishlist is empty.</p>
                <Link
                  href="/shop"
                  className="btn-pastel btn-interactive mt-6 inline-block px-8 py-3 text-[10px] font-semibold tracking-[0.2em]"
                >
                  BROWSE JEWELRY
                </Link>
              </div>
            </FadeIn>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item, index) => {
                const product = getProduct(item.slug);
                return (
                  <FadeIn key={item.slug} delay={index * 80}>
                    <article className="hover-lift flex flex-col overflow-hidden border border-sand bg-cream-light">
                      <Link
                        href={`/products/${item.slug}`}
                        className="relative aspect-square overflow-hidden bg-warm-beige"
                      >
                        <Image
                          src={item.thumbnail}
                          alt={item.name}
                          fill
                          className="image-zoom object-cover"
                          sizes="(max-width: 640px) 100vw, 33vw"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col p-5">
                        <Link href={`/products/${item.slug}`}>
                          <h2 className="font-serif text-base text-bronze transition-colors hover:text-gold">
                            {item.name}
                          </h2>
                        </Link>
                        <p className="mt-1 text-xs text-taupe">{item.metal}</p>
                        <p className="mt-3 text-sm font-medium text-charcoal">
                          {formatPrice(item.price)}
                        </p>
                        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                          {product && (
                            <button
                              type="button"
                              onClick={() => addItem(product, 1)}
                              className="btn-pastel btn-interactive flex-1 py-2.5 text-[10px] font-semibold tracking-[0.16em]"
                            >
                              ADD TO CART
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => removeItem(item.slug)}
                            className="flex-1 py-2.5 text-[10px] tracking-[0.14em] text-taupe transition-colors hover:text-charcoal"
                          >
                            REMOVE
                          </button>
                        </div>
                      </div>
                    </article>
                  </FadeIn>
                );
              })}
            </div>
          )}
        </Container>
      </section>
    </PageLayout>
  );
}
