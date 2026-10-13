'use client';

import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCartStore } from '@/store/cartStore';

const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const totalItems = useCartStore((state) => state.totalItems);

  useEffect(() => {
    setIsMounted(true);
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = () => {
      if (desktop.matches) setMobileMenuOpen(false);
    };
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen || !menuRef.current) return;

    const menu = menuRef.current;
    const brand = brandRef.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.getPropertyValue('overflow');
    const overflowPriority = document.body.style.getPropertyPriority('overflow');
    // The portal is a body child, outside filtered/transformed page ancestors.
    const background = Array.from(document.body.children)
      .filter((element): element is HTMLElement => element instanceof HTMLElement && element !== menu)
      .map((element) => ({ element, inert: element.inert }));

    background.forEach(({ element }) => { element.inert = true; });
    document.body.style.setProperty('overflow', 'hidden');
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileMenuOpen(false);
      }
      if (event.key === 'Tab') {
        const controls = Array.from(menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && (document.activeElement === first || !menu.contains(document.activeElement))) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !menu.contains(document.activeElement))) {
          event.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      background.forEach(({ element, inert }) => { element.inert = inert; });
      if (overflow) document.body.style.setProperty('overflow', overflow, overflowPriority);
      else document.body.style.removeProperty('overflow');
      const focusTarget = previousFocus?.isConnected && previousFocus.getClientRects().length
        ? previousFocus : brand;
      focusTarget?.focus({ preventScroll: true });
    };
  }, [mobileMenuOpen]);

  const navItems = [
    { href: '/watches', label: 'Watches' },
    { href: '/try-on', label: 'Try On' },
    { href: '/craft', label: 'Craft' },
    { href: '/journal', label: 'Journal' },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-colors duration-300 ${scrolled ? 'bg-surface/95 backdrop-blur-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center gap-2 h-16 md:h-20">
          <div className="min-w-0 md:flex-1 flex justify-start">
            <Link ref={brandRef} href="/" className="inline-flex min-h-11 items-center text-primary text-base md:text-lg font-display uppercase tracking-normal focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4">
              PENUMBRA
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-body uppercase tracking-normal">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname?.startsWith(item.href) ? 'page' : undefined}
                className={`inline-flex min-h-11 items-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-4 ${pathname?.startsWith(item.href) ? 'text-primary' : 'text-primary/60 hover:text-primary'}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="shrink-0 md:flex-1 flex justify-end items-center gap-1 md:gap-4">
            {/* Cart */}
            <Link href="/cart" aria-label={`Shopping cart${isMounted && totalItems() > 0 ? `, ${totalItems()} items` : ''}`} className="relative group flex h-11 w-11 items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary/70 group-hover:text-primary transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.658-.463 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
              {isMounted && totalItems() > 0 && (
                <span aria-hidden="true" className="absolute top-0 right-0 bg-accent text-background text-[10px] font-mono min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
                  {totalItems()}
                </span>
              )}
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              className="md:hidden flex h-11 w-11 items-center justify-center text-primary/70 hover:text-primary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? (
                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {isMounted && mobileMenuOpen && createPortal(<div
        ref={menuRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation"
        className="fixed inset-0 z-[100] flex flex-col overflow-y-auto overscroll-contain bg-surface px-4 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]"
      >
        <div className="container mx-auto flex min-h-16 shrink-0 items-center justify-between gap-4">
          <Link href="/" onClick={() => setMobileMenuOpen(false)} className="inline-flex min-h-11 items-center font-display text-base tracking-normal focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">PENUMBRA</Link>
          <button ref={closeButtonRef} type="button" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center text-primary/70 hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
            <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav aria-label="Mobile navigation" className="m-auto flex w-full max-w-sm shrink-0 flex-col items-stretch gap-2 py-6 text-center [@media(max-height:480px)]:gap-0 [@media(max-height:480px)]:py-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              aria-current={pathname?.startsWith(item.href) ? 'page' : undefined}
              className={`flex min-h-12 items-center justify-center px-4 py-2 font-display text-2xl uppercase tracking-normal transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent [@media(max-height:480px)]:min-h-11 [@media(max-height:480px)]:py-1 [@media(max-height:480px)]:text-xl ${
                pathname?.startsWith(item.href) ? 'text-primary' : 'text-primary/50 hover:text-primary'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div aria-hidden="true" className="mx-auto w-12 h-px bg-accent/40 my-2 [@media(max-height:480px)]:my-1" />
          <Link
            href="/cart"
            onClick={() => setMobileMenuOpen(false)}
            className="flex min-h-11 items-center justify-center px-4 py-2 font-body text-sm uppercase tracking-normal text-primary/60 hover:text-primary transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
          >
            Cart {isMounted && totalItems() > 0 && `(${totalItems()})`}
          </Link>
        </nav>
      </div>, document.body)}
    </header>
  );
};

export default Navbar;
