import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell from "../../components/SiteShell";
import ProductDetail from "../../components/ProductDetail";
import { getStoreProducts } from "../../lib/store-content";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const products = await getStoreProducts();
  return products.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const products = await getStoreProducts();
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
  const products = await getStoreProducts();
  const product = products.find((item) => item.id === slug);
  if (!product) notFound();

  return <SiteShell><main><ProductDetail product={product} allProducts={products} /></main></SiteShell>;
}
