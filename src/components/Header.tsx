'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartCount, setCartCount] = useState(2);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-text-primary text-bg-primary text-[11px] tracking-[0.2em] uppercase py-2.5 px-4 text-center font-medium">
        Complimentary Express Shipping & Signature Gift Packaging on All Orders
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 border-b ${
          isScrolled
            ? 'bg-bg-primary/95 backdrop-blur-md border-border-light shadow-xs py-4'
            : 'bg-bg-primary border-transparent py-6'
        }`}
      >
        <div className="atelier-container flex items-center justify-between">
          {/* Mobile Menu Toggle & Left Nav */}
          <div className="flex items-center gap-6 lg:w-1/3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden text-text-primary p-1 hover:text-accent transition-colors"
              aria-label="Open menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.15em] font-medium">
              <Link href="#collections" className="atelier-link text-text-primary hover:text-accent">
                Collections
              </Link>
              <Link href="#products" className="atelier-link text-text-primary hover:text-accent">
                New Arrivals
              </Link>
              <Link href="#editorial" className="atelier-link text-text-primary hover:text-accent">
                Editorial
              </Link>
            </nav>
          </div>

          {/* Brand Logo */}
          <div className="text-center lg:w-1/3">
            <Link
              href="/"
              className="font-serif text-2xl md:text-3xl tracking-[0.25em] font-light text-text-primary uppercase inline-block"
            >
              Atelier
            </Link>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center justify-end gap-6 lg:w-1/3 text-xs uppercase tracking-[0.15em]">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="hidden md:flex items-center gap-2 text-text-primary hover:text-accent transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span>Search</span>
            </button>
            <Link
              href="/sign-in"
              className="hidden sm:inline-block text-text-primary hover:text-accent transition-colors"
            >
              Account
            </Link>
            <Link
              href="/sign-in"
              className="relative inline-flex items-center gap-1.5 text-text-primary hover:text-accent transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span className="font-sans text-[11px] font-semibold bg-accent text-white rounded-full w-4 h-4 inline-flex items-center justify-center">
                {cartCount}
              </span>
            </Link>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="absolute top-full left-0 w-full bg-bg-primary border-b border-border-light py-4 px-6 shadow-md transition-all animate-fadeIn">
            <div className="atelier-container max-w-2xl flex items-center gap-3">
              <svg className="w-5 h-5 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search cashmere, jackets, handbags..."
                className="w-full bg-transparent text-text-primary text-sm focus:outline-none tracking-wide"
                autoFocus
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="text-xs uppercase tracking-widest text-text-secondary hover:text-text-primary"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-full max-w-xs bg-bg-primary h-full flex flex-col p-8 shadow-2xl z-10">
            <div className="flex items-center justify-between mb-10">
              <span className="font-serif text-xl tracking-[0.2em] uppercase">Atelier</span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 text-text-primary hover:text-accent"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <nav className="flex flex-col gap-6 text-sm uppercase tracking-[0.18vhm] font-medium">
              <Link
                href="#collections"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-accent transition-colors py-2 border-b border-border-light"
              >
                Collections
              </Link>
              <Link
                href="#products"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-accent transition-colors py-2 border-b border-border-light"
              >
                New Arrivals
              </Link>
              <Link
                href="#editorial"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-accent transition-colors py-2 border-b border-border-light"
              >
                Editorial
              </Link>
              <Link
                href="/sign-in"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-accent transition-colors py-2 border-b border-border-light"
              >
                Sign In / Account
              </Link>
            </nav>
            <div className="mt-auto pt-6 text-[11px] text-text-muted uppercase tracking-widest">
              © 2026 Atelier Store. All Rights Reserved.
            </div>
          </div>
        </div>
      )}
    </>
  );
}
