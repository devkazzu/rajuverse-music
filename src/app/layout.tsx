import type { Metadata } from 'next';
import { Header,Footer } from '@/components/shell';
import { PlayerProvider } from '@/components/player';
import { publicSettings } from '@/lib/data';
import './globals.css';
const base=process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
export const metadata:Metadata={metadataBase:new URL(base),title:{default:'RAJVERSE MUSIC — Official Music Universe',template:'%s | RAJVERSE MUSIC'},description:'The official universe of RAJVERSE, independent hip-hop artist Raju Mahato from Assam, India.',openGraph:{title:'RAJVERSE MUSIC',description:'From the streets to the universe.',images:['/images/hero.png'],type:'website'},twitter:{card:'summary_large_image'}};
export default async function RootLayout({children}:{children:React.ReactNode}){const socials=await publicSettings();return <html lang="en"><body><PlayerProvider><Header/>{children}<Footer socials={socials}/></PlayerProvider></body></html>}
