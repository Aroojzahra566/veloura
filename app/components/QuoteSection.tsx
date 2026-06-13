import Image from "next/image";
import { Container } from "./ui/Container";

export function QuoteSection() {
  return (
    <section className="bg-warm-beige">
      <Container className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center py-16 lg:py-20">
          <span className="font-serif text-4xl leading-none text-gold md:text-5xl">
            &ldquo;
          </span>
          <blockquote className="mt-4 font-serif text-2xl leading-snug text-bronze md:text-[1.75rem] lg:text-3xl">
            Jewelry is not just an accessory, it&apos;s the reflection of your
            story.
          </blockquote>
          <cite className="mt-6 font-serif text-base not-italic text-gold">
            — Veloura
          </cite>
        </div>

        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[380px]">
          <Image
            src="/hero/slide-2.png"
            alt="Gold diamond ring with intricate halo setting on silk"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </Container>
    </section>
  );
}
