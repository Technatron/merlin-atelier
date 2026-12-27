import {
  getProductBySlug as dbGetProductBySlug,
  getAllProducts as dbGetAllProducts,
  getFeaturedProducts as dbGetFeaturedProducts,
  getProductsByCategory as dbGetProductsByCategory,
  getAllProductSlugs as dbGetAllProductSlugs,
} from '@/db/products';

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  short_description: string | null;
  sku: string;
  price: number;
  compare_at_price: number | null;
  compareAtPrice: number | null;  // Alias for components accessing camelCase
  is_active: boolean;
  is_featured: boolean;
  track_inventory: boolean;
  inventory_quantity: number | null;
  images: string[];
  category_id: string | null;
  created_at: Date;
  updated_at: Date;
  // Derived fields
  image: string;
  secondaryImage?: string;
  badge?: string;
  categoryName: string | null;
  // Keep both for compatibility - categoryName is the primary, category is available too
  category?: { id: string; name: string; slug: string } | null;
};

type DbProductWithCategory = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  short_description: string | null;
  sku: string;
  price: string;
  compare_at_price: string | null;
  is_active: boolean;
  is_featured: boolean;
  track_inventory: boolean;
  inventory_quantity: number | null;
  images: string[];
  category_id: string | null;
  created_at: Date;
  updated_at: Date;
  category_name: string;
  category_slug: string;
  category_description: string | null;
  category_image: string | null;
  category_parent_id: string | null;
  category_is_active: boolean;
  category_sort_order: number;
  category_created_at: Date;
  category_updated_at: Date;
};

// Map DB product to match the structure components expect
const mapDbProduct = (dbProduct: DbProductWithCategory): Product => {
  return {
    id: dbProduct.id,
    name: dbProduct.name,
    slug: dbProduct.slug,
    description: dbProduct.description,
    short_description: dbProduct.short_description,
    sku: dbProduct.sku,
    price: typeof dbProduct.price === 'string' ? parseFloat(dbProduct.price) : dbProduct.price,
    compare_at_price: dbProduct.compare_at_price
      ? typeof dbProduct.compare_at_price === 'string' ? parseFloat(dbProduct.compare_at_price) : dbProduct.compare_at_price
      : null,
    compareAtPrice: dbProduct.compare_at_price
      ? typeof dbProduct.compare_at_price === 'string' ? parseFloat(dbProduct.compare_at_price) : dbProduct.compare_at_price
      : null,
    is_active: dbProduct.is_active,
    is_featured: dbProduct.is_featured,
    track_inventory: dbProduct.track_inventory,
    inventory_quantity: dbProduct.inventory_quantity,
    images: dbProduct.images ?? [],
    category_id: dbProduct.category_id,
    created_at: dbProduct.created_at,
    updated_at: dbProduct.updated_at,
    image: (dbProduct.images ?? [])[0] ?? '',
    secondaryImage: (dbProduct.images ?? [])[1],
    categoryName: dbProduct.category_name,
    // Infer badge from is_featured
    badge: dbProduct.is_featured ? 'New Season' : undefined,
    category: dbProduct.category_id ? {
      id: dbProduct.category_id,
      name: dbProduct.category_name,
      slug: dbProduct.category_slug,
    } : null,
  };
};

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const p = await dbGetProductBySlug(slug);
  if (!p) return undefined;
  return mapDbProduct(p as unknown as DbProductWithCategory);
}

export async function getAllProducts(): Promise<Product[]> {
  const products = await dbGetAllProducts();
  return products.map(p => mapDbProduct(p as unknown as DbProductWithCategory));
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const products = await dbGetFeaturedProducts();
  return products.map(p => mapDbProduct(p as unknown as DbProductWithCategory));
}

export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  const products = await dbGetProductsByCategory(categorySlug);
  return products.map(p => mapDbProduct(p as unknown as DbProductWithCategory));
}

export async function getAllProductSlugs(): Promise<string[]> {
  return dbGetAllProductSlugs();
}