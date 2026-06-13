import Image from "next/image";
import Link from "next/link";
import { Container } from "./ui/Container";

const ENGAGEMENT_RING_IMAGE = "/images/products/rings/ring-engagement-elegance.jpg";

export function PromiseOfLove() {
  return (
    <section className="bg-warm-beige">
      <Container className="grid grid-cols-1 lg:grid-cols-2">
        <div className="flex flex-col justify-center py-16 lg:py-20">
          <p className="text-[10px] font-medium tracking-[0.25em] uppercase text-taupe">
            A PROMISE OF LOVE
          </p>
          <h2 className="mt-4 font-serif text-[2.25rem] leading-tight text-bronze md:text-[2.75rem] lg:text-[3.25rem]">
            For Life&apos;s Most
            <br />
            Precious Moments
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-taupe md:text-base">
            Celebrate your forever with handcrafted engagement rings — each
            stone hand-selected and set in 18K gold for a brilliance that lasts
            generations.
          </p>
          <div className="mt-8">
            <Link
              href="/shop?collection=engagement"
              className="btn-interactive btn-outline-pink inline-flex items-center justify-center px-8 py-3.5 text-[10px] font-semibold tracking-[0.22em] uppercase"
            >
              Discover Engagement Rings
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[420px]">
          <Image
            src={ENGAGEMENT_RING_IMAGE}
            alt="Brilliant-cut diamond engagement ring in a polished gold halo setting"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </Container>
    </section>
  );
}
