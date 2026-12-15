import 'dotenv/config';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { db, pool } from '../src/db';
if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required');
migrate(db,{migrationsFolder:'./drizzle'}).then(()=>console.log('Migrations applied')).catch(e=>{console.error(e);process.exitCode=1}).finally(()=>pool.end());
