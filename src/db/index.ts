import { Pool } from 'pg';
import { PoolClient } from 'pg';

declare global {
  var __db: { client: Pool };
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Singleton pool
if (process.env.NODE_ENV !== 'production') {
  globalThis.__db = { client: pool };
}

export const db = globalThis.__db ?? { client: pool };

export function getDbClient() {
  return pool;
}

export * from './schema';