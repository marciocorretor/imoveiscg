import {FONE,WA,REDES,CRECI} from '@/lib/config';
export const metadata={title:'Fale conosco',description:'Entre em contato com Marcio Flores, corretor de imóveis em Campo Grande - MS.'};
export default function Page(){return(<main className="in pad prose">
<h1>Fale conosco</h1>
<p>Quer comprar, vender ou alugar um imóvel em Campo Grande? Fale comigo pelo canal que preferir.</p>
<p><a className="btn" href={`https://wa.me/${WA}?text=${encodeURIComponent('Olá, Marcio! Vim pelo seu site e gostaria de atendimento.')}`} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a></p>
<h2>Telefone e WhatsApp</h2><p>{FONE}</p>
<h2>Redes sociais</h2>
<ul>{REDES.map(([n,u])=><li key={n}><a href={u} target="_blank" rel="noopener noreferrer">{n}</a></li>)}</ul>
<h2>Registro profissional</h2><p>Marcio Flores · CRECI {CRECI}</p>
</main>)}
