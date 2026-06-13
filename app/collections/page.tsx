import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "../components/icons";
import { PageLayout } from "../components/PageLayout";
import { Container } from "../components/ui/Container";
import { FadeIn } from "../components/ui/FadeIn";
import { collectionCategories } from "@/lib/data/products";

export const metadata = {
  title: "Our Collections | Veloura",
  description: "Explore Veloura's curated jewelry collections.",
};

export default function CollectionsPage() {
  return (
    <PageLayout>
      <section className="gradient-sand py-16 lg:py-24">
        <Container>
          <FadeIn className="text-center">
            <h1 className="font-serif text-3xl text-bronze md:text-4xl lg:text-5xl">
              Our Collections
            </h1>
            <p className="mx-auto mt-4 max-w-lg font-serif text-sm italic text-taupe md:text-base">
              Discover curated selections crafted for every chapter of your story.
            </p>
          </FadeIn>

          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {collectionCategories.map((category, index) => (
              <FadeIn key={category.slug} delay={index * 100}>
                <Link
                  href={`/products/${category.productSlug}`}
                  className="group hover-lift block overflow-hidden border border-charcoal/10 bg-cream-light shadow-sm"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-warm-beige">
                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      className="image-zoom object-cover"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="gradient-card px-6 py-5 text-center transition-all duration-300 group-hover:opacity-95">
                    <h2 className="font-serif text-lg tracking-[0.15em] text-bronze md:text-xl">
                      {category.title}
                    </h2>
                    <p className="mt-2 inline-flex items-center gap-2 text-[10px] tracking-[0.2em] text-mocha transition-all duration-300 group-hover:gap-3 group-hover:text-bronze">
                      {category.subtitle}
                      <ArrowRight className="h-3 w-3" />
                    </p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>
    </PageLayout>
  );
}
