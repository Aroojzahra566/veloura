import Link from "next/link";
import { Container } from "./ui/Container";
import { FadeIn } from "./ui/FadeIn";

interface HelpPageProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function HelpPage({ title, subtitle, children }: HelpPageProps) {
  return (
    <section className="gradient-blush py-16 lg:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <nav className="mb-8 text-[10px] tracking-[0.15em] text-taupe">
              <Link href="/" className="hover:text-gold">
                HOME
              </Link>
              <span className="mx-2">/</span>
              <span className="text-charcoal">HELP</span>
            </nav>
            <h1 className="font-serif text-3xl text-bronze md:text-4xl">{title}</h1>
            <p className="mt-4 text-sm text-taupe">{subtitle}</p>
          </FadeIn>
          <FadeIn delay={150}>
            <div className="mt-10 space-y-6 text-sm leading-relaxed text-taupe">
              {children}
            </div>
          </FadeIn>
          <FadeIn delay={250}>
            <p className="mt-12 text-center">
              <Link
                href="/contact"
                className="text-[10px] tracking-[0.18em] text-charcoal transition-colors hover:text-gold"
              >
                STILL NEED HELP? CONTACT US →
              </Link>
            </p>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
