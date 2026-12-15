import { redirect } from 'next/navigation';
import { getAdmin } from '@/lib/auth';
import { Admin } from '@/components/admin';
export const dynamic='force-dynamic';
export const metadata={title:'Command center',robots:{index:false,follow:false}};
export default async function AdminPage(){if(!process.env.DATABASE_URL) return <main className="inner-page section"><h1>DATABASE NOT CONFIGURED</h1><p>Set DATABASE_URL and run the migrations before signing in.</p></main>;const user=await getAdmin();if(!user)redirect('/admin/login');return <Admin/>}
