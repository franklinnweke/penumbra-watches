'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';

const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const totalItems = useCartStore((state) => state.totalItems);

  useEffect(() => {
    setIsMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navItems = [
    { href: '/watches', label: 'Watches' },
    { href: '/try-on', label: 'Try On' },
    { href: '/craft', label: 'Craft' },
    { href: '/journal', label: 'Journal' },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-colors duration-300 ${scrolled || mobileMenuOpen ? 'bg-surface/95 backdrop-blur-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          <div className="flex-1 flex justify-start">
            <Link href="/" className="tracking-[0.8em] text-primary text-sm font-display uppercase">
              PENUMBRA
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-body uppercase tracking-[0.2em]">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors ${pathname?.startsWith(item.href) ? 'text-primary' : 'text-primary/60 hover:text-primary'}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex-1 flex justify-end items-center space-x-4">
            {/* Cart */}
            <Link href="/cart" className="relative group">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary/70 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-label="Shopping cart">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.658-.463 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
              {isMounted && totalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-background text-[10px] font-mono w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItems()}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-primary/70 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 top-20 bg-surface/98 backdrop-blur-xl z-40 transition-all duration-300 ease-in-out ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col items-center justify-center h-full space-y-10 -mt-20">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`font-display text-3xl uppercase tracking-[0.3em] transition-colors duration-300 ${
                pathname?.startsWith(item.href) ? 'text-primary' : 'text-primary/50 hover:text-primary'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="w-12 h-px bg-accent/40 my-4" />
          <Link
            href="/cart"
            className="font-body text-sm uppercase tracking-[0.3em] text-primary/60 hover:text-primary transition-colors"
          >
            Cart {isMounted && totalItems() > 0 && `(${totalItems()})`}
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
