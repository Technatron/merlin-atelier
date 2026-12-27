import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative w-full h-[85vh] min-h-[600px] flex items-end overflow-hidden bg-zinc-950">
      {/* Background Cinematic Image with Subtle Zoom */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop"
          alt="Atelier Editorial Campaign"
          className="w-full h-full object-cover object-center opacity-85 scale-105 transition-transform duration-1000 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      </div>

      {/* Hero Content Overlay */}
      <div className="atelier-container relative z-10 pb-16 md:pb-24 text-white max-w-4xl mr-auto">
        <span className="inline-block text-[11px] font-medium tracking-[0.25em] uppercase text-zinc-300 mb-4 bg-white/10 backdrop-blur-md px-3 py-1.5 border border-white/20">
          Autumn / Winter 2026 Collection
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light tracking-tight leading-[1.08] mb-6">
          The Anatomy of Quiet Luxury.
        </h1>
        <p className="text-zinc-300 text-base md:text-lg max-w-xl font-light tracking-wide leading-relaxed mb-10">
          Immaculate tailoring in double-faced cashmere, structured calfskin leather goods, and heirloom silhouettes crafted for eternity.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="#products"
            className="inline-flex items-center justify-center bg-white text-black text-xs uppercase tracking-[0.2em] font-medium px-8 py-4 hover:bg-zinc-200 transition-all duration-300"
          >
            Explore New Arrivals
          </Link>
          <Link
            href="#collections"
            className="inline-flex items-center justify-center bg-transparent text-white border border-white/40 text-xs uppercase tracking-[0.2em] font-medium px-8 py-4 hover:bg-white/10 hover:border-white transition-all duration-300"
          >
            View Collections
          </Link>
        </div>
      </div>
    </section>
  );
}
