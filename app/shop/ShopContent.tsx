"use client";

import { useSearchParams } from "next/navigation";
import { ProductCard } from "../components/ProductCard";
import { ShopSearchBar } from "../components/ShopSearchBar";
import { ShopSidebar } from "../components/ShopSidebar";
import { Container } from "../components/ui/Container";
import { FadeIn } from "../components/ui/FadeIn";
import { categoryLabels, getShopProducts } from "@/lib/data/products";

const categoryTabs = [
  { label: "All", href: "/shop" },
  { label: "Necklaces", href: "/shop?category=necklaces" },
  { label: "Rings", href: "/shop?category=rings" },
  { label: "Earrings", href: "/shop?category=earrings" },
  { label: "Bracelets", href: "/shop?category=bracelets" },
];

const collectionTabs = [
  { label: "New In", href: "/shop?collection=new-in" },
  { label: "Bestsellers", href: "/shop?collection=bestsellers" },
  { label: "Engagement", href: "/shop?collection=engagement" },
  { label: "Gifts", href: "/shop?collection=gifts" },
];

export function ShopContent() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") ?? undefined;
  const collection = searchParams.get("collection") ?? undefined;
  const query = searchParams.get("q")?.trim() ?? "";

  const products = getShopProducts({ category, collection, query });

  const title = query
    ? `Search: “${query}”`
    : collection
      ? collection.replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())
      : categoryLabels[category ?? "all"] ?? "All Jewelry";

  function isActiveTab(href: string) {
    if (query) return false;
    const url = new URL(href, "http://localhost");
    const tabCategory = url.searchParams.get("category");
    const tabCollection = url.searchParams.get("collection");
    if (tabCollection) return collection === tabCollection;
    if (tabCategory) return category === tabCategory;
    return !category && !collection;
  }

  return (
    <section className="gradient-sand py-8 sm:py-10 lg:py-14">
      <Container>
        <FadeIn>
          <h1 className="font-serif text-2xl text-bronze sm:text-3xl md:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-taupe">
            {products.length} {products.length === 1 ? "piece" : "pieces"}{" "}
            found
            {query && (category || collection) ? " in this filter" : ""}
          </p>
          <div className="mt-6">
            <ShopSearchBar />
          </div>
        </FadeIn>

        <div className="mt-8 flex flex-col gap-8 lg:mt-10 lg:flex-row lg:gap-14">
          <div className="hidden w-56 shrink-0 lg:block">
            <ShopSidebar />
          </div>

          <div className="min-w-0 flex-1">
            <div className="mb-6 space-y-3 lg:hidden">
              <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 scrollbar-hide">
                {categoryTabs.map((tab) => (
                  <a
                    key={tab.label}
                    href={tab.href}
                    className={`shrink-0 rounded-full border px-4 py-2 text-[10px] tracking-[0.12em] transition-all duration-300 ${
                      isActiveTab(tab.href)
                        ? "border-mauve bg-mauve-light text-mauve-deep"
                        : "border-sand bg-cream-light text-charcoal hover:border-gold"
                    }`}
                  >
                    {tab.label.toUpperCase()}
                  </a>
                ))}
              </div>
              <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 scrollbar-hide">
                {collectionTabs.map((tab) => (
                  <a
                    key={tab.label}
                    href={tab.href}
                    className={`shrink-0 rounded-full border px-4 py-2 text-[10px] tracking-[0.12em] transition-all duration-300 ${
                      isActiveTab(tab.href)
                        ? "border-gold bg-gold/15 text-espresso"
                        : "border-sand bg-cream text-taupe hover:border-gold hover:text-charcoal"
                    }`}
                  >
                    {tab.label.toUpperCase()}
                  </a>
                ))}
              </div>
            </div>

            {products.length === 0 ? (
              <p className="py-16 text-center text-taupe sm:py-20">
                {query
                  ? `No pieces found for “${query}”. Try another search term.`
                  : "No items found in this category."}
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
                {products.map((product, index) => (
                  <FadeIn key={product.slug} delay={index * 60}>
                    <ProductCard product={product} />
                  </FadeIn>
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
