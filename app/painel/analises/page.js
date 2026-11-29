import PainelNav from '@/components/PainelNav';
import {estatisticas,listarLeads,listar} from '@/lib/db';
import {ETAPAS,NOMES,alcancou,pct} from '@/lib/funil';
export const dynamic='force-dynamic';
const Barra=({v,max,rot})=>(<div className="brow"><span>{rot}</span><div className="bar"><i style={{width:(max?Math.max(2,Math.round(v*100/max)):0)+'%'}}/></div><b>{v}</b></div>);
export default async function Analises({searchParams}){
  const q=await searchParams;const dias=[7,30,90].includes(+q.dias)?+q.dias:30;
  const [st,leads,imoveis]=await Promise.all([estatisticas(dias),listarLeads(),listar(true)]);
  const T=Object.fromEntries(st.tipo.map(x=>[x.tipo,x.n]));const views=T.view||0,zap=T.whatsapp||0,sh=T.share||0;
  const L=leads.filter(l=>new Date(l.criado).getTime()>=Date.now()-dias*864e5);
  const vi=st.porImovel.filter(x=>x.tipo==='view').reduce((a,x)=>a+x.n,0);
  const por=(id,t)=>(st.porImovel.find(x=>x.imovel===id&&x.tipo===t)||{n:0}).n;
  const maxDia=Math.max(1,...st.dia.map(x=>x.n));
  return(<main className="in pad"><h1>Análises</h1><PainelNav ativo="analises"/>
    <div className="chips">{[7,30,90].map(d=><a key={d} className={d===dias?'on':''} href={`/painel/analises?dias=${d}`}>Últimos {d} dias</a>)}</div>
    <p className="mut">As visitas contam acessos às páginas, sem identificar pessoas. As suas próprias visitas ao site público também entram na conta.</p>
    <div className="stats"><div><b>{views}</b><span>visitas ao site</span></div><div><b>{vi}</b><span>visitas a imóveis</span></div><div><b>{zap}</b><span>cliques no WhatsApp</span></div><div><b>{sh}</b><span>compartilhamentos</span></div><div><b>{L.length}</b><span>contatos recebidos</span></div></div>
    <section className="box"><h2>Fluxo do site</h2>
      <Barra rot="Visitas ao site" v={views} max={views}/><Barra rot="Visitas a páginas de imóveis" v={vi} max={views}/><Barra rot="Cliques no WhatsApp" v={zap} max={views}/><Barra rot="Contatos por formulário" v={L.filter(l=>l.origem!=='manual').length} max={views}/>
      <p className="mut">Interesse nos imóveis (WhatsApp e formulários ÷ visitas a imóveis): {pct(zap+L.filter(l=>l.origem==='imovel').length,vi)}</p></section>
    <section className="box"><h2>Funil de vendas</h2>
      {ETAPAS.map((e,i)=><Barra key={e} rot={NOMES[e]} v={L.filter(l=>alcancou(l,i)).length} max={L.length}/>)}
      <p className="mut">Contatos do período que chegaram a cada etapa. Conversão em venda: {pct(L.filter(l=>alcancou(l,4)).length,L.length)}. Perdidos: {L.filter(l=>l.etapa==='perdido').length}.</p></section>
    <section className="box"><h2>Visitas por dia</h2>{st.dia.length?<div className="dias">{st.dia.map(x=><div key={x.d} title={`${x.d}: ${x.n}`}><i style={{height:Math.max(3,Math.round(x.n*100/maxDia))+'%'}}/><small>{x.d.slice(0,2)}</small></div>)}</div>:<p className="mut">Sem visitas no período.</p>}</section>
    <section className="box"><h2>Por imóvel</h2><table className="tb"><thead><tr><th>Imóvel</th><th>Visitas</th><th>WhatsApp</th><th>Compart.</th><th>Contatos</th></tr></thead><tbody>
      {imoveis.map(i=><tr key={i.id}><td>{i.nome}</td><td>{por(i.id,'view')}</td><td>{por(i.id,'whatsapp')}</td><td>{por(i.id,'share')}</td><td>{L.filter(l=>l.imovelId===i.id).length}</td></tr>)}</tbody></table></section>
    <section className="box"><h2>De onde vêm as visitas</h2>{st.refs.length?st.refs.map(r=><Barra key={r.ref} rot={r.ref} v={r.n} max={st.refs[0].n}/>):<p className="mut">Sem dados ainda.</p>}
      <p className="mut">Dica: nos links que você divulga, acrescente ?utm_source=instagram (ou tiktok, youtube, whatsapp) para identificar a origem.</p></section>
  </main>);
}
