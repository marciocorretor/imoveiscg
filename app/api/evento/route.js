import {registrarEvento} from '@/lib/db';
const OK=['view','whatsapp','share'];
export async function POST(req){
  try{
    if(/bot|crawl|spider/i.test(req.headers.get('user-agent')||''))return new Response(null,{status:204});
    const b=await req.json();
    if(!OK.includes(b.tipo))return new Response(null,{status:400});
    await registrarEvento({tipo:b.tipo,caminho:String(b.caminho||'').slice(0,200),imovel:b.imovel?String(b.imovel).slice(0,60):null,ref:String(b.ref||'direto').slice(0,60)});
  }catch(e){}
  return new Response(null,{status:204});
}
