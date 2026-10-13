import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 md:py-12 border-t border-primary/10">
      <div className="container mx-auto px-4 text-center space-y-3">
        <p className="font-body text-sm uppercase tracking-normal text-primary/80">Quiet Confidence.</p>
        <p className="text-xl md:text-2xl tracking-normal font-display text-primary">PENUMBRA</p>
        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-2 gap-y-1 text-xs text-primary/60 uppercase tracking-normal">
          {[
            { href: '/', label: 'Home' },
            { href: '/watches', label: 'Watches' },
            { href: '/journal', label: 'Journal' },
            { href: '/craft', label: 'Craft' },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="inline-flex min-h-11 min-w-11 items-center justify-center px-2 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2">
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="text-xs text-primary/40">&copy; {new Date().getFullYear()} Penumbra Genève</p>
      </div>
    </footer>
  );
};

export default Footer;
