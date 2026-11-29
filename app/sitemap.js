import {listar} from '@/lib/db';
export const dynamic='force-dynamic';
export default async function sitemap(){
  const base=process.env.VERCEL_PROJECT_PRODUCTION_URL?'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL:'http://localhost:3000';
  let L=[];try{L=await listar()}catch(e){}
  return[{url:base,lastModified:new Date()},...L.map(i=>({url:`${base}/imovel/${i.id}`,lastModified:new Date()})),...['quem-somos','fale-conosco','politica-de-privacidade','cookies'].map(p=>({url:`${base}/${p}`}))];
}
