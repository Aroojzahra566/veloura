"use client";

import { FormEvent, useState } from "react";
import { FAQSection } from "../components/FAQSection";
import { PageLayout } from "../components/PageLayout";
import { Container } from "../components/ui/Container";
import { FadeIn } from "../components/ui/FadeIn";
import {
  InstagramIcon,
  PinterestIcon,
  TikTokIcon,
} from "../components/icons";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <PageLayout>
      <section className="gradient-blush py-16 lg:py-24">
        <Container>
          <FadeIn className="text-center">
            <h1 className="font-serif text-3xl text-bronze md:text-4xl">
              Get In Touch
            </h1>
            <p className="mt-4 text-sm text-taupe">
              We are here to help you with anything you need.
            </p>
          </FadeIn>

          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <FadeIn delay={100}>
              <div className="space-y-8">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-charcoal">
                    EMAIL
                  </p>
                  <a
                    href="mailto:concierge@veloura.com"
                    className="mt-2 block text-sm text-taupe transition-colors hover:text-gold"
                  >
                    concierge@veloura.com
                  </a>
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-charcoal">
                    PHONE
                  </p>
                  <a
                    href="tel:+18005551234"
                    className="mt-2 block text-sm text-taupe transition-colors hover:text-gold"
                  >
                    +1 (800) 555-1234
                  </a>
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-charcoal">
                    ADDRESS
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-taupe">
                    48 Madison Avenue, Suite 1200
                    <br />
                    New York, NY 10022
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.18em] text-charcoal">
                    FOLLOW US
                  </p>
                  <div className="mt-4 flex gap-5">
                    <a
                      href="#"
                      aria-label="Instagram"
                      className="text-bronze transition-colors hover:text-gold"
                    >
                      <InstagramIcon className="h-5 w-5" />
                    </a>
                    <a
                      href="#"
                      aria-label="Pinterest"
                      className="text-bronze transition-colors hover:text-gold"
                    >
                      <PinterestIcon className="h-5 w-5" />
                    </a>
                    <a
                      href="#"
                      aria-label="TikTok"
                      className="text-bronze transition-colors hover:text-gold"
                    >
                      <TikTokIcon className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              {submitted ? (
                <div className="flex h-full items-center justify-center border border-gold/30 bg-cream-light p-10 text-center">
                  <p className="font-serif text-lg text-bronze">
                    Thank you for reaching out. Our team will respond within 24
                    hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <input
                    type="text"
                    placeholder="Your Name"
                    required
                    className="w-full border border-charcoal/20 bg-cream/60 px-4 py-3.5 text-sm text-charcoal placeholder:text-taupe/60 transition-colors focus:border-gold focus:outline-none"
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    className="w-full border border-charcoal/20 bg-cream/60 px-4 py-3.5 text-sm text-charcoal placeholder:text-taupe/60 transition-colors focus:border-gold focus:outline-none"
                  />
                  <textarea
                    placeholder="Your Message"
                    required
                    rows={5}
                    className="w-full resize-none border border-charcoal/20 bg-cream/60 px-4 py-3.5 text-sm text-charcoal placeholder:text-taupe/60 transition-colors focus:border-gold focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="btn-pastel btn-interactive w-full py-3.5 text-[10px] font-semibold tracking-[0.2em]"
                  >
                    SEND MESSAGE
                  </button>
                </form>
              )}
            </FadeIn>
          </div>
        </Container>
      </section>

      <FAQSection />

      <section className="relative h-[320px] overflow-hidden lg:h-[400px]">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/hero/slide-2.png)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ivory-blush/85 via-petal-cream/45 to-transparent" />
        <FadeIn className="relative z-10 flex h-full items-center">
          <Container>
            <div>
            <h2 className="font-serif text-3xl text-berry-velvet md:text-4xl">
              Every Moment. Made Timeless.
            </h2>
            <a
              href="/collections"
              className="btn-pastel btn-interactive mt-6 inline-block px-8 py-3 text-[10px] font-semibold tracking-[0.2em]"
            >
              DISCOVER COLLECTION
            </a>
            </div>
          </Container>
        </FadeIn>
      </section>
    </PageLayout>
  );
}
