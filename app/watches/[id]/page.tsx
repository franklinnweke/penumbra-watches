import { notFound } from 'next/navigation';
import ProductDetailContent from '@/components/ProductDetailContent';
import { getProductById, getProducts } from '@/services/productService';

interface WatchPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({ id: product.id }));
}

export default async function WatchPage({ params }: WatchPageProps) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return <ProductDetailContent product={product} />;
}
