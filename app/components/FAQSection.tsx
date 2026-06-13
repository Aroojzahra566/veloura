"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "./ui/Container";
import { FadeIn } from "./ui/FadeIn";

const faqs = [
  {
    q: "Do you offer complimentary shipping?",
    a: "Yes — every Veloura order includes complimentary insured express shipping worldwide.",
  },
  {
    q: "What is your return policy?",
    a: "We offer hassle-free returns within 30 days. Items must be unworn and in original packaging.",
  },
  {
    q: "Are your diamonds ethically sourced?",
    a: "All diamonds and gemstones are responsibly sourced with full traceability. We are RJC certified.",
  },
  {
    q: "Can I customize a piece?",
    a: "Many pieces can be customized with different metals and chain lengths. Contact our concierge for bespoke requests.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-y border-charcoal/10 bg-gradient-to-b from-cream-light to-blush/20 py-16 lg:py-20">
      <Container>
        <div className="mx-auto max-w-3xl">
        <FadeIn className="text-center">
          <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-taupe">
            FAQ
          </p>
          <h2 className="mt-3 font-serif text-2xl text-bronze md:text-3xl">
            Frequently Asked Questions
          </h2>
        </FadeIn>

        <div className="mt-10 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <FadeIn key={faq.q} delay={index * 80}>
                <div className="overflow-hidden border border-charcoal/15 bg-cream-light transition-shadow duration-300 hover:shadow-md">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between px-5 py-4 text-left"
                  >
                    <span className="font-serif text-sm text-bronze md:text-base">
                      {faq.q}
                    </span>
                    <span
                      className={`ml-4 shrink-0 text-gold transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    >
                      +
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-charcoal/10 px-5 pb-4 pt-3 text-xs leading-relaxed text-taupe md:text-sm">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={400} className="mt-8 text-center">
          <Link
            href="/help/faq"
            className="text-[10px] tracking-[0.18em] text-charcoal transition-colors hover:text-gold"
          >
            VIEW ALL FAQS →
          </Link>
        </FadeIn>
        </div>
      </Container>
    </section>
  );
}
