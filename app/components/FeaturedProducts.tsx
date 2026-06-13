"use client";

import { ProductCard } from "./ProductCard";
import { Container } from "./ui/Container";
import { FadeIn } from "./ui/FadeIn";
import { products } from "@/lib/data/products";

const featuredSlugs = [
  "eternal-sparkle-bangle",
  "celestial-pear-ring",
  "eternal-circles-necklace",
  "eternity-diamond-band",
];

const featured = featuredSlugs
  .map((slug) => products.find((p) => p.slug === slug))
  .filter((p): p is (typeof products)[number] => Boolean(p));

export function FeaturedProducts() {
  return (
    <section className="bg-gradient-to-b from-cream to-rose-blush/20 py-16 lg:py-20">
      <Container>
        <FadeIn className="text-center">
          <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-taupe">
            FEATURED PIECES
          </p>
          <h2 className="mt-3 font-serif text-[2.25rem] leading-tight text-bronze md:text-[2.75rem] lg:text-[3rem]">
            Curated for You
          </h2>
        </FadeIn>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {featured.map((product, index) => (
            <FadeIn key={product.slug} delay={index * 100}>
              <ProductCard product={product} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
