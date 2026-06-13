"use client";

interface QuantitySelectorProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
}

export function QuantitySelector({
  value,
  onChange,
  min = 1,
}: QuantitySelectorProps) {
  return (
    <div className="inline-flex items-center border border-charcoal/20 bg-cream-light">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        className="px-3 py-2 text-sm text-charcoal transition-colors hover:bg-blush"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="min-w-[2.5rem] px-2 text-center text-sm text-charcoal">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        className="px-3 py-2 text-sm text-charcoal transition-colors hover:bg-blush"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
