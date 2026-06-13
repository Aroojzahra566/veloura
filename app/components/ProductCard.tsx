"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "../context/CartContext";
import { StarRating } from "./StarRating";
import { WishlistButton } from "./WishlistButton";
import { formatPrice, type Product } from "@/lib/data/products";
import { getProductRatingSummary } from "@/lib/data/reviews";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const rating = getProductRatingSummary(product.slug);

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
  }

  return (
    <article className="group hover-lift flex h-full flex-col overflow-hidden border border-sand bg-cream-light transition-all duration-500 hover:border-gold/40 hover:shadow-lg">
      <div className="relative">
        <Link href={`/products/${product.slug}`} className="relative block">
          <div className="relative aspect-square overflow-hidden bg-warm-beige">
            <Image
              src={product.thumbnail}
              alt={product.name}
              fill
              className="image-zoom object-cover object-center"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
            {product.badge && (
              <span className="absolute left-3 top-3 bg-cream/95 px-2.5 py-1 text-[9px] font-semibold tracking-[0.15em] text-espresso">
                {product.badge}
              </span>
            )}
          </div>
        </Link>
        <div className="absolute right-3 top-3 opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100">
          <WishlistButton product={product} />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-serif text-lg text-bronze transition-colors group-hover:text-gold">
            {product.name}
          </h3>
        </Link>
        {rating && (
          <StarRating
            rating={rating.average}
            reviewCount={rating.count}
            className="mt-2"
          />
        )}
        <p className="mt-2 flex-1 text-xs leading-relaxed text-taupe line-clamp-2">
          {product.description}
        </p>
        <p className="mt-3 text-sm font-medium text-charcoal">
          {formatPrice(product.price)}
        </p>
        <button
          type="button"
          onClick={handleAddToCart}
          className="btn-pastel btn-interactive mt-4 w-full py-2.5 text-[10px] font-semibold tracking-[0.18em]"
        >
          ADD TO CART
        </button>
      </div>
    </article>
  );
}
