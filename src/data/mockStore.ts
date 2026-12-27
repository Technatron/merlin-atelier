export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  compareAtPrice?: number;
  category: string;
  image: string;
  secondaryImage?: string;
  badge?: string;
  isFeatured?: boolean;
}

export interface Collection {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  image: string;
  aspect?: 'tall' | 'wide' | 'square';
}

export const FEATURED_COLLECTIONS: Collection[] = [
  {
    id: 'col-1',
    title: 'The Winter Atelier',
    subtitle: 'Tailored cashmere, structured outerwear, and opulent textures.',
    slug: 'winter-atelier',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop',
    aspect: 'tall',
  },
  {
    id: 'col-2',
    title: 'Leather & Hardware',
    subtitle: 'Hand-finished calfskin structured bags and heirloom accessories.',
    slug: 'leather-hardware',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop',
    aspect: 'square',
  },
  {
    id: 'col-3',
    title: 'Evening Silhouettes',
    subtitle: 'Dramatic floor-length gowns and immaculate evening tailoring.',
    slug: 'evening-silhouettes',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
    aspect: 'square',
  },
  {
    id: 'col-4',
    title: 'The Artisanal Jewelry',
    subtitle: 'Sculptural brass, polished gold, and precious gemstones.',
    slug: 'artisanal-jewelry',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop',
    aspect: 'wide',
  },
];

export const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Double-Faced Cashmere Overcoat',
    slug: 'double-faced-cashmere-overcoat',
    price: 3450,
    category: 'Outerwear',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop',
    badge: 'New Season',
    isFeatured: true,
  },
  {
    id: 'prod-2',
    name: 'Structured Calfskin Jackie Bag',
    slug: 'structured-calfskin-jackie-bag',
    price: 2890,
    category: 'Handbags',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1000&auto=format&fit=crop',
    secondaryImage: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1000&auto=format&fit=crop',
    badge: 'Iconic',
    isFeatured: true,
  },
  {
    id: 'prod-3',
    name: 'Silk Twill Flora Botanical Scarf',
    slug: 'silk-twill-flora-botanical-scarf',
    price: 495,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?q=80&w=1000&auto=format&fit=crop',
    badge: 'Bestseller',
    isFeatured: true,
  },
  {
    id: 'prod-4',
    name: 'Horsebit Leather Loafer',
    slug: 'horsebit-leather-loafer',
    price: 1150,
    category: 'Footwear',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop',
    isFeatured: true,
  },
  {
    id: 'prod-5',
    name: 'Embroidered Velvet Evening Blazer',
    slug: 'embroidered-velvet-evening-blazer',
    price: 4200,
    compareAtPrice: 4800,
    category: 'Tailoring',
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop',
    badge: 'Limited Edition',
    isFeatured: false,
  },
  {
    id: 'prod-6',
    name: 'Interlocking G Gold Chain Necklace',
    slug: 'interlocking-g-gold-chain-necklace',
    price: 1650,
    category: 'Jewelry',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop',
    isFeatured: false,
  },
  {
    id: 'prod-7',
    name: 'Pleated Metallic Silk Gown',
    slug: 'pleated-metallic-silk-gown',
    price: 5300,
    category: 'Ready-to-Wear',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1000&auto=format&fit=crop',
    badge: 'Runway',
    isFeatured: false,
  },
  {
    id: 'prod-8',
    name: 'Tortoiseshell Aviator Sunglasses',
    slug: 'tortoiseshell-aviator-sunglasses',
    price: 540,
    category: 'Eyewear',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1000&auto=format&fit=crop',
    isFeatured: false,
  },
];

export const EDITORIAL_STORY = {
  title: 'The Winter Symphony',
  subtitle: 'A meditation on silhouette, movement, and uncompromising craftsmanship.',
  quote: 'In the stillness of the atelier, every stitch is an act of devotion to timeless elegance.',
  image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1600&auto=format&fit=crop',
};
