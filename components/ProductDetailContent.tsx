'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '@/types';
import { useCartStore } from '@/store/cartStore';

interface ProductDetailContentProps {
  product: Product;
}

const ProductDetailContent: React.FC<ProductDetailContentProps> = ({ product }) => {
  const [reserved, setReserved] = useState(false);
  const addItemToCart = useCartStore((state) => state.addItem);

  const handleReserve = () => {
    addItemToCart(product, 1);
    setReserved(true);
    setTimeout(() => setReserved(false), 2000);
  };

  const ctaText = product.stock > 0 ? (reserved ? 'Reserved' : 'Reserve yours') : 'Join waitlist';

  return (
    <div className="py-16 space-y-24">
      <div className="max-w-5xl mx-auto px-4">
        <div className="relative w-full aspect-[4/5]">
          <Image src={product.imageUrls[0]} alt={product.name} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 1024px" priority />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 space-y-24 text-center">
        <section>
          <h1 className="font-display text-6xl uppercase tracking-[0.3em] text-primary">{product.name}</h1>
          <p className="mt-3 font-mono text-sm text-primary/60">
            Reference {product.referenceCode} · ${product.price.toLocaleString()}
          </p>
          <p className="mt-6 text-xl text-lunar-white/80">We removed everything that wasn’t essential. What remains is everything you need.</p>
          <button
            onClick={handleReserve}
            disabled={product.stock === 0 || reserved}
            className="group mt-8 inline-flex items-center text-primary text-lg disabled:opacity-50"
          >
            {ctaText}
            {!reserved && product.stock > 0 && (
              <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
            )}
          </button>
          <span className="block max-w-full h-px bg-accent mt-3" />
          <Link
            href={`/try-on?watch=${product.id}`}
            className="group mt-4 inline-flex items-center text-primary/60 hover:text-primary text-sm font-body uppercase tracking-[0.2em] transition-colors"
          >
            Try it on
            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </Link>
        </section>

        <section className="space-y-6 text-lg leading-relaxed text-lunar-white/80">
          <p>{product.description}</p>
          <p>Swiss movement, finished by hand in Geneva, with slight imperfections that prove it’s real.</p>
        </section>

        <section className="text-left">
          <details className="group">
            <summary className="font-display text-2xl uppercase tracking-[0.2em] cursor-pointer text-primary">
              Curious about the details? We’re proud of them.
            </summary>
            <div className="font-mono text-sm space-y-3 mt-8 text-primary/80 border-t border-primary/20 pt-8">
              {product.specs.map((spec) => (
                <div key={spec.label} className="flex justify-between gap-6">
                  <span>{spec.label}</span>
                  <span className="text-right">{spec.value}</span>
                </div>
              ))}
            </div>
          </details>
        </section>

        <section className="space-y-12">
          {product.imageUrls.slice(1).map((url, index) => (
            <div key={index} className="relative w-full aspect-[4/5]">
              <Image src={url} alt={`${product.name} detail ${index + 1}`} fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
            </div>
          ))}
        </section>

        <section className="space-y-4">
          <p className="text-2xl text-lunar-white/90">Ready when you are.</p>
          <div className="flex items-center justify-center space-x-4">
            <button
              onClick={handleReserve}
              disabled={product.stock === 0 || reserved}
              className="group inline-flex items-center text-primary text-lg disabled:opacity-50"
            >
              {ctaText}
              {!reserved && product.stock > 0 && (
                <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              )}
            </button>
            <Link href="/watches" className="text-primary/70 hover:text-primary">
              Back to collection
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductDetailContent;
