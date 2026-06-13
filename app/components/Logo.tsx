import Link from "next/link";

const LOGO_SRC = "/images/veloura-logo.svg";

interface LogoProps {
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  layout?: "vertical" | "horizontal";
  className?: string;
  href?: string;
}

const imageSizes = { sm: 32, md: 40, lg: 52 } as const;

const wordmarkClasses = {
  sm: "logo-wordmark logo-wordmark--sm",
  md: "logo-wordmark logo-wordmark--md",
  lg: "logo-wordmark logo-wordmark--lg",
} as const;

const linkLayoutClasses = {
  vertical: "logo-link logo-link--vertical",
  horizontal: "logo-link logo-link--horizontal",
} as const;

export function Logo({
  showWordmark = true,
  size = "md",
  layout = "vertical",
  className = "",
  href = "/",
}: LogoProps) {
  const image = imageSizes[size];

  return (
    <Link
      href={href}
      className={`${linkLayoutClasses[layout]} ${className}`.trim()}
      aria-label="Veloura Home"
    >
      <span className={`logo-frame logo-frame--${size}`}>
        <img
          src={LOGO_SRC}
          alt=""
          width={image}
          height={image}
          decoding="async"
          className="logo-image"
        />
      </span>
      {showWordmark && (
        <span className={wordmarkClasses[size]}>VELOURA</span>
      )}
    </Link>
  );
}
