import { Pool } from 'pg';
import { getDbClient } from '@/db';

type DbProduct = {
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
};

type DbCategory = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  parent_id: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: Date;
  updated_at: Date;
};

type ProductWithCategory = DbProduct & {
  category: DbCategory | null;
};

type SlugResult = { slug: string };

export async function getProductBySlug(slug: string): Promise<ProductWithCategory | undefined> {
  const pool: Pool = getDbClient() as Pool;
  const result = await pool.query<ProductWithCategory>(
    `SELECT p.id, p.name, p.slug, p.description, p.short_description, p.sku, p.price, p.compare_at_price,
            p.is_active, p.is_featured, p.track_inventory, p.inventory_quantity, p.images,
            p.category_id, p.created_at, p.updated_at,
            c.id as "category_id", c.name as "category_name", c.slug as "category_slug",
            c.description as "category_description", c.image as "category_image",
            c.parent_id as "category_parent_id", c.is_active as "category_is_active",
            c.sort_order as "category_sort_order", c.created_at as "category_created_at",
            c.updated_at as "category_updated_at"
     FROM product p
     LEFT JOIN category c ON p.category_id = c.id
     WHERE p.slug = $1 AND p.is_active = true`,
    [slug]
  );
  return result.rows.length > 0 ? result.rows[0] : undefined;
}

export async function getAllProducts(): Promise<ProductWithCategory[]> {
  const pool: Pool = getDbClient() as Pool;
  const result = await pool.query<ProductWithCategory>(
    `SELECT p.id, p.name, p.slug, p.description, p.short_description, p.sku, p.price, p.compare_at_price,
            p.is_active, p.is_featured, p.track_inventory, p.inventory_quantity, p.images,
            p.category_id, p.created_at, p.updated_at,
            c.id as "category_id", c.name as "category_name", c.slug as "category_slug",
            c.description as "category_description", c.image as "category_image",
            c.parent_id as "category_parent_id", c.is_active as "category_is_active",
            c.sort_order as "category_sort_order", c.created_at as "category_created_at",
            c.updated_at as "category_updated_at"
     FROM product p
     LEFT JOIN category c ON p.category_id = c.id
     WHERE p.is_active = true`,
    []
  );
  return result.rows;
}

export async function getFeaturedProducts(): Promise<ProductWithCategory[]> {
  const pool: Pool = getDbClient() as Pool;
  const result = await pool.query<ProductWithCategory>(
    `SELECT p.id, p.name, p.slug, p.description, p.short_description, p.sku, p.price, p.compare_at_price,
            p.is_active, p.is_featured, p.track_inventory, p.inventory_quantity, p.images,
            p.category_id, p.created_at, p.updated_at,
            c.id as "category_id", c.name as "category_name", c.slug as "category_slug",
            c.description as "category_description", c.image as "category_image",
            c.parent_id as "category_parent_id", c.is_active as "category_is_active",
            c.sort_order as "category_sort_order", c.created_at as "category_created_at",
            c.updated_at as "category_updated_at"
     FROM product p
     LEFT JOIN category c ON p.category_id = c.id
     WHERE p.is_active = true AND p.is_featured = true`,
    []
  );
  return result.rows;
}

export async function getProductsByCategory(categorySlug: string): Promise<ProductWithCategory[]> {
  const pool: Pool = getDbClient() as Pool;
  const result = await pool.query<ProductWithCategory>(
    `SELECT p.id, p.name, p.slug, p.description, p.short_description, p.sku, p.price, p.compare_at_price,
            p.is_active, p.is_featured, p.track_inventory, p.inventory_quantity, p.images,
            p.category_id, p.created_at, p.updated_at,
            c.id as "category_id", c.name as "category_name", c.slug as "category_slug",
            c.description as "category_description", c.image as "category_image",
            c.parent_id as "category_parent_id", c.is_active as "category_is_active",
            c.sort_order as "category_sort_order", c.created_at as "category_created_at",
            c.updated_at as "category_updated_at"
     FROM product p
     LEFT JOIN category c ON p.category_id = c.id
     WHERE c.slug = $1 AND p.is_active = true`,
    [categorySlug]
  );
  return result.rows;
}

export async function getAllProductSlugs(): Promise<string[]> {
  const pool: Pool = getDbClient() as Pool;
  const result = await pool.query<SlugResult>(
    `SELECT slug FROM product WHERE is_active = true`,
    []
  );
  return result.rows.map((r: SlugResult) => r.slug);
}