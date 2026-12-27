import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

import pg from 'pg';
const { Pool } = pg;

const SAMPLE_PRODUCTS = [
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

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function seed() {
  console.log('🌱 Seeding database...');

  const client = await pool.connect();

  try {
    // Create tables if they don't exist
    console.log('Creating tables...');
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

      -- Add foreign key constraints if they don't exist
      DO $$
      BEGIN
        IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'account_user_id_user_id_fk') THEN
          ALTER TABLE "account" ADD CONSTRAINT "account_user_id_user_id_fk"
            FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade;
        END IF;

        IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'session_user_id_user_id_fk') THEN
          ALTER TABLE "session" ADD CONSTRAINT "session_user_id_user_id_fk"
            FOREIGN KEY ("user_id") REFERENCES "public"."user"("id") ON DELETE cascade;
        END IF;

        IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'category_parent_id_category_id_fk') THEN
          ALTER TABLE "category" ADD CONSTRAINT "category_parent_id_category_id_fk"
            FOREIGN KEY ("parent_id") REFERENCES "public"."category"("id") ON DELETE set null;
        END IF;

        IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'product_category_id_category_id_fk') THEN
          ALTER TABLE "product" ADD CONSTRAINT "product_category_id_category_id_fk"
            FOREIGN KEY ("category_id") REFERENCES "public"."category"("id") ON DELETE restrict;
        END IF;
      END $$;

      -- Create indexes
      CREATE INDEX IF NOT EXISTS "account_user_id_idx" ON "account" USING btree ("user_id");
      CREATE INDEX IF NOT EXISTS "session_token_idx" ON "session" USING btree ("token");
      CREATE INDEX IF NOT EXISTS "session_user_id_idx" ON "session" USING btree ("user_id");
      CREATE INDEX IF NOT EXISTS "user_email_idx" ON "user" USING btree ("email");
      CREATE INDEX IF NOT EXISTS "verification_identifier_idx" ON "verification" USING btree ("identifier");
      CREATE INDEX IF NOT EXISTS "category_slug_idx" ON "category" USING btree ("slug");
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
