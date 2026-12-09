import Link from 'next/link';
import {notFound} from 'next/navigation';
import {obter} from '@/lib/db';
import {R,precoTxt} from '@/lib/util';
import {md} from '@/lib/md';
import {zap} from '@/lib/config';
import {siteUrl} from '@/lib/site';
import Gallery from '@/components/Gallery';
import ShareButton from '@/components/ShareButton';
import ContatoForm from '@/components/ContatoForm';
export const dynamic='force-dynamic';
const limpa=s=>String(s).replace(/[#*_]/g,'').replace(/\s+/g,' ').trim().toLowerCase();
const semTitulo=(t,i)=>{const L=String(t||'').split('\n');const k=L.findIndex(x=>x.trim());if(k>=0&&/^#{1,3}\s/.test(L[k].trim())&&[limpa(i.titulo),limpa(i.nome)].includes(limpa(L[k])))L.splice(k,1);return L.join('\n')};
const curto=i=>[i.local,i.util?i.util+' m²':'',i.suites?i.suites+' suítes':'',i.vagas?i.vagas+' vagas':''].filter(Boolean).join(' · ');
const CSS='.gmain>img{height:auto!important;aspect-ratio:3/2}.det{grid-template-columns:minmax(0,3fr) minmax(0,2fr)}.det>div,.det>aside{min-width:0}@media(max-width:800px){.det{grid-template-columns:minmax(0,1fr)}}.gmain,.gthumbs,.gmain>img{max-width:100%}.gthumbs{overflow-x:auto}.det h1,.desc,.dif{overflow-wrap:anywhere}.gthumbs img{width:84px;height:60px}.desc p{margin:0 0 14px}.desc h2{font-size:22px;margin:24px 0 8px}.desc h3{font-size:19px;margin:18px 0 6px}.desc ul,.desc ol{padding-left:22px;margin:0 0 14px}.desc li{margin:4px 0}.desc a{text-decoration:underline}';
export async function generateMetadata({params}){
  const {id}=await params;const i=await obter(id);if(!i||i.ativo===false)return{};
  const base=await siteUrl(),url=`${base}/imovel/${i.id}`,titulo=`${i.nome} · ${precoTxt(i)}`;
  const desc=(curto(i)+(i.resumo?'. '+i.resumo.replace(/[#*_]/g,'').replace(/\s+/g,' '):'')).slice(0,200);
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
    <style>{CSS}</style>
    <Link className="back" href="/">‹ Ver todos os imóveis</Link>
    <div className="det"><div><div style={{marginBottom:20}}><Gallery fotos={i.fotos} nome={i.nome}/></div><h1>{i.titulo}</h1><p className="mut">{i.local}{i.status?' · '+i.status:''}</p>
      <div className="desc" dangerouslySetInnerHTML={{__html:md(semTitulo(i.resumo,i))}}/>
      {i.dif.length>0&&<><h2 style={{fontSize:22,margin:'22px 0 8px'}}>Diferenciais</h2><ul className="dif">{i.dif.map(d=><li key={d}>{d.replace(/^[▪■●◦▫•·‣▸*-]\s*/,'')}</li>)}</ul></>}</div>
      <aside className="box"><div className="price" style={{margin:0}}>{precoTxt(i)}</div>
        <dl>{linhas.map(([k,v])=><div key={k} style={{display:'contents'}}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <a className="btn" data-ev="whatsapp" style={{display:'block',textAlign:'center'}} href={zap(i.nome,url)} target="_blank" rel="noopener noreferrer">Agendar visita pelo WhatsApp</a>
        <div style={{marginTop:10}}><ShareButton url={url} titulo={`${i.nome} · ${precoTxt(i)}`}/></div>
        <div style={{marginTop:16}}><h2 style={{fontSize:18,margin:'0 0 8px'}}>Prefere que eu entre em contato?</h2><ContatoForm origem="imovel" volta={`/imovel/${i.id}`} imovelId={i.id} imovelNome={i.nome} enviado={q.enviado} erro={q.erro}/></div>
        <p className="mut" style={{fontSize:13,margin:'10px 0 0'}}>Marcio Flores · CRECI 15639</p></aside></div></div>);
}
