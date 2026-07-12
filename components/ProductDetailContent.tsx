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
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const addItemToCart = useCartStore((state) => state.addItem);

  const handleReserve = () => {
    addItemToCart(product, 1);
    setReserved(true);
    setTimeout(() => setReserved(false), 2000);
  };

  const ctaText = product.stock > 0 ? (reserved ? 'Reserved' : 'Reserve yours') : 'Join waitlist';

  return (
    <div className="py-16 space-y-16">
      {/* Product Gallery Section */}
      <div className="max-w-5xl mx-auto px-4 space-y-6">
        <div className="relative w-full aspect-[4/5] overflow-hidden bg-surface group">
          <Image
            src={product.imageUrls[activeImageIndex]}
            alt={`${product.name} - view ${activeImageIndex + 1}`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 1024px"
            priority
          />
        </div>

        {/* Thumbnails */}
        <div className="flex justify-center gap-4">
          {product.imageUrls.map((url, idx) => (
            <button
              key={`${product.id}-thumb-${idx}`}
              onClick={() => setActiveImageIndex(idx)}
              className={`relative w-20 aspect-[4/5] bg-surface border-2 transition-all duration-300 ${
                activeImageIndex === idx ? 'border-accent scale-105' : 'border-primary/10 hover:border-primary/30'
              }`}
              aria-label={`View ${product.name} detail image ${idx + 1}`}
            >
              <Image
                src={url}
                alt={`${product.name} thumbnail ${idx + 1}`}
                fill
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 space-y-16 text-center">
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
            className="group mt-4 inline-flex items-center text-primary/60 hover:text-primary text-sm font-body uppercase tracking-[0.2em] transition-colors animate-pulse"
          >
            Try it on
            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </Link>
        </section>

        <section className="space-y-6 text-lg leading-relaxed text-lunar-white/80 border-t border-b border-primary/10 py-10">
          <p>{product.description}</p>
          <p>Swiss movement, finished by hand in Geneva, with slight imperfections that prove it’s real.</p>
        </section>

        <section className="text-left">
          <details className="group">
            <summary className="font-display text-2xl uppercase tracking-[0.2em] cursor-pointer text-primary focus:outline-none focus:text-accent">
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

        <section className="space-y-4 pt-12 border-t border-primary/10">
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
