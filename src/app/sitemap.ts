import type { MetadataRoute } from 'next';
import { publicEntries } from '@/lib/data';
export const dynamic='force-dynamic';
export default async function sitemap():Promise<MetadataRoute.Sitemap>{const base=process.env.NEXT_PUBLIC_SITE_URL||'http://localhost:3000';const items=await publicEntries();const routes=['','music','videos','lyrics','about','gallery','shows','contact'];const kind:Record<string,string>={track:'music',album:'music',video:'videos',photo:'gallery',show:'shows'};return [...routes.map(x=>({url:`${base}/${x}`})),...items.filter(x=>kind[x.kind]).map(x=>({url:`${base}/${kind[x.kind]}/${x.slug}`}))]}
