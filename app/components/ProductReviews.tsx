"use client";

import { Container } from "./ui/Container";
import { FadeIn } from "./ui/FadeIn";
import { StarRating } from "./StarRating";
import {
  getProductRatingSummary,
  getReviewsByProduct,
} from "@/lib/data/reviews";

interface ProductReviewsProps {
  productSlug: string;
}

export function ProductReviews({ productSlug }: ProductReviewsProps) {
  const productReviews = getReviewsByProduct(productSlug);
  const summary = getProductRatingSummary(productSlug);

  if (!summary || productReviews.length === 0) return null;

  return (
    <section className="border-t border-charcoal/10 bg-cream-light py-12 lg:py-16">
      <Container>
      <div className="mx-auto max-w-3xl">
        <FadeIn>
          <p className="text-[10px] font-semibold tracking-[0.22em] text-espresso">
            CUSTOMER REVIEWS
          </p>
          <h2 className="mt-2 font-serif text-2xl text-bronze md:text-3xl">
            What Our Clients Say
          </h2>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="mt-8 flex flex-col gap-6 rounded-sm border border-sand bg-cream p-6 sm:flex-row sm:items-center sm:gap-10">
            <div className="text-center sm:text-left">
              <p className="font-serif text-4xl text-espresso">{summary.average}</p>
              <StarRating rating={summary.average} size="md" className="mt-2 justify-center sm:justify-start" />
              <p className="mt-2 text-xs text-taupe">
                Based on {summary.count} {summary.count === 1 ? "review" : "reviews"}
              </p>
            </div>
            <div className="flex-1 space-y-2">
              {([5, 4, 3, 2, 1] as const).map((star) => {
                const count = summary.distribution[star];
                const pct = summary.count ? (count / summary.count) * 100 : 0;
                return (
                  <div key={star} className="flex items-center gap-3 text-[10px] text-taupe">
                    <span className="w-8">{star} ★</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-sand">
                      <div
                        className="h-full rounded-full bg-gold transition-all duration-700"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="w-6 text-right">{count}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>

        <div className="mt-8 space-y-4">
          {productReviews.map((review, index) => (
            <FadeIn key={review.id} delay={index * 80}>
              <article className="border border-sand bg-cream p-5 transition-shadow duration-300 hover:shadow-md">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <StarRating rating={review.rating} />
                    <h3 className="mt-2 font-serif text-base text-bronze">{review.title}</h3>
                  </div>
                  <p className="text-[10px] text-taupe">{review.date}</p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-taupe">{review.body}</p>
                <p className="mt-4 text-[10px] font-medium tracking-[0.1em] text-charcoal">
                  {review.author}
                  {review.verified && (
                    <span className="ml-2 text-gold">✦ Verified Purchase</span>
                  )}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
      </Container>
    </section>
  );
}
