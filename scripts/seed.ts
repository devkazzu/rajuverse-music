import 'dotenv/config';
import { db, pool } from '../src/db';
import { adminUsers } from '../src/db/schema';
import { hashPassword } from '../src/lib/password';
async function seed(){ const email=process.env.ADMIN_EMAIL?.trim().toLowerCase(), password=process.env.ADMIN_PASSWORD; if(!email || !password || password.length<12) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (at least 12 characters)'); const existing=await db.select().from(adminUsers).limit(1); if(existing.length){console.log('Admin already exists; no changes made.');return;} await db.insert(adminUsers).values({email,passwordHash:await hashPassword(password)}); console.log('Admin created. No fictional releases were seeded.'); }
seed().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>pool.end());
