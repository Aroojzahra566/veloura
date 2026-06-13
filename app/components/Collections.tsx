import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "./icons";
import { Container } from "./ui/Container";

const collections = [
  {
    name: "NECKLACES",
    description: "Timeless pieces that elevate every moment.",
    href: "/shop?category=necklaces",
    image: "/images/products/solitaire-necklace.jpg",
    alt: "Gold solitaire diamond necklace",
  },
  {
    name: "RINGS",
    description: "Symbols of love, crafted to last forever.",
    href: "/shop?category=rings",
    image: "/images/products/engagement-ring.jpg",
    alt: "Gold engagement ring with halo setting",
  },
  {
    name: "EARRINGS",
    description: "Delicate accents for everyday elegance.",
    href: "/shop?category=earrings",
    image: "/images/products/diamond-hoop-earrings.jpg",
    alt: "Gold diamond hoop earrings",
  },
  {
    name: "BRACELETS",
    description: "Refined adornments for the wrist.",
    href: "/shop?category=bracelets",
    image: "/images/products/knot-bangle.jpg",
    alt: "Rose gold diamond knot bangle",
  },
];

export function Collections() {
  return (
    <section className="bg-gradient-to-b from-warm-beige/60 to-blush/40 py-16 lg:py-20">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-taupe">
              OUR COLLECTIONS
            </p>
            <h2 className="mt-3 font-serif text-[2rem] leading-tight text-bronze md:text-[2.5rem] lg:text-[2.75rem]">
              Elegance in Every Detail
            </h2>
          </div>
          <Link
            href="/collections"
            className="btn-pastel btn-interactive inline-flex shrink-0 items-center gap-2 px-6 py-3 text-[10px] font-semibold tracking-[0.2em]"
          >
            VIEW ALL COLLECTIONS
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {collections.map((item) => (
            <article
              key={item.name}
              className="group hover-lift overflow-hidden border-2 border-gold/25 bg-sand/30 shadow-md transition-all duration-300 hover:border-gold/60 hover:shadow-xl"
            >
              <Link href={item.href} className="block">
                <div className="relative aspect-square overflow-hidden border-b border-charcoal/10 bg-warm-beige">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    className="image-zoom object-cover object-center"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 ring-1 ring-inset ring-gold/0 transition-all duration-300 group-hover:ring-gold/20" />
                </div>
              </Link>
              <div className="border-t border-charcoal/5 bg-gradient-to-b from-cream-light to-blush/20 p-5">
                <h3 className="text-[10px] font-semibold tracking-[0.18em] text-charcoal">
                  {item.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-taupe">
                  {item.description}
                </p>
                <Link
                  href={item.href}
                  className="mt-4 inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.2em] text-charcoal transition-all duration-300 group-hover:gap-3 group-hover:text-gold"
                >
                  SHOP NOW
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
