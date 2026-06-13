interface StarRatingProps {
  rating: number;
  max?: number;
  size?: "sm" | "md";
  showValue?: boolean;
  reviewCount?: number;
  className?: string;
}

export function StarRating({
  rating,
  max = 5,
  size = "sm",
  showValue = false,
  reviewCount,
  className = "",
}: StarRatingProps) {
  const starSize = size === "sm" ? "text-xs" : "text-base";
  const rounded = Math.round(rating);

  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      <div className={`flex items-center gap-0.5 ${starSize}`} aria-label={`${rating} out of ${max} stars`}>
        {Array.from({ length: max }, (_, i) => {
          const starIndex = i + 1;
          const filled = rounded >= starIndex;
          return (
            <span
              key={starIndex}
              className={`leading-none ${filled ? "text-gold" : "text-sand"}`}
              aria-hidden="true"
            >
              {filled ? "★" : "☆"}
            </span>
          );
        })}
      </div>
      {showValue && (
        <span className="text-xs font-medium text-charcoal">{rating.toFixed(1)}</span>
      )}
      {reviewCount !== undefined && (
        <span className="text-[10px] text-taupe">({reviewCount})</span>
      )}
    </div>
  );
}
