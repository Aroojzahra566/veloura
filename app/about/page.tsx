import Image from "next/image";
import Link from "next/link";
import { FAQSection } from "../components/FAQSection";
import { PageLayout } from "../components/PageLayout";
import { Container } from "../components/ui/Container";
import { FadeIn } from "../components/ui/FadeIn";
import { ArrowRight } from "../components/icons";

const values = [
  {
    title: "Ethical Sourcing",
    description:
      "Every diamond and gemstone is responsibly sourced, with full traceability from mine to masterpiece.",
  },
  {
    title: "Artisan Craft",
    description:
      "Our master jewelers bring decades of expertise to every setting, polish, and finishing detail.",
  },
  {
    title: "Timeless Design",
    description:
      "We create pieces meant to be worn, cherished, and passed down through generations.",
  },
  {
    title: "Personal Service",
    description:
      "From bespoke consultations to lifetime care, our concierge team guides you at every step.",
  },
];

const milestones = [
  { year: "2010", event: "Veloura founded in New York with a vision for accessible luxury." },
  { year: "2015", event: "Opened our flagship atelier and introduced the Lumière collection." },
  { year: "2019", event: "Achieved Responsible Jewellery Council certification." },
  { year: "2024", event: "Expanded worldwide with complimentary shipping to 40+ countries." },
];

const team = [
  {
    name: "Elena Marchetti",
    role: "Founder & Creative Director",
    bio: "A third-generation jeweler with a passion for blending heritage techniques with modern design.",
  },
  {
    name: "James Whitfield",
    role: "Master Gemologist",
    bio: "GIA-certified expert overseeing stone selection and quality assurance for every piece.",
  },
  {
    name: "Sofia Laurent",
    role: "Head of Craftsmanship",
    bio: "Leads our team of artisans, ensuring each creation meets Veloura's exacting standards.",
  },
];

export const metadata = {
  title: "About Us | Veloura",
  description: "Discover the story, values, and craftsmanship behind Veloura fine jewelry.",
};

export default function AboutPage() {
  return (
    <PageLayout>
      <section className="relative overflow-hidden gradient-blush py-20 lg:py-28">
        <Container>
          <FadeIn className="max-w-2xl">
            <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-mocha">
              OUR STORY
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-tight text-bronze md:text-5xl lg:text-6xl">
              Where Passion Meets Precision
            </h1>
            <p className="mt-6 text-base leading-relaxed text-taupe md:text-lg">
              Founded on the belief that jewelry should be as meaningful as the
              moments it celebrates, Veloura crafts fine pieces that honor
              life&apos;s most precious chapters — from quiet everyday elegance to
              once-in-a-lifetime milestones.
            </p>
          </FadeIn>
        </Container>
      </section>

      <section id="craftsmanship" className="bg-cream py-16 lg:py-24 scroll-mt-24">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/hero/slide-1.png"
                alt="Veloura artisan crafting jewelry"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-mocha">
              CRAFTSMANSHIP
            </p>
            <h2 className="mt-4 font-serif text-3xl text-bronze md:text-4xl">
              Handcrafted for Eternity
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-taupe">
              Each Veloura piece begins as a vision — sketched by our designers,
              refined by our gemologists, and brought to life by master artisans
              in our atelier. We use only 18K gold and ethically sourced stones,
              with every facet hand-set and every surface hand-polished to
              perfection.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-taupe">
              Our process honors traditional techniques while embracing modern
              precision, resulting in jewelry that feels both timeless and
              distinctly contemporary.
            </p>
            <Link
              href="/collections"
              className="mt-8 inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.2em] text-charcoal transition-colors hover:text-gold"
            >
              EXPLORE OUR COLLECTIONS
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </FadeIn>
        </Container>
      </section>

      <section id="sustainability" className="bg-rose-blush/40 py-16 lg:py-20 scroll-mt-24">
        <Container>
          <FadeIn className="text-center">
            <h2 className="font-serif text-3xl text-bronze">Our Values</h2>
          </FadeIn>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <FadeIn key={value.title} delay={index * 100}>
                <div className="hover-lift h-full border border-charcoal/10 bg-cream-light p-6">
                  <h3 className="font-serif text-lg text-bronze">{value.title}</h3>
                  <p className="mt-3 text-xs leading-relaxed text-taupe">
                    {value.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream py-16 lg:py-24">
        <Container>
          <FadeIn className="text-center">
            <h2 className="font-serif text-3xl text-bronze">Our Journey</h2>
          </FadeIn>
          <div className="mt-12 space-y-0">
            {milestones.map((milestone, index) => (
              <FadeIn key={milestone.year} delay={index * 100}>
                <div className="flex flex-col gap-2 border-b border-charcoal/10 py-6 sm:flex-row sm:items-center sm:gap-12">
                  <span className="font-serif text-2xl text-gold sm:w-24">
                    {milestone.year}
                  </span>
                  <p className="text-sm text-taupe">{milestone.event}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="gradient-sand py-16 lg:py-24">
        <Container>
          <FadeIn className="text-center">
            <h2 className="font-serif text-3xl text-bronze">The People Behind Veloura</h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-taupe">
              A dedicated team of designers, gemologists, and artisans united by
              a shared love of beautiful craftsmanship.
            </p>
          </FadeIn>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {team.map((member, index) => (
              <FadeIn key={member.name} delay={index * 150}>
                <div className="hover-lift border border-charcoal/10 bg-cream p-8 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blush font-serif text-xl text-bronze">
                    {member.name.charAt(0)}
                  </div>
                  <h3 className="mt-5 font-serif text-lg text-bronze">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-[10px] font-semibold tracking-[0.15em] text-gold">
                    {member.role.toUpperCase()}
                  </p>
                  <p className="mt-4 text-xs leading-relaxed text-taupe">
                    {member.bio}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <FAQSection />

      <section className="relative overflow-hidden py-20 lg:py-28">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/hero/slide-3.png)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ivory-blush/80 via-petal-cream/50 to-transparent" />
        <Container className="relative z-10">
          <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-3xl text-berry-velvet md:text-4xl">
            Begin Your Story with Veloura
          </h2>
          <p className="mt-4 text-sm text-taupe">
            Whether you&apos;re celebrating a milestone or treating yourself, we&apos;re
            here to help you find the perfect piece.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/collections"
              className="btn-pastel btn-interactive px-8 py-3 text-[10px] font-semibold tracking-[0.2em]"
            >
              SHOP COLLECTIONS
            </Link>
            <Link
              href="/contact"
              className="btn-outline-pink btn-interactive px-8 py-3 text-[10px] font-semibold tracking-[0.2em]"
            >
              CONTACT US
            </Link>
          </div>
          </FadeIn>
        </Container>
      </section>
    </PageLayout>
  );
}
