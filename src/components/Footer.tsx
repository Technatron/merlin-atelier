import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-bg-secondary border-t border-border-light pt-20 pb-10">
      <div className="atelier-container">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="font-serif text-xl tracking-[0.25em] uppercase text-text-primary mb-2"
            >
              Atelier
            </Link>
            <p className="text-xs text-text-secondary leading-relaxed max-w-xs">
              An uncompromising pursuit of craftsmanship, elegance, and timeless modernity.
              Designed for those who demand the extraordinary.
            </p>
          </div>

          {/* Shop Links */}
          <div className="flex flex-col gap-3">
            <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-text-primary mb-2">
              The House
            </span>
            <Link href="#collections" className="atelier-link text-text-secondary hover:text-text-primary w-max">
              Collections
            </Link>
            <Link href="#products" className="atelier-link text-text-secondary hover:text-text-primary w-max">
              New Arrivals
            </Link>
            <Link href="#editorial" className="atelier-link text-text-secondary hover:text-text-primary w-max">
              Editorial
            </Link>
            <Link href="/sign-in" className="atelier-link text-text-secondary hover:text-text-primary w-max">
              Account
            </Link>
          </div>

          {/* Service Links */}
          <div className="flex flex-col gap-3">
            <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-text-primary mb-2">
              Client Services
            </span>
            <a href="#" className="atelier-link text-text-secondary hover:text-text-primary w-max">
              Contact Us
            </a>
            <a href="#" className="atelier-link text-text-secondary hover:text-text-primary w-max">
              Shipping & Returns
            </a>
            <a href="#" className="atelier-link text-text-secondary hover:text-text-primary w-max">
              Size Guide
            </a>
            <a href="#" className="atelier-link text-text-secondary hover:text-text-primary w-max">
              Care & Repair
            </a>
          </div>

          {/* Legal & Contact */}
          <div className="flex flex-col gap-3">
            <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-text-primary mb-2">
              Legal
            </span>
            <a href="#" className="atelier-link text-text-secondary hover:text-text-primary w-max">
              Privacy Policy
            </a>
            <a href="#" className="atelier-link text-text-secondary hover:text-text-primary w-max">
              Terms & Conditions
            </a>
            <a href="#" className="atelier-link text-text-secondary hover:text-text-primary w-max">
              Cookie Policy
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border-light pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] tracking-widest text-text-muted uppercase">
            © 2026 Atelier Store. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[11px] uppercase tracking-widest text-text-muted hover:text-text-primary transition-colors">
              Instagram
            </a>
            <a href="#" className="text-[11px] uppercase tracking-widest text-text-muted hover:text-text-primary transition-colors">
              Pinterest
            </a>
            <a href="#" className="text-[11px] uppercase tracking-widest text-text-muted hover:text-text-primary transition-colors">
              TikTok
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
