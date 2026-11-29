import './globals.css';
import Link from 'next/link';
import Logo from '@/components/Logo';
import Track from '@/components/Track';
import {NOME,CRECI,FONE,REDES,WA} from '@/lib/config';
const base=process.env.VERCEL_PROJECT_PRODUCTION_URL?'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL:'http://localhost:3000';
export const metadata={metadataBase:new URL(base),title:`${NOME} · Corretor de Imóveis em Campo Grande`,description:`Imóveis selecionados em Campo Grande - MS com ${NOME}, CRECI ${CRECI}.`};
export default function Layout({children}){
  return(<html lang="pt-BR" style={{'--f-head':"'Bricolage Grotesque'",'--f-body':"'Instrument Sans'"}}>
    <head>
      <link rel="preconnect" href="https://fonts.googleapis.com"/>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin=""/>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700&family=Instrument+Sans:wght@400;500;600&display=swap"/>
    </head>
    <body>
    <Track/>
    <div className="top"><div className="in"><Link href="/" style={{display:'flex',alignItems:'center',gap:10}}><Logo/><b>{NOME}</b></Link><span>Corretor de imóveis · CRECI {CRECI} · Campo Grande - MS</span></div></div>
    {children}
    <footer><div className="in">
      <p>{NOME} · CRECI {CRECI} · WhatsApp {FONE}</p>
      <p>{REDES.map(([n,u])=><a key={n} href={u} target="_blank" rel="noopener noreferrer">{n}</a>)}</p>
      <p><Link href="/blog">Blog</Link><Link href="/quero-vender">Quero vender meu imóvel</Link><Link href="/quem-somos">Quem somos</Link><Link href="/fale-conosco">Fale conosco</Link><Link href="/politica-de-privacidade">Política de privacidade</Link><Link href="/cookies">Cookies</Link></p>
      <p style={{opacity:.8}}>Valores e condições sujeitos a confirmação. Imagens ilustrativas.</p>
    </div></footer>
    <a className="btn fab" data-ev="whatsapp" href={`https://wa.me/${WA}`} target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>
  </body></html>);
}
