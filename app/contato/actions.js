'use server';
import {redirect} from 'next/navigation';
import {criarLead} from '@/lib/db';
const t=(f,k,n=300)=>String(f.get(k)||'').trim().slice(0,n);
export async function enviarContato(f){
  const v=t(f,'volta',120),destino=/^\/[a-z0-9\-\/]*$/i.test(v)?v:'/';
  if(t(f,'site'))redirect(destino);
  const nome=t(f,'nome',100),tel=t(f,'telefone',30).replace(/[^\d+()\- ]/g,''),dig=tel.replace(/\D/g,'');
  if(nome.length<2||dig.length<10||dig.length>13||f.get('consent')!=='on')redirect(destino+'?erro=1#contato');
  const agora=new Date().toISOString(),o=t(f,'origem',20);
  await criarLead({id:crypto.randomUUID(),criado:agora,nome,telefone:tel,email:t(f,'email',120),mensagem:t(f,'mensagem',1000),
    origem:['imovel','vender','contato'].includes(o)?o:'contato',imovelId:t(f,'imovelId',60),imovelNome:t(f,'imovelNome',120),
    tipo:t(f,'tipo',30),local:t(f,'local',120),valor:t(f,'valor',30),etapa:'novo',notas:'',historico:[{etapa:'novo',em:agora}],consent:true});
  redirect(destino+'?enviado=1#contato');
}
