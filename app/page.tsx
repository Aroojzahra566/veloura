import { Craftsmanship } from "./components/Craftsmanship";
import { Collections } from "./components/Collections";
import { FeaturedProducts } from "./components/FeaturedProducts";
import { FeaturesBar } from "./components/FeaturesBar";
import { Newsletter } from "./components/Newsletter";
import { PageLayout } from "./components/PageLayout";
import { Hero } from "./components/Hero";
import { PromiseOfLove } from "./components/PromiseOfLove";
import { QuoteSection } from "./components/QuoteSection";

export default function Home() {
  return (
    <PageLayout>
      <Hero />
      <Craftsmanship />
      <Collections />
      <PromiseOfLove />
      <FeaturedProducts />
      <QuoteSection />
      <FeaturesBar />
      <Newsletter />
    </PageLayout>
  );
}
