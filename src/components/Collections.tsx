import React from 'react';
import Link from 'next/link';
import { FEATURED_COLLECTIONS } from '@/data/mockStore';

export default function Collections() {
  return (
    <section id="collections" className="py-20 md:py-28 bg-bg-secondary">
      <div className="atelier-container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <span className="text-[11px] uppercase tracking-[0.25em] text-accent font-medium mb-3 block">
              House Codes
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-light tracking-tight text-text-primary leading-tight">
              Featured Collections
            </h2>
          </div>
          <Link href="#collections" className="atelier-link text-text-primary hover:text-accent whitespace-nowrap">
            All Collections
          </Link>
        </div>

        {/* Editorial Mosaic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          {/* Large Tall Tile */}
          <Link
            href={`/collections/${FEATURED_COLLECTIONS[0].slug}`}
            className="group relative md:col-span-7 md:row-span-2 overflow-hidden bg-text-primary h-[420px] md:h-auto md:min-h-[640px]"
          >
            <img
              src={FEATURED_COLLECTIONS[0].image}
              alt={FEATURED_COLLECTIONS[0].title}
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-10 text-white">
              <h3 className="font-serif text-2xl md:text-4xl font-light tracking-tight mb-2">
                {FEATURED_COLLECTIONS[0].title}
              </h3>
              <p className="text-xs md:text-sm text-zinc-300 max-w-sm leading-relaxed mb-5">
                {FEATURED_COLLECTIONS[0].subtitle}
              </p>
              <span className="atelier-link text-white w-max">Discover</span>
            </div>
          </Link>

          {/* Stacked Square Tiles */}
          <div className="flex flex-col gap-4 md:gap-6 md:col-span-5">
            {FEATURED_COLLECTIONS.slice(1, 3).map((collection) => (
              <Link
                key={collection.id}
                href={`/collections/${collection.slug}`}
                className="group relative overflow-hidden bg-text-primary h-[300px] md:h-1/2 md:min-h-[300px]"
              >
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="relative z-10 h-full flex flex-col justify-end p-6 text-white">
                  <h3 className="font-serif text-xl md:text-2xl font-light tracking-tight mb-2">
                    {collection.title}
                  </h3>
                  <span className="atelier-link text-white w-max">Discover</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Wide Bottom Tile */}
        <Link
          href={`/collections/${FEATURED_COLLECTIONS[3].slug}`}
          className="group relative overflow-hidden bg-text-primary mt-4 md:mt-6 h-[320px] md:h-[420px] block"
        >
          <img
            src={FEATURED_COLLECTIONS[3].image}
            alt={FEATURED_COLLECTIONS[3].title}
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
          <div className="relative z-10 h-full flex flex-col justify-center p-6 md:p-14 text-white max-w-lg">
            <h3 className="font-serif text-2xl md:text-4xl font-light tracking-tight mb-3">
              {FEATURED_COLLECTIONS[3].title}
            </h3>
            <p className="text-xs md:text-sm text-zinc-300 leading-relaxed mb-6">
              {FEATURED_COLLECTIONS[3].subtitle}
            </p>
            <span className="atelier-link text-white w-max">Discover the Atelier</span>
          </div>
        </Link>
      </div>
    </section>
  );
}
