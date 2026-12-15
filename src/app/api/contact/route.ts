import { NextRequest,NextResponse } from 'next/server';
import { z } from 'zod';
import { db } from '@/db';
import { inquiries } from '@/db/schema';
import { validOrigin,clientKey,takeRateLimit } from '@/lib/auth';
const schema=z.object({name:z.string().trim().min(1).max(120),email:z.email().max(254),phone:z.string().max(40).default(''),bookingType:z.string().max(80).default(''),eventDate:z.string().max(20).default(''),message:z.string().trim().min(1).max(5000)});
export async function POST(request:NextRequest){if(!validOrigin(request))return NextResponse.json({error:'Invalid origin'}, {status:403});try{if(!await takeRateLimit(clientKey(request,'contact'),5,3600))return NextResponse.json({error:'Too many requests. Please try again later.'},{status:429});const data=schema.parse(await request.json());await db.insert(inquiries).values(data);return NextResponse.json({success:true},{status:201})}catch(e){return NextResponse.json({error:e instanceof z.ZodError?'Please check your details.':'Unable to send your inquiry right now.'},{status:e instanceof z.ZodError?400:503})}}
