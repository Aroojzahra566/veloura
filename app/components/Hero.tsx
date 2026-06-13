"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const HERO_IMAGE = "/hero/hero.png";
const HERO_ALT =
  "Two gold diamond eternity rings on soft cream fabric with white flowers";

export function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 80);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      className="relative w-full overflow-hidden bg-[#f7f3f0]"
      style={{ height: "clamp(420px, 70vh, 740px)" }}
      aria-label="Featured collections"
    >
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt={HERO_ALT}
          fill
          priority
          quality={100}
          className="object-cover object-[72%_center] lg:object-[68%_center]"
          sizes="100vw"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f7f3f0]/70 from-0% via-[#fbf3ef]/35 via-28% to-transparent via-45%" />

      <div className="site-container relative z-10 mx-auto flex h-full w-full max-w-[1400px] items-center">
        <div
          className={`w-full max-w-md transition-all duration-1000 ease-out sm:max-w-lg lg:max-w-xl ${
            loaded ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <p className="hero-eyebrow text-[10px] sm:text-[11px]">
            FINE JEWELRY
          </p>

          <h1 className="hero-title mt-4 text-[2.25rem] sm:mt-5 sm:text-[2.75rem] md:text-[3.15rem] lg:text-[3.75rem]">
            Timeless Beauty.
            <br />
            <span className="hero-title-accent">Handcrafted for</span>
            <br />
            Eternity.
          </h1>

          <p className="hero-description mt-4 max-w-sm text-sm sm:mt-5 sm:max-w-md md:text-[15px]">
            Discover fine jewelry that celebrates life&apos;s most precious
            moments — ethically sourced, artisan made, designed to last forever.
          </p>

          <div className="mt-7 flex flex-col items-start gap-4 sm:mt-8 sm:flex-row sm:items-center sm:gap-6">
            <Link
              href="/collections"
              className="hero-cta btn-hero-primary btn-interactive inline-flex items-center justify-center px-9 py-3.5 text-[10px] uppercase"
            >
              Explore Collection
            </Link>
            <Link
              href="/shop"
              className="hero-cta btn-hero-link text-[10px] text-[#3d2a24] uppercase transition-colors hover:text-[#c4748a]"
            >
              Shop All
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
