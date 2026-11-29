import {ImageResponse} from 'next/og';
import {obter} from '@/lib/db';
import {R} from '@/lib/util';
import {FONE,CRECI,NOME} from '@/lib/config';
export const dynamic='force-dynamic';
const FORMATOS={feed:[1080,1350],stories:[1080,1920],quadrado:[1080,1080]};
const fonte=async(o,n)=>(await fetch(`${o}/fonts/Sans-${n}.ttf`)).arrayBuffer();
const Logo=()=>(<svg width="64" height="64" viewBox="0 0 120 120"><path d="M24 50 L60 22 L96 50" fill="none" stroke="#D2A468" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/><path d="M24 100 V62 L42 84 L60 62 V100" fill="none" stroke="#F3F1EA" strokeWidth="8"/><path d="M74 100 V62 H98 M74 81 H92" fill="none" stroke="#F3F1EA" strokeWidth="8"/></svg>);
export async function GET(req,{params}){
  const {id}=await params;const u=new URL(req.url);
  const i=await obter(id);if(!i)return new Response('Imóvel não encontrado',{status:404});
  const fm=FORMATOS[u.searchParams.get('formato')]?u.searchParams.get('formato'):'feed',[w,h]=FORMATOS[fm];
  const modelo=u.searchParams.get('modelo')==='destaque'?'destaque':'classico';
  const n=Math.max(0,Math.min(i.fotos.length-1,parseInt(u.searchParams.get('foto'),10)||0));
  const f=i.fotos[n],foto=f?(f.startsWith('http')?f:u.origin+f):null;
  const [bold,reg]=await Promise.all([fonte(u.origin,'Bold'),fonte(u.origin,'Regular')]);
  const stories=fm==='stories',padT=stories?210:56,padB=stories?250:60;
  const tag=i.status||(i.fin==='Aluguel'?'Para alugar':'À venda');
  const fatos=[i.util>0&&`${i.util} m²`,i.quartos>0&&`${i.quartos} quartos`,i.suites>0&&`${i.suites} suítes`,i.vagas>0&&`${i.vagas} vagas`].filter(Boolean);
  const preco=`${R(i.valor)}${i.fin==='Aluguel'?'/mês':''}`;
  const tamNome=i.nome.length>26?58:i.nome.length>18?68:78;
  const Tag=()=>(<div style={{display:'flex',alignSelf:'flex-start',background:'#B98A52',color:'#1E2321',padding:'8px 24px',borderRadius:999,fontSize:30,fontWeight:700}}>{tag}</div>);
  const Bloco=()=>(<div style={{display:'flex',flexDirection:'column',color:'#F3F1EA'}}>
    <div style={{display:'flex',fontSize:tamNome,fontWeight:700,lineHeight:1.05,marginTop:18}}>{i.nome}</div>
    <div style={{display:'flex',fontSize:32,marginTop:12,opacity:.92}}>{i.local}</div>
    <div style={{display:'flex',fontSize:76,fontWeight:700,color:'#E3C08C',marginTop:20}}>{preco}</div>
    <div style={{display:'flex',flexWrap:'wrap',marginTop:14}}>{fatos.map(x=><div key={x} style={{display:'flex',fontSize:30,border:'2px solid rgba(243,241,234,.6)',borderRadius:12,padding:'6px 18px',marginRight:12,marginTop:10}}>{x}</div>)}</div>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginTop:30,borderTop:'2px solid rgba(243,241,234,.35)',paddingTop:22}}>
      <div style={{display:'flex',flexDirection:'column'}}><div style={{display:'flex',fontSize:26}}>Agende sua visita</div><div style={{display:'flex',fontSize:40,fontWeight:700}}>{FONE}</div></div>
      <div style={{display:'flex',flexDirection:'column',alignItems:'flex-end',fontSize:24}}><div style={{display:'flex'}}>{`${NOME} · CRECI ${CRECI}`}</div><div style={{display:'flex'}}>{u.host}</div></div>
    </div></div>);
  const img=foto?<img src={foto} width={w} height={modelo==='destaque'?Math.round(h*.52):h} style={{objectFit:'cover'}}/>:null;
  const jsx=modelo==='destaque'
    ?(<div style={{width:w,height:h,display:'flex',flexDirection:'column',background:'#2F4A3C',fontFamily:'Sans'}}>
        <div style={{display:'flex',position:'relative',width:w,height:Math.round(h*.52)}}>{img}
          <div style={{position:'absolute',top:padT,left:64,display:'flex',alignItems:'center',color:'#F3F1EA',fontSize:34,fontWeight:700}}><Logo/><div style={{display:'flex',marginLeft:14}}>{NOME}</div></div></div>
        <div style={{display:'flex',flexDirection:'column',flex:1,padding:`28px 64px ${padB}px`,justifyContent:'space-between'}}><Tag/><Bloco/></div></div>)
    :(<div style={{width:w,height:h,display:'flex',position:'relative',background:'#2F4A3C',fontFamily:'Sans'}}>
        {img}
        <div style={{position:'absolute',top:0,left:0,width:w,height:h,display:'flex',backgroundImage:'linear-gradient(to top, rgba(18,28,23,0.95) 0%, rgba(18,28,23,0.7) 42%, rgba(18,28,23,0) 72%)'}}/>
        <div style={{position:'absolute',top:padT,left:64,display:'flex',alignItems:'center',color:'#F3F1EA',fontSize:34,fontWeight:700}}><Logo/><div style={{display:'flex',marginLeft:14}}>{NOME}</div></div>
        <div style={{position:'absolute',left:64,right:64,bottom:padB,display:'flex',flexDirection:'column'}}><Tag/><Bloco/></div></div>);
  return new ImageResponse(jsx,{width:w,height:h,fonts:[{name:'Sans',data:reg,weight:400,style:'normal'},{name:'Sans',data:bold,weight:700,style:'normal'}]});
}
