import { Login } from '@/components/admin';
export const metadata={title:'Admin sign in'};
export default function LoginPage(){return <main className="inner-page"><div className="admin-login"><span className="eyebrow"><i/> PRIVATE ACCESS</span><h1>COMMAND <em>CENTER.</em></h1><p>Sign in to manage the universe.</p><Login/></div></main>}
