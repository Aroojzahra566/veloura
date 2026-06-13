import { notFound } from "next/navigation";
import { PageLayout } from "@/app/components/PageLayout";
import { getProduct, products } from "@/lib/data/products";
import { ProductDetail } from "./ProductDetail";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Product | Veloura" };
  return {
    title: `${product.name} | Veloura`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <PageLayout>
      <ProductDetail product={product} />
    </PageLayout>
  );
}
