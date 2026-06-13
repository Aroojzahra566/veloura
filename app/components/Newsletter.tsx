"use client";

import { FormEvent, useState } from "react";
import { Logo } from "./Logo";
import { Container } from "./ui/Container";
import { FadeIn } from "./ui/FadeIn";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    setEmail("");
  }

  return (
    <section className="relative overflow-hidden border-t border-gold/15 py-16 lg:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,230,224,0.8),transparent)]" />
      <Container>
      <FadeIn className="relative mx-auto max-w-2xl text-center">
        <div className="card-glass rounded-sm p-10 shadow-lg">
          <Logo showWordmark={false} size="sm" className="animate-float mx-auto" />
          <h2 className="mt-5 font-serif text-2xl text-bronze md:text-3xl">
            Join the World of Veloura
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-taupe">
            Be the first to discover new collections, exclusive offers, and
            timeless stories.
          </p>

          {submitted ? (
            <p className="mt-8 font-serif text-lg text-bronze">
              Thank you for subscribing ✦
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 border-2 border-charcoal/15 bg-cream/60 px-4 py-3.5 text-sm text-charcoal transition-all placeholder:text-taupe/50 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20"
              />
              <button
                type="submit"
                className="btn-pastel btn-interactive px-8 py-3.5 text-[10px] font-semibold tracking-[0.2em]"
              >
                SUBSCRIBE
              </button>
            </form>
          )}
        </div>
      </FadeIn>
      </Container>
    </section>
  );
}
