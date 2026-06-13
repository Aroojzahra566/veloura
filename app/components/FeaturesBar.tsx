"use client";

import Link from "next/link";
import { Container } from "./ui/Container";
import { FadeIn } from "./ui/FadeIn";
import { GiftIcon, ReturnIcon, ServiceIcon, TruckIcon } from "./icons";

const features = [
  {
    icon: TruckIcon,
    title: "COMPLIMENTARY SHIPPING",
    description: "Enjoy free worldwide shipping on all orders.",
    href: "/help/shipping",
  },
  {
    icon: ReturnIcon,
    title: "EASY RETURNS",
    description: "Hassle-free returns within 30 days.",
    href: "/help/returns",
  },
  {
    icon: GiftIcon,
    title: "EXCLUSIVE PACKAGING",
    description: "Beautifully packaged for a perfect unboxing.",
    href: "/shop",
  },
  {
    icon: ServiceIcon,
    title: "PERSONALIZED SERVICE",
    description: "Our experts are here to help you find the perfect piece.",
    href: "/contact",
  },
];

export function FeaturesBar() {
  return (
    <section className="border-y border-gold/15 bg-gradient-to-r from-cream via-blush/30 to-cream">
      <Container className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => (
          <FadeIn key={feature.title} delay={index * 100}>
            <Link
              href={feature.href}
              className={`group hover-lift flex flex-col items-center px-8 py-12 text-center transition-colors hover:bg-blush/25 lg:py-14 ${
                index < features.length - 1 ? "lg:border-r lg:border-gold/15" : ""
              } ${index % 2 === 0 && index < features.length - 1 ? "sm:border-r sm:border-gold/15" : ""}`}
            >
              <span className="icon-hover mb-5 flex h-14 w-14 items-center justify-center rounded-full border-2 border-gold/30 bg-cream-light text-bronze shadow-sm transition-all duration-300 group-hover:border-gold group-hover:bg-blush group-hover:text-gold group-hover:shadow-md">
                <feature.icon className="h-7 w-7" />
              </span>
              <h3 className="text-[10px] font-semibold tracking-[0.18em] text-charcoal transition-colors group-hover:text-bronze">
                {feature.title}
              </h3>
              <p className="mt-3 max-w-[200px] text-xs leading-relaxed text-taupe">
                {feature.description}
              </p>
              <span className="mt-3 text-[9px] tracking-[0.15em] text-gold opacity-0 transition-all duration-300 group-hover:opacity-100">
                LEARN MORE →
              </span>
            </Link>
          </FadeIn>
        ))}
      </Container>
    </section>
  );
}
