'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import QuantitySelector from '@/components/QuantitySelector';
import { useCartStore } from '@/store/cartStore';

export default function CartPage() {
  const { items, totalPrice, updateQuantity, removeItem } = useCartStore();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="container mx-auto px-4 py-40 max-w-5xl text-center">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-40 px-4">
        <h1 className="font-display text-3xl sm:text-4xl uppercase tracking-[0.3em] text-primary">Nothing here yet. Let&apos;s fix that.</h1>
        <Link href="/watches" className="group mt-8 inline-flex items-center text-primary/80 hover:text-primary">
          Discover the collection
          <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-24 max-w-5xl space-y-12">
      <h1 className="text-center font-display text-3xl sm:text-5xl uppercase tracking-[0.2em] sm:tracking-[0.3em] text-primary">Your selection looks excellent.</h1>
      <div className="space-y-8">
        {items.map((item) => (
          <div key={item.id} className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 border-b border-primary/10 pb-6">
            {/* Image */}
            <div className="w-24 h-24 sm:w-28 sm:h-28 relative flex-shrink-0 mx-auto sm:mx-0">
              <Image
                src={item.imageUrls[0]}
                alt={item.name}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 96px, 112px"
              />
            </div>

            {/* Name / Price / Remove */}
            <div className="flex-1 space-y-1 text-center sm:text-left">
              <Link href={`/watches/${item.id}`} className="font-display text-xl sm:text-2xl uppercase tracking-[0.2em] text-primary">
                {item.name}
              </Link>
              <p className="text-sm text-primary/70">${item.price.toLocaleString()}</p>
              <button onClick={() => removeItem(item.id)} className="text-xs text-primary/50 hover:text-accent transition-colors">
                Remove
              </button>
            </div>

            {/* Quantity + Line Total */}
            <div className="flex items-center justify-between sm:justify-end gap-6">
              <QuantitySelector quantity={item.quantity} onQuantityChange={(q) => updateQuantity(item.id, q)} max={item.stock} />
              <span className="font-body text-lg sm:text-xl text-lunar-white min-w-[80px] text-right">
                ${(item.price * item.quantity).toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-end">
        <div className="w-full sm:w-1/2 space-y-4 text-right">
          <div className="flex justify-between text-xl">
            <span className="text-primary/70">Subtotal</span>
            <span className="text-lunar-white">${totalPrice().toLocaleString()}</span>
          </div>
          <p className="text-sm text-primary/70">Shipping calculated at checkout.</p>
          <Link href="/checkout" className="group inline-flex items-center text-primary text-lg">
            Proceed to checkout
            <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
