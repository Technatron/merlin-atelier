import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

import { Pool } from 'pg';
import { SAMPLE_PRODUCTS } from '../data/mockStore';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL!,
});

async function seed() {
  console.log('🌱 Seeding database...');

  const client = await pool.connect();

  try {
    // Create tables if they don't exist
    await client.query(`
      CREATE TABLE IF NOT EXISTS "user" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "name" text NOT NULL,
        "email" text NOT NULL,
        "email_verified" boolean DEFAULT false NOT NULL,
        "image" text,
        "role" text DEFAULT 'customer' NOT NULL,
        "created_at" timestamp with time zone DEFAULT now() NOT NULL,
        "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
        CONSTRAINT "user_email_unique" UNIQUE ("email")
      );

      CREATE TABLE IF NOT EXISTS "account" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "account_id" text NOT NULL,
        "provider_id" text NOT NULL,
        "user_id" uuid NOT NULL,
        "access_token" text,
        "refresh_token" text,
        "id_token" text,
        "access_token_expires_at" timestamp with time zone,
        "refresh_token_expires_at" timestamp with time zone,
        "scope" text,
        "password" text,
        "created_at" timestamp with time zone DEFAULT now() NOT NULL,
        "updated_at" timestamp with time zone DEFAULT now() NOT NULL
      );

      CREATE TABLE IF NOT EXISTS "session" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "expires_at" timestamp with time zone NOT NULL,
        "token" text NOT NULL,
        "created_at" timestamp with time zone DEFAULT now() NOT NULL,
        "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
        "ip_address" text,
        "user_agent" text,
        "user_id" uuid NOT NULL,
        CONSTRAINT "session_token_unique" UNIQUE ("token")
      );

      CREATE TABLE IF NOT EXISTS "verification" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "identifier" text NOT NULL,
        "value" text NOT NULL,
        "expires_at" timestamp with time zone NOT NULL,
        "created_at" timestamp with time zone DEFAULT now() NOT NULL,
        "updated_at" timestamp with time zone DEFAULT now() NOT NULL
      );

      CREATE TABLE IF NOT EXISTS "category" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "name" text NOT NULL,
        "slug" text NOT NULL,
        "description" text,
        "image" text,
        "parent_id" uuid,
        "is_active" boolean DEFAULT true NOT NULL,
        "sort_order" integer DEFAULT 0 NOT NULL,
        "created_at" timestamp with time zone DEFAULT now() NOT NULL,
        "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
        CONSTRAINT "category_name_unique" UNIQUE ("name"),
        CONSTRAINT "category_slug_unique" UNIQUE ("slug")
      );

      CREATE TABLE IF NOT EXISTS "product" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "name" text NOT NULL,
        "slug" text NOT NULL,
        "description" text,
        "short_description" text,
        "sku" text NOT NULL,
        "price" numeric(10, 2) NOT NULL,
        "compare_at_price" numeric(10, 2),
        "is_active" boolean DEFAULT true NOT NULL,
        "is_featured" boolean DEFAULT false NOT NULL,
        "track_inventory" boolean DEFAULT true NOT NULL,
        "inventory_quantity" integer DEFAULT 0 NOT NULL,
        "images" jsonb DEFAULT '[]'::jsonb,
        "category_id" uuid NOT NULL,
        "created_at" timestamp with time zone DEFAULT now() NOT NULL,
        "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
        CONSTRAINT "product_slug_unique" UNIQUE ("slug"),
        CONSTRAINT "product_sku_unique" UNIQUE ("sku")
      );

      -- Add foreign key constraints
      ALTER TABLE "account" ADD CONSTRAINT "account_user_id_user_id_fk"
        FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade;

      ALTER TABLE "session" ADD CONSTRAINT "session_user_id_user_id_fk"
        FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade;

      ALTER TABLE "category" ADD CONSTRAINT "category_parent_id_category_id_fk"
        FOREIGN KEY ("parent_id") REFERENCES "public"."category"("id") ON DELETE set null;

      ALTER TABLE "product" ADD CONSTRAINT "product_category_id_category_id_fk"
        FOREIGN KEY ("category_id") REFERENCES "public"."category"("id") ON DELETE restrict;

      -- Create indexes
      CREATE INDEX IF NOT EXISTS "account_user_id_idx" ON "account" USING btree ("user_id");
      CREATE INDEX IF NOT EXISTS "account_provider_idx" ON "account" USING btree ("provider_id", "account_id");
      CREATE INDEX IF NOT EXISTS "session_token_idx" ON "session" USING btree ("token");
      CREATE INDEX IF NOT EXISTS "session_user_id_idx" ON "session" USING btree ("user_id");
      CREATE INDEX IF NOT EXISTS "user_email_idx" ON "user" USING btree ("email");
      CREATE INDEX IF NOT EXISTS "verification_identifier_idx" ON "verification" USING btree ("identifier");
      CREATE INDEX IF NOT EXISTS "category_slug_idx" ON "category" USING btree ("slug");
      CREATE INDEX IF NOT EXISTS "category_parent_idx" ON "category" USING btree ("parent_id");
      CREATE INDEX IF NOT EXISTS "product_slug_idx" ON "product" USING btree ("slug");
      CREATE INDEX IF NOT EXISTS "product_sku_idx" ON "product" USING btree ("sku");
      CREATE INDEX IF NOT EXISTS "product_category_idx" ON "product" USING btree ("category_id");
      CREATE INDEX IF NOT EXISTS "product_featured_idx" ON "product" USING btree ("is_featured");
    `);

    console.log('✅ Tables created/verified');

    const categoryNames = Array.from(new Set(SAMPLE_PRODUCTS.map((p) => p.category)));
    console.log(`Creating ${categoryNames.length} categories...`);

    const categoryMap = new Map();
    for (const name of categoryNames) {
      const slug = name.toLowerCase().replace(/\s+/g, '-');
      const result = await client.query(
        `INSERT INTO "category" ("name", "slug", "is_active")
         VALUES ($1, $2, true)
         ON CONFLICT ("slug") DO UPDATE SET "name" = EXCLUDED."name"
         RETURNING "id"`,
        [name, slug]
      );
      categoryMap.set(name, result.rows[0].id);
    }

    console.log(`Creating ${SAMPLE_PRODUCTS.length} products...`);

    for (const p of SAMPLE_PRODUCTS) {
      const categoryId = categoryMap.get(p.category);
      const images = [p.image, ...(p.secondaryImage ? [p.secondaryImage] : [])];

      await client.query(
        `INSERT INTO "product" (
          "name", "slug", "sku", "price", "compare_at_price", "is_active",
          "is_featured", "track_inventory", "inventory_quantity", "images", "category_id"
        ) VALUES ($1, $2, $3, $4, $5, true, $6, true, 50, $7, $8)
         ON CONFLICT ("slug") DO UPDATE SET
          "name" = EXCLUDED."name",
          "price" = EXCLUDED."price",
          "images" = EXCLUDED."images",
          "is_featured" = EXCLUDED."is_featured"`,
        [
          p.name,
          p.slug,
          p.id,
          p.price.toString(),
          p.compareAtPrice?.toString() || null,
          p.isFeatured || false,
          JSON.stringify(images),
          categoryId,
        ]
      );
    }

    console.log('✅ Seeding complete!');
  } finally {
    client.release();
    await pool.end();
  }
}

seed().catch((err) => {
  console.error('❌ Seeding failed:', err);
  process.exit(1);
});