import PainelNav from '@/components/PainelNav';
import CopiarTexto from '@/components/CopiarTexto';
import {listar} from '@/lib/db';
import {R,slug} from '@/lib/util';
import {FONE,CRECI,NOME} from '@/lib/config';
export const dynamic='force-dynamic';
const FORM={feed:'Feed (1080×1350)',stories:'Stories e reels (1080×1920)',quadrado:'Quadrado (1080×1080)'};
function legenda(i){
  const fatos=[i.util>0&&`${i.util} m²`,i.quartos>0&&`${i.quartos} quartos`,i.suites>0&&`${i.suites} suítes`,i.vagas>0&&`${i.vagas} vagas`].filter(Boolean).join(' · ');
  const dif=i.dif.slice(0,5).map(d=>`✔️ ${d}`).join('\n');
  const bairro=slug((i.local||'').split(',')[0]).replace(/-/g,'');
  const tags=['#imoveiscampogrande','#campogrande','#corretordeimoveis','#imoveismS'.toLowerCase(),'#casaapartamento','#imoveisdealtopadrao',bairro&&'#'+bairro].filter(Boolean).join(' ');
  return `🏡 ${i.nome}\n📍 ${i.local}\n${fatos?fatos+'\n':''}💰 ${R(i.valor)}${i.fin==='Aluguel'?'/mês':''}\n\n${dif}\n\n📲 Agende sua visita: ${FONE}\n${NOME} | CRECI ${CRECI}\n\n${tags}`;
}
export default async function Artes({searchParams}){
  const q=await searchParams;const L=await listar(true);
  if(!L.length)return(<main className="in pad"><h1>Artes para redes sociais</h1><PainelNav ativo="artes"/><p className="mut">Cadastre um imóvel primeiro.</p></main>);
  const im=L.find(x=>x.id===q.imovel)||L[0];
  const formato=FORM[q.formato]?q.formato:'feed',modelo=q.modelo==='destaque'?'destaque':'classico';
  const foto=Math.min(Math.max(parseInt(q.foto,10)||0,0),Math.max(im.fotos.length-1,0));
  const src=`/painel/arte/${im.id}?formato=${formato}&modelo=${modelo}&foto=${foto}`;
  return(<main className="in pad"><h1>Artes para redes sociais</h1><PainelNav ativo="artes"/>
    <form method="get" className="fg">
      <div><label htmlFor="a-im">Imóvel</label><select id="a-im" name="imovel" defaultValue={im.id}>{L.map(x=><option key={x.id} value={x.id}>{x.nome}</option>)}</select></div>
      <div><label htmlFor="a-f">Formato</label><select id="a-f" name="formato" defaultValue={formato}>{Object.entries(FORM).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></div>
      <div><label htmlFor="a-m">Modelo</label><select id="a-m" name="modelo" defaultValue={modelo}><option value="classico">Foto inteira com texto</option><option value="destaque">Foto em cima, painel verde embaixo</option></select></div>
      <div><label htmlFor="a-fo">Foto</label><select id="a-fo" name="foto" defaultValue={String(foto)}>{im.fotos.length?im.fotos.map((_,n)=><option key={n} value={n}>{n===0?'Foto 1 (capa)':'Foto '+(n+1)}</option>):<option value="0">Sem fotos</option>}</select></div>
      <div className="full"><button className="btn" type="submit">Atualizar prévia</button></div>
    </form>
    <div className="arte-prev"><img src={src} alt={`Prévia da arte de ${im.nome}`} style={{width:'100%',maxWidth:formato==='stories'?300:420,borderRadius:10,border:'1px solid var(--line)'}}/>
      <div><p className="mut">A imagem é gerada na hora. Se a prévia demorar ou não aparecer, espere alguns segundos e atualize.</p>
        <a className="btn" href={src} download={`arte-${im.id}-${formato}.png`}>Baixar imagem (PNG)</a></div></div>
    <section className="box" style={{marginTop:18}}><h2>Legenda sugerida</h2><textarea id="legenda" rows={12} readOnly defaultValue={legenda(im)}/>
      <div className="row"><CopiarTexto alvo="legenda"/></div>
      <p className="mut" style={{fontSize:14}}>Legenda montada a partir dos dados do imóvel, sem IA. Revise antes de publicar e edite como preferir. No Instagram, links na legenda não são clicáveis: use o link da bio.</p></section>
  </main>);
}
