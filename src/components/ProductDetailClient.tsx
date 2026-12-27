'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/data/products';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const images = [product.image, product.secondaryImage || product.image];
  const [selectedImage, setSelectedImage] = useState(images[0]);
  const [selectedSize, setSelectedSize] = useState('IT 48');
  const [addedToBag, setAddedToBag] = useState(false);

  const sizes = ['IT 44', 'IT 46', 'IT 48', 'IT 50', 'IT 52', 'IT 54'];

  const handleAddToCart = () => {
    setAddedToBag(true);
    setTimeout(() => setAddedToBag(false), 3000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary font-sans">
      <Header />

      <main className="flex-1">
        {/* Breadcrumb Navigation */}
        <div className="atelier-container py-6">
          <nav className="flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-text-secondary">
            <Link href="/" className="hover:text-text-primary transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/#products" className="hover:text-text-primary transition-colors">
              {product.categoryName || (product.category as any)?.name || 'Product'}
            </Link>
            <span>/</span>
            <span className="text-text-primary font-medium truncate">{product.name}</span>
          </nav>
        </div>

        {/* Product Section */}
        <div className="atelier-container pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Left: Image Gallery (7 cols) */}
            <div className="lg:col-span-7 flex flex-col md:flex-row gap-4">
              {/* Thumbnails */}
              <div className="flex md:flex-col gap-3 order-2 md:order-1">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`w-20 h-24 overflow-hidden border transition-all ${
                      selectedImage === img ? 'border-text-primary' : 'border-border-light opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${product.name} thumbnail ${idx + 1}`} className="w-full h-full object-cover object-center" />
                  </button>
                ))}
              </div>

              {/* Main Preview Image */}
              <div className="flex-1 order-1 md:order-2 bg-bg-secondary aspect-[3/4] overflow-hidden relative">
                {product.badge && (
                  <span className="absolute top-4 left-4 z-10 text-[10px] uppercase tracking-[0.2em] font-medium px-3 py-1.5 bg-bg-surface text-text-primary border border-border-light shadow-xs">
                    {product.badge}
                  </span>
                )}
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            {/* Right: Product Details & Actions (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-start">
              <span className="text-[11px] uppercase tracking-[0.2em] text-accent font-medium mb-3">
                {product.categoryName || (product.category as any)?.name || 'Product'}
              </span>
              <h1 className="font-serif text-3xl md:text-4xl font-light tracking-tight text-text-primary mb-4 leading-tight">
                {product.name}
              </h1>

              {/* Price & Stock Status */}
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-border-light">
                <div className="flex items-center gap-3">
                  <span className="text-xl font-medium tracking-wide text-text-primary">
                    ${product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                  {product.compareAtPrice && (
                    <span className="text-sm text-text-muted line-through">
                      ${product.compareAtPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                  <span className="text-xs uppercase tracking-[0.15em] text-text-secondary font-medium">
                    In Stock (Ready to Ship)
                  </span>
                </div>
              </div>

              {/* Size Selector */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-xs uppercase tracking-[0.18em] font-medium text-text-primary">
                    Select Size
                  </span>
                  <button className="text-[11px] uppercase tracking-widest text-text-secondary underline hover:text-text-primary">
                    Size Guide
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 text-xs uppercase tracking-widest border transition-all ${
                        selectedSize === size
                          ? 'border-text-primary bg-text-primary text-bg-primary font-medium'
                          : 'border-border-light text-text-primary hover:border-text-secondary bg-bg-surface'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 mb-10">
                <button
                  onClick={handleAddToCart}
                  className="atelier-btn-primary w-full py-4 text-xs tracking-[0.2em]"
                >
                  {addedToBag ? 'Added to Shopping Bag' : 'Add to Shopping Bag'}
                </button>
                <Link
                  href="/sign-in"
                  className="atelier-btn-secondary w-full py-4 text-xs tracking-[0.2em] text-center"
                >
                  Save to Wishlist
                </Link>
              </div>

              {/* Product Description & Details Accordions / Info */}
              <div className="border-t border-border-light pt-6 space-y-4 text-xs text-text-secondary tracking-wide">
                <div>
                  <span className="font-medium uppercase tracking-[0.15em] text-text-primary block mb-1">
                    Details & Care
                  </span>
                  <p className="leading-relaxed">
                    Crafted in Italy from premium heritage fabrics. Impeccable attention to detail, structured silhouette, and silk lining. Professional dry clean only.
                  </p>
                </div>
                <div className="pt-2">
                  <span className="font-medium uppercase tracking-[0.15em] text-text-primary block mb-1">
                    Complimentary Delivery & Returns
                  </span>
                  <p className="leading-relaxed">
                    Complimentary express shipping on all orders. Returns accepted within 30 days in original packaging with tags attached.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Related / You May Also Like Section */}
          {relatedProducts.length > 0 && (
            <div className="mt-28 border-t border-border-light pt-20">
              <div className="text-center mb-12">
                <span className="text-[11px] uppercase tracking-[0.25em] text-accent font-medium mb-2 block">
                  Complete the Look
                </span>
                <h2 className="font-serif text-2xl md:text-4xl font-light tracking-tight text-text-primary">
                  You May Also Appreciate
                </h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {relatedProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
