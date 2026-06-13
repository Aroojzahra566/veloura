import Image from "next/image";
import Link from "next/link";
import { PageLayout } from "../components/PageLayout";
import { Container } from "../components/ui/Container";
import { FadeIn } from "../components/ui/FadeIn";

const articles = [
  {
    title: "The Art of the Halo Setting",
    excerpt:
      "Discover how our artisans craft the perfect halo to amplify your center stone's brilliance.",
    image: "/images/products/halo-engagement-ring.jpg",
    date: "March 2024",
  },
  {
    title: "Choosing the Perfect Engagement Ring",
    excerpt:
      "A guide to metal, stone shape, and setting styles for life's most precious moment.",
    image: "/images/products/solitaire-diamond-ring.jpg",
    date: "February 2024",
  },
  {
    title: "Behind the Atelier Doors",
    excerpt:
      "Step inside our New York workshop where every Veloura piece comes to life.",
    image: "/images/products/heart-pearl-necklace.jpg",
    date: "January 2024",
  },
];

export const metadata = { title: "Journal | Veloura" };

export default function JournalPage() {
  return (
    <PageLayout>
      <section className="gradient-sand py-16 lg:py-24">
        <Container>
          <FadeIn className="text-center">
            <h1 className="font-serif text-3xl text-bronze md:text-4xl">
              The Veloura Journal
            </h1>
            <p className="mx-auto mt-4 max-w-lg text-sm text-taupe">
              Stories of craftsmanship, style, and the moments that make jewelry
              timeless.
            </p>
          </FadeIn>

          <div className="mt-14 space-y-10">
            {articles.map((article, index) => (
              <FadeIn key={article.title} delay={index * 120}>
                <article className="group hover-lift grid grid-cols-1 gap-6 border border-charcoal/10 bg-cream-light sm:grid-cols-[280px_1fr]">
                  <div className="relative aspect-[4/3] overflow-hidden sm:aspect-auto sm:min-h-[200px]">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="image-zoom object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:p-8">
                    <p className="text-[10px] tracking-[0.15em] text-taupe">
                      {article.date.toUpperCase()}
                    </p>
                    <h2 className="mt-2 font-serif text-xl text-bronze transition-colors group-hover:text-gold">
                      {article.title}
                    </h2>
                    <p className="mt-3 text-sm text-taupe">{article.excerpt}</p>
                    <span className="mt-4 text-[10px] tracking-[0.15em] text-charcoal transition-colors group-hover:text-gold">
                      READ MORE →
                    </span>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={400} className="mt-12 text-center">
            <Link
              href="/about"
              className="text-[10px] tracking-[0.18em] text-charcoal hover:text-gold"
            >
              LEARN MORE ABOUT VELOURA →
            </Link>
          </FadeIn>
        </Container>
      </section>
    </PageLayout>
  );
}
