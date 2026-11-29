import Link from 'next/link';
export default function PainelNav({ativo}){
  const L=[['imoveis','/painel','Imóveis'],['leads','/painel/leads','Contatos e funil'],['analises','/painel/analises','Análises'],['blog','/painel/blog','Blog'],['artes','/painel/artes','Artes']];
  return(<nav className="pnav" aria-label="Painel">{L.map(([k,h,n])=><Link key={k} href={h} className={k===ativo?'on':''}>{n}</Link>)}</nav>);
}
