import { type ButtonHTMLAttributes, type ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "outline" | "hero" | "soft";
  size?: "default" | "lg";
}

export function Button({
  children,
  variant = "outline",
  size = "default",
  className = "",
  ...props
}: ButtonProps) {
  const base =
    "btn-interactive inline-flex items-center justify-center font-sans font-semibold uppercase cursor-pointer";
  const sizes = {
    default: "px-8 py-3.5 text-[10px] tracking-[0.22em]",
    lg: "px-10 py-4 text-[11px] tracking-[0.24em]",
  };
  const variants = {
    primary: "btn-pastel text-ivory-blush",
    outline: "btn-outline-pink",
    hero: "btn-pastel text-ivory-blush backdrop-blur-sm",
    soft:
      "bg-petal-cream text-berry-velvet border border-dusty-petal hover:bg-blush-nude hover:border-veloura-rose",
  };

  return (
    <button
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
