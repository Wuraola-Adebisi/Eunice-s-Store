import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell from "../../components/SiteShell";
import ProductDetail from "../../components/ProductDetail";
import { products } from "../../lib/products";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.slice(0, 2).map((product) => ({ slug: product.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.id === slug);
  if (!product) return { title: "Piece not found" };
  return {
    title: product.name,
    description: product.description,
    openGraph: { title: product.name, description: product.description, images: [product.image] },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const catalogue = products.slice(0, 2);
  const product = catalogue.find((item) => item.id === slug);
  if (!product) notFound();
  return <SiteShell><main><ProductDetail product={product} allProducts={catalogue} /></main></SiteShell>;
}
