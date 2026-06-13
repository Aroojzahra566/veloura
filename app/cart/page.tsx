"use client";

import Image from "next/image";
import Link from "next/link";
import { PageLayout } from "../components/PageLayout";
import { Container } from "../components/ui/Container";
import { FadeIn } from "../components/ui/FadeIn";
import { QuantitySelector } from "../components/ui/QuantitySelector";
import { useCart } from "../context/CartContext";
import { formatPrice } from "@/lib/data/products";

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCart();

  return (
    <PageLayout>
      <section className="gradient-sand py-16 lg:py-20">
        <Container>
          <FadeIn>
            <h1 className="text-center font-serif text-3xl text-bronze md:text-4xl">
              Your Cart
            </h1>
          </FadeIn>

          {items.length === 0 ? (
            <FadeIn delay={200}>
              <div className="mt-16 text-center">
                <p className="text-taupe">Your cart is empty.</p>
                <Link
                  href="/collections"
                  className="btn-pastel btn-interactive mt-6 inline-block px-8 py-3 text-[10px] font-semibold tracking-[0.2em]"
                >
                  EXPLORE COLLECTIONS
                </Link>
              </div>
            </FadeIn>
          ) : (
            <>
              <FadeIn delay={100}>
                <div className="mt-12 hidden border-b border-charcoal/15 pb-4 text-[10px] font-semibold tracking-[0.18em] text-taupe md:grid md:grid-cols-[2fr_1fr_1fr_1fr_40px] md:gap-4">
                  <span>PRODUCT</span>
                  <span className="text-center">PRICE</span>
                  <span className="text-center">QUANTITY</span>
                  <span className="text-right">TOTAL</span>
                  <span />
                </div>
              </FadeIn>

              <div className="mt-6 space-y-6">
                {items.map((item, index) => (
                  <FadeIn key={item.slug} delay={index * 100}>
                    <div className="hover-lift border border-charcoal/10 bg-cream-light p-4 md:grid md:grid-cols-[2fr_1fr_1fr_1fr_40px] md:items-center md:gap-4 md:border-0 md:bg-transparent md:p-0 md:shadow-none">
                      <div className="flex items-center gap-4">
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-warm-beige">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-serif text-base text-bronze">
                            {item.name}
                          </p>
                          <p className="mt-1 text-xs text-taupe">{item.metal}</p>
                        </div>
                      </div>
                      <p className="mt-3 text-sm text-charcoal md:mt-0 md:text-center">
                        {formatPrice(item.price)}
                      </p>
                      <div className="mt-3 md:mt-0 md:flex md:justify-center">
                        <QuantitySelector
                          value={item.quantity}
                          onChange={(q) => updateQuantity(item.slug, q)}
                        />
                      </div>
                      <p className="mt-3 text-sm font-medium text-charcoal md:mt-0 md:text-right">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeItem(item.slug)}
                        className="mt-3 text-taupe transition-colors hover:text-bronze md:mt-0"
                        aria-label={`Remove ${item.name}`}
                      >
                        ✕
                      </button>
                    </div>
                  </FadeIn>
                ))}
              </div>

              <FadeIn delay={300}>
                <div className="mt-10 flex flex-col gap-8 border-t border-charcoal/15 pt-8 md:flex-row md:justify-between">
                  <div className="flex items-center gap-2 text-xs text-taupe">
                    <span>🎁</span>
                    <span>Add a gift note at checkout</span>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-semibold tracking-[0.18em] text-taupe">
                      SUBTOTAL
                    </p>
                    <p className="mt-2 font-serif text-2xl text-bronze">
                      {formatPrice(subtotal)}
                    </p>
                    <button
                      type="button"
                      className="btn-pastel btn-interactive mt-6 w-full px-10 py-3.5 text-[10px] font-semibold tracking-[0.2em] md:w-auto"
                    >
                      CHECKOUT
                    </button>
                    <p className="mt-3 text-[10px] text-taupe">
                      Complimentary shipping on all orders.
                    </p>
                  </div>
                </div>
              </FadeIn>
            </>
          )}
        </Container>
      </section>
    </PageLayout>
  );
}
