import React from 'react';
import Link from 'next/link';
import ProductCard from './ProductCard';
import { getFeaturedProducts } from '@/data/products';

export default async function FeaturedProducts() {
  const featured = await getFeaturedProducts();

  return (
    <section id="products" className="py-20 md:py-28">
      <div className="atelier-container">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <span className="text-[11px] uppercase tracking-[0.25em] text-accent font-medium mb-3 block">
              Curated Selection
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-light tracking-tight text-text-primary leading-tight">
              New Season Arrivals
            </h2>
          </div>
          <Link
            href="#products"
            className="atelier-link text-text-primary hover:text-accent whitespace-nowrap"
          >
            View All Products
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
