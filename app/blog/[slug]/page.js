import Link from 'next/link';
import {notFound} from 'next/navigation';
import {obterPost} from '@/lib/db';
import {md,fdata} from '@/lib/md';
import {siteUrl} from '@/lib/site';
import ShareButton from '@/components/ShareButton';
export const dynamic='force-dynamic';
export async function generateMetadata({params}){
  const {slug}=await params;const p=await obterPost(slug);if(!p||!p.publicado)return{};
  const base=await siteUrl(),url=`${base}/blog/${p.slug}`;
  const img=p.capa?`${base}/_next/image?url=${encodeURIComponent(p.capa)}&w=1200&q=70`:null;
  return{title:p.titulo,description:p.resumo,alternates:{canonical:url},
    openGraph:{type:'article',locale:'pt_BR',url,title:p.titulo,description:p.resumo,publishedTime:p.publicadoEm,images:img?[{url:img,width:1200}]:[]},
    twitter:{card:'summary_large_image',title:p.titulo,description:p.resumo,images:img?[img]:[]}};
}
export default async function Artigo({params}){
  const {slug}=await params;const p=await obterPost(slug);if(!p||!p.publicado)notFound();
  const url=`${await siteUrl()}/blog/${p.slug}`;
  const ld={'@context':'https://schema.org','@type':'Article',headline:p.titulo,description:p.resumo,datePublished:p.publicadoEm,dateModified:p.atualizadoEm||p.publicadoEm,author:{'@type':'Person',name:'Marcio Flores'},mainEntityOfPage:url};
  return(<main className="in pad art prose">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld).replace(/</g,'\\u003c')}}/>
    <Link className="back" href="/blog">‹ Todos os artigos</Link>
    <h1>{p.titulo}</h1><p className="mut">Por Marcio Flores · {fdata(p.publicadoEm)}</p>
    {p.capa&&<img className="capa" src={p.capa} alt=""/>}
    <div dangerouslySetInnerHTML={{__html:md(p.conteudo)}}/>
    {p.fontes&&p.fontes.length>0&&<><h2>Fontes</h2><ul>{p.fontes.map(f=><li key={f}>{/^https?:\/\//.test(f)?<a href={f} target="_blank" rel="noopener noreferrer">{f}</a>:f}</li>)}</ul></>}
    <p className="mut" style={{fontSize:14}}>Conteúdo informativo. Regras, taxas e prazos podem mudar e variam conforme o caso; confirme sua situação com os órgãos e profissionais responsáveis.</p>
    <div className="ok"><b>Quer comprar, vender ou alugar?</b> <Link href="/fale-conosco">Fale comigo</Link> ou <Link href="/quero-vender">anuncie seu imóvel</Link>.</div>
    <div style={{maxWidth:260}}><ShareButton url={url} titulo={p.titulo}/></div>
  </main>);
}
