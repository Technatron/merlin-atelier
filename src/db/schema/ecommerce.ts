import { relations } from 'drizzle-orm';
import {
  pgTable,
  uuid,
  text,
  timestamp,
  boolean,
  decimal,
  integer,
  jsonb,
  index,
  type AnyPgColumn,
} from 'drizzle-orm/pg-core';

export const category = pgTable(
  'category',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    name: text('name').notNull().unique(),
    slug: text('slug').notNull().unique(),
    description: text('description'),
    image: text('image'),
    parentId: uuid('parent_id').references((): AnyPgColumn => category.id, {
      onDelete: 'set null',
    }),
    isActive: boolean('is_active').default(true).notNull(),
    sortOrder: integer('sort_order').default(0).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('category_slug_idx').on(table.slug),
    index('category_parent_idx').on(table.parentId),
  ]
);

export const product = pgTable(
  'product',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    name: text('name').notNull(),
    slug: text('slug').notNull().unique(),
    description: text('description'),
    shortDescription: text('short_description'),
    sku: text('sku').notNull().unique(),
    price: decimal('price', { precision: 10, scale: 2 }).notNull(),
    compareAtPrice: decimal('compare_at_price', { precision: 10, scale: 2 }),
    isActive: boolean('is_active').default(true).notNull(),
    isFeatured: boolean('is_featured').default(false).notNull(),
    trackInventory: boolean('track_inventory').default(true).notNull(),
    inventoryQuantity: integer('inventory_quantity').default(0).notNull(),
    images: jsonb('images').$type<string[]>().default([]),
    categoryId: uuid('category_id')
      .notNull()
      .references(() => category.id, { onDelete: 'restrict' }),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('product_slug_idx').on(table.slug),
    index('product_sku_idx').on(table.sku),
    index('product_category_idx').on(table.categoryId),
    index('product_featured_idx').on(table.isFeatured),
  ]
);

export const productRelations = relations(product, ({ one }) => ({
  category: one(category, {
    fields: [product.categoryId],
    references: [category.id],
  }),
}));

export const categoryRelations = relations(category, ({ many, one }) => ({
  products: many(product),
  parent: one(category, {
    fields: [category.parentId],
    references: [category.id],
    relationName: 'category_parent',
  }),
  children: many(category, {
    relationName: 'category_parent',
  }),
}));
