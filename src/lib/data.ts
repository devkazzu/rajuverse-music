import { db } from '@/db';
import { entries, settings } from '@/db/schema';
import { desc, eq } from 'drizzle-orm';
export type Entry = typeof entries.$inferSelect;
export async function publicEntries(): Promise<Entry[]> {
  if (!process.env.DATABASE_URL) return [];
  try { return await db.select().from(entries).where(eq(entries.published,true)).orderBy(desc(entries.createdAt)); } catch (error) { console.error('Unable to load published content', error); return []; }
}
export async function publicSettings(): Promise<Record<string,string>> {
  if (!process.env.DATABASE_URL) return {};
  try { const rows = await db.select().from(settings); return Object.fromEntries(rows.map(r=>[r.key, String(r.value)])); } catch { return {}; }
}
