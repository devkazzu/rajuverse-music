import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
const globalDb = globalThis as typeof globalThis & { rajPool?: Pool };
export const pool = globalDb.rajPool || new Pool({connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 3000});
if (process.env.NODE_ENV !== 'production') globalDb.rajPool = pool;
export const db = drizzle(pool);
