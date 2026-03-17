import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 border-t border-primary/10">
      <div className="container mx-auto px-4 text-center space-y-6">
        <p className="font-body uppercase tracking-[0.4em] text-primary/80">Quiet Confidence.</p>
        <p className="text-2xl tracking-[1em] font-display text-primary">PENUMBRA</p>
        <div className="flex justify-center space-x-6 text-xs text-primary/60 uppercase tracking-[0.2em]">
          <Link href="/">Home</Link>
          <Link href="/watches">Watches</Link>
          <Link href="/journal">Journal</Link>
          <Link href="/checkout">Checkout</Link>
        </div>
        <p className="text-xs text-primary/40">&copy; {new Date().getFullYear()} Penumbra Genève</p>
      </div>
    </footer>
  );
};

export default Footer;
