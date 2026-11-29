import Link from 'next/link';
import {notFound} from 'next/navigation';
import {obter} from '@/lib/db';
import {R} from '@/lib/util';
import {zap} from '@/lib/config';
import {siteUrl} from '@/lib/site';
import Gallery from '@/components/Gallery';
import ShareButton from '@/components/ShareButton';
import ContatoForm from '@/components/ContatoForm';
export const dynamic='force-dynamic';
const curto=i=>[i.local,i.util?i.util+' m²':'',i.suites?i.suites+' suítes':'',i.vagas?i.vagas+' vagas':''].filter(Boolean).join(' · ');
export async function generateMetadata({params}){
  const {id}=await params;const i=await obter(id);if(!i||i.ativo===false)return{};
  const base=await siteUrl(),url=`${base}/imovel/${i.id}`,titulo=`${i.nome} · ${R(i.valor)}`;
  const desc=(curto(i)+(i.resumo?'. '+i.resumo:'')).slice(0,200);
  const f=i.fotos[0],img=f?`${base}/_next/image?url=${encodeURIComponent(f)}&w=1200&q=70`:null;
  return{title:titulo,description:desc.slice(0,160),alternates:{canonical:url},
    openGraph:{type:'website',locale:'pt_BR',siteName:'Marcio Flores · Corretor de Imóveis',url,title:titulo,description:desc,images:img?[{url:img,width:1200,alt:i.nome}]:[]},
    twitter:{card:'summary_large_image',title:titulo,description:desc,images:img?[img]:[]}};
}
export default async function Imovel({params,searchParams}){
  const {id}=await params;const q=await searchParams;const i=await obter(id);if(!i||i.ativo===false)notFound();
  const url=`${await siteUrl()}/imovel/${i.id}`;
  const linhas=[['Área útil',i.util&&i.util+' m²'],['Área total',i.total&&i.total+' m²'],['Quartos',i.quartos],['Suítes',i.suites],['Banheiros',i.banh],['Vagas',i.vagas],['Condomínio',i.cond&&R(i.cond)],['IPTU',i.iptu&&R(i.iptu)]].filter(x=>x[1]);
  return(<div className="in">
    <Link className="back" href="/">‹ Ver todos os imóveis</Link>
    <Gallery fotos={i.fotos} nome={i.nome}/>
    <div className="det"><div><h1>{i.titulo}</h1><p className="mut">{i.local}{i.status?' · '+i.status:''}</p><p>{i.resumo}</p>
      {i.dif.length>0&&<><h2 style={{fontSize:22,margin:'22px 0 8px'}}>Diferenciais</h2><ul className="dif">{i.dif.map(d=><li key={d}>{d}</li>)}</ul></>}</div>
      <aside className="box"><div className="price" style={{margin:0}}>{R(i.valor)}{i.fin==='Aluguel'?'/mês':''}</div>
        <dl>{linhas.map(([k,v])=><div key={k} style={{display:'contents'}}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <a className="btn" data-ev="whatsapp" style={{display:'block',textAlign:'center'}} href={zap(i.nome,url)} target="_blank" rel="noopener noreferrer">Agendar visita pelo WhatsApp</a>
        <div style={{marginTop:10}}><ShareButton url={url} titulo={`${i.nome} · ${R(i.valor)}`}/></div>
        <div style={{marginTop:16}}><h2 style={{fontSize:18,margin:'0 0 8px'}}>Prefere que eu entre em contato?</h2><ContatoForm origem="imovel" volta={`/imovel/${i.id}`} imovelId={i.id} imovelNome={i.nome} enviado={q.enviado} erro={q.erro}/></div>
        <p className="mut" style={{fontSize:13,margin:'10px 0 0'}}>Marcio Flores · CRECI 15639</p></aside></div></div>);
}
