import Link from "next/link";
import { ArrowRight, CraftIcon, DiamondIcon, ShieldIcon } from "./icons";
import { Container } from "./ui/Container";
import { FadeIn } from "./ui/FadeIn";

const features = [
  {
    icon: DiamondIcon,
    title: "ETHICALLY SOURCED",
    description: "Responsibly sourced diamonds and gemstones.",
  },
  {
    icon: CraftIcon,
    title: "MASTERFULLY CRAFTED",
    description: "Handcrafted by skilled artisans with precision.",
  },
  {
    icon: ShieldIcon,
    title: "LIFETIME WARRANTY",
    description: "Guaranteed for a lifetime of elegance.",
  },
];

export function Craftsmanship() {
  return (
    <section className="bg-gradient-to-r from-sand/50 via-blush/60 to-warm-beige/50">
      <Container className="grid grid-cols-1 lg:grid-cols-[minmax(280px,1fr)_2fr]">
        <FadeIn className="flex flex-col justify-center border-b border-charcoal/10 px-8 py-12 lg:border-b-0 lg:border-r lg:px-12 lg:py-16">
          <h2 className="font-serif text-[1.75rem] leading-snug text-bronze md:text-[2rem]">
            Exquisite Craftsmanship
          </h2>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-taupe">
            Each piece is a testament to our unwavering commitment to quality,
            passion, and precision.
          </p>
          <Link
            href="/about#craftsmanship"
            className="link-elegant mt-6 inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.2em] text-charcoal"
          >
            OUR STORY
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-3">
          {features.map((feature, index) => (
            <FadeIn
              key={feature.title}
              delay={index * 120}
              className={`group flex flex-col items-center px-6 py-12 text-center transition-colors hover:bg-blush/20 lg:px-8 lg:py-16 ${
                index < features.length - 1
                  ? "border-b border-charcoal/10 sm:border-b-0 sm:border-r sm:border-charcoal/10"
                  : ""
              }`}
            >
              <span className="icon-hover mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-gold/25 bg-cream transition-all duration-300 group-hover:border-gold group-hover:bg-blush group-hover:shadow-md">
                <feature.icon className="h-8 w-8 text-gold" />
              </span>
              <h3 className="text-[10px] font-semibold tracking-[0.18em] text-charcoal">
                {feature.title}
              </h3>
              <p className="mt-3 max-w-[180px] text-xs leading-relaxed text-taupe">
                {feature.description}
              </p>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
