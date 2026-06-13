"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/app/context/CartContext";
import { Container } from "@/app/components/ui/Container";
import { FadeIn } from "@/app/components/ui/FadeIn";
import { ProductReviews } from "@/app/components/ProductReviews";
import { StarRating } from "@/app/components/StarRating";
import { WishlistButton } from "@/app/components/WishlistButton";
import { QuantitySelector } from "@/app/components/ui/QuantitySelector";
import { formatPrice, type Product } from "@/lib/data/products";
import { getProductRatingSummary } from "@/lib/data/reviews";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const { addItem } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [metal, setMetal] = useState(product.metal);
  const [chainLength, setChainLength] = useState(
    product.chainLength ?? "16 inches"
  );
  const rating = getProductRatingSummary(product.slug);

  function handleAddToCart() {
    addItem(product, quantity);
  }

  return (
    <>
      <section className="bg-cream py-8 sm:py-10 lg:py-16">
        <Container>
          <FadeIn>
            <nav className="mb-6 flex flex-wrap items-center gap-1 text-[10px] tracking-[0.12em] text-taupe sm:mb-8">
              <Link href="/" className="transition-colors hover:text-gold">
                HOME
              </Link>
              <span>/</span>
              <Link
                href="/shop"
                className="transition-colors hover:text-gold"
              >
                SHOP
              </Link>
              <span>/</span>
              <span className="line-clamp-1 text-charcoal">{product.name}</span>
            </nav>
          </FadeIn>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12 xl:grid-cols-[80px_1fr_1fr] xl:gap-10">
            <FadeIn delay={100} className="hidden xl:flex xl:flex-col xl:gap-3">
              {product.images.map((img, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`relative aspect-square w-20 overflow-hidden border-2 transition-all duration-300 ${
                    activeImage === index
                      ? "border-gold"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} view ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </FadeIn>

            <FadeIn delay={150}>
              <div className="relative aspect-[4/5] overflow-hidden bg-warm-beige sm:aspect-[3/4] lg:aspect-auto lg:min-h-[520px]">
                <Image
                  src={product.images[activeImage]}
                  alt={product.name}
                  fill
                  className="object-cover transition-opacity duration-500"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  priority
                />
              </div>
              <div className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1 xl:hidden">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveImage(index)}
                    className={`relative h-16 w-16 shrink-0 overflow-hidden border-2 transition-all duration-300 sm:h-20 sm:w-20 ${
                      activeImage === index ? "border-gold" : "border-sand"
                    }`}
                  >
                    <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            </FadeIn>

            <FadeIn delay={250}>
              <div className="flex flex-col lg:pl-2 xl:pl-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    {product.badge && (
                      <span className="mb-3 inline-block bg-blush px-3 py-1 text-[9px] font-semibold tracking-[0.15em] text-espresso">
                        {product.badge}
                      </span>
                    )}
                    <h1 className="font-serif text-xl leading-tight text-bronze sm:text-2xl md:text-3xl lg:text-4xl">
                      {product.name}
                    </h1>
                  </div>
                  <WishlistButton product={product} className="shrink-0" />
                </div>

                {rating && (
                  <StarRating
                    rating={rating.average}
                    reviewCount={rating.count}
                    showValue
                    size="md"
                    className="mt-4"
                  />
                )}

                <p className="mt-4 text-xl font-medium text-charcoal sm:text-2xl">
                  {formatPrice(product.price)}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-taupe">
                  {product.description}
                </p>

                <div className="mt-8 space-y-5">
                  <div>
                    <label className="text-[10px] font-semibold tracking-[0.18em] text-espresso">
                      METAL
                    </label>
                    <select
                      value={metal}
                      onChange={(e) => setMetal(e.target.value)}
                      className="mt-2 w-full border border-sand bg-cream-light px-4 py-3 text-sm text-charcoal transition-colors focus:border-gold focus:outline-none"
                    >
                      <option>18K Yellow Gold</option>
                      <option>18K White Gold</option>
                      <option>18K Rose Gold</option>
                      <option>Platinum</option>
                    </select>
                  </div>

                  {product.chainLength && (
                    <div>
                      <label className="text-[10px] font-semibold tracking-[0.18em] text-espresso">
                        CHAIN LENGTH
                      </label>
                      <select
                        value={chainLength}
                        onChange={(e) => setChainLength(e.target.value)}
                        className="mt-2 w-full border border-sand bg-cream-light px-4 py-3 text-sm text-charcoal transition-colors focus:border-gold focus:outline-none"
                      >
                        <option>16 inches</option>
                        <option>18 inches</option>
                        <option>20 inches</option>
                      </select>
                    </div>
                  )}

                  <div>
                    <label className="text-[10px] font-semibold tracking-[0.18em] text-espresso">
                      QUANTITY
                    </label>
                    <div className="mt-2">
                      <QuantitySelector value={quantity} onChange={setQuantity} />
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="btn-outline-pink btn-interactive flex-1 px-6 py-3.5 text-[10px] font-semibold tracking-[0.2em]"
                  >
                    ADD TO CART
                  </button>
                  <Link
                    href="/cart"
                    onClick={() => addItem(product, quantity)}
                    className="btn-pastel btn-interactive flex-1 px-6 py-3.5 text-center text-[10px] font-semibold tracking-[0.2em]"
                  >
                    BUY IT NOW
                  </Link>
                </div>

                <WishlistButton
                  product={product}
                  variant="text"
                  className="mt-6"
                />
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      <ProductReviews productSlug={product.slug} />
    </>
  );
}
