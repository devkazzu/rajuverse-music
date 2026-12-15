import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { eq } from 'drizzle-orm';
import { db } from '@/db';
import { sessions } from '@/db/schema';
import { SESSION_COOKIE,validOrigin } from '@/lib/auth';
import { digest } from '@/lib/password';
export async function POST(request:Request){if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'}, {status:403});const token=(await cookies()).get(SESSION_COOKIE)?.value;if(token)await db.delete(sessions).where(eq(sessions.tokenHash,digest(token)));const res=NextResponse.json({success:true});res.cookies.delete(SESSION_COOKIE);return res}
