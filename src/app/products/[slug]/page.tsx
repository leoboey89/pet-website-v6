import { products } from "@/data/products";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found" };
  return { title: `${product.name} | Notti Pet Food`, description: product.description[0] };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = products.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 4);
  const frequentlyBought = products.filter((p) => p.id !== product.id && p.category !== product.category).slice(0, 3);

  return <ProductDetailClient product={product} relatedProducts={related} frequentlyBought={frequentlyBought} />;
}
