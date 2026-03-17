import ProductCard from '@/components/ProductCard';
import { getProducts } from '@/services/productService';

export const metadata = {
  title: 'Penumbra Watches — Series 01 Core Collection',
};

export default async function WatchesPage() {
  const products = await getProducts();

  return (
    <div className="container mx-auto px-4 py-24 space-y-16">
      <header className="max-w-3xl mx-auto text-center space-y-6">
        <h1 className="font-display text-5xl uppercase tracking-[0.3em] text-primary">Series 01 — Core Collection</h1>
        <p className="text-lg text-lunar-white/80">
          Three watches. Three expressions of the same idea: time, beautifully restrained. We capped production at 500
          pieces this year not for marketing — simply because that’s how many we can finish perfectly.
        </p>
      </header>

      <div className="grid gap-16 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
