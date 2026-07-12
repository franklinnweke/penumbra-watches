import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import ProductDetailContent from '@/components/ProductDetailContent';
import { getProductById, getProducts } from '@/services/productService';

interface WatchPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: WatchPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProductById(id);
  
  if (!product) {
    return {
      title: 'Watch Not Found — Penumbra Watches',
    };
  }

  return {
    title: `${product.name} — Series 01 Core Collection`,
    description: product.cardDescription,
    openGraph: {
      title: `${product.name} — Penumbra Watches`,
      description: product.cardDescription,
      images: [
        {
          url: product.imageUrls[0],
          width: 800,
          height: 1000,
          alt: product.name,
        },
      ],
    },
  };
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
