'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <>
      <Link href={`/products/${product.slug}`} className="group flex flex-col cursor-pointer">
        <div
          className="relative aspect-[3/4] w-full overflow-hidden bg-bg-secondary mb-4"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Product Image Frame */}
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-bg-secondary mb-4">
            {/* Badge */}
            {product.badge && (
              <span className="absolute top-3 left-3 z-10 text-[10px] uppercase tracking-[0.2em] font-medium px-2.5 py-1 bg-bg-surface text-text-primary border border-border-light shadow-xs">
                {product.badge}
              </span>
            )}

            {/* Primary Image */}
            <img
              src={product.image}
              alt={product.name}
              className={`w-full h-full object-cover object-center transition-all duration-700 ease-out ${isHovered && product.secondaryImage ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
                }`}
            />

            {/* Secondary Image (if available) */}
            {product.secondaryImage && (
              <img
                src={product.secondaryImage}
                alt={`${product.name} alternate view`}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
                  }`}
              />
            )}

            {/* Quick Add Overlay */}
            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center">
              <button className="w-full bg-white text-black text-[11px] uppercase tracking-[0.18em] font-medium py-3 hover:bg-accent hover:text-white transition-colors duration-300">
                Quick Add
              </button>
            </div>
          </div>

          {/* Product Details */}
          <div className="flex flex-col gap-1">
            <span className="text-[11px] uppercase tracking-[0.15em] text-text-muted">
              {product.categoryName || (product.category as any)?.name || 'Product'}
            </span>
            <h3 className="text-sm font-medium text-text-primary tracking-tight group-hover:text-accent transition-colors">
              {product.name}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs tracking-wider text-text-primary font-medium">
                ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
              {product.compareAtPrice && (
                <span className="text-xs tracking-wider text-text-muted line-through">
                  ${product.compareAtPrice?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              )}
            </div>
            </div>
        </div>
      </Link>
    </>
  )
}
