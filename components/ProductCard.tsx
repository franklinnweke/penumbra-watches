import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const ctaText = product.stock > 0 ? 'Reserve yours' : 'Join waitlist';
  
  return (
    <div className="block">
      <Link href={`/watches/${product.id}`} className="group block overflow-hidden">
        <div className="relative aspect-[4/5]">
          <Image
            src={product.imageUrls[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
      </Link>
      <div className="mt-6 text-left">
        <h3 className="font-display text-3xl font-light uppercase tracking-[0.1em] text-primary">{product.name}</h3>
        <p className="mt-3 text-base font-body text-lunar-white/80 leading-relaxed">{product.cardDescription}</p>
        <p className="mt-3 text-2xl font-body text-primary">${product.price.toLocaleString()}</p>
        <Link href={`/watches/${product.id}`} className="group mt-4 inline-block text-primary/80 hover:text-primary transition-colors">
          <span className="flex items-center">
            {ctaText}
            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </span>
          <span className="block max-w-0 group-hover:max-w-full transition-all duration-300 h-[1px] bg-accent"></span>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
