import {listar,listarPosts} from '@/lib/db';
export const dynamic='force-dynamic';
export default async function sitemap(){
  const base=process.env.VERCEL_PROJECT_PRODUCTION_URL?'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL:'http://localhost:3000';
  let L=[],P=[];try{L=await listar();P=await listarPosts()}catch(e){}
  const now=new Date();
  return[{url:base,lastModified:now},
    ...L.map(i=>({url:`${base}/imovel/${i.id}`,lastModified:now})),
    ...P.map(p=>({url:`${base}/blog/${p.slug}`,lastModified:new Date(p.atualizadoEm||p.publicadoEm||now)})),
    ...['blog','quero-vender','quem-somos','fale-conosco','politica-de-privacidade','cookies'].map(x=>({url:`${base}/${x}`,lastModified:now}))];
}
