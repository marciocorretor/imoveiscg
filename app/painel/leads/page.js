import PainelNav from '@/components/PainelNav';
import {listarLeads,listar} from '@/lib/db';
import {ETAPAS,NOMES,ORIGENS,fmt,zapLead} from '@/lib/funil';
import {mudarLead,excluirContato,novoContato} from '../actions';
export const dynamic='force-dynamic';
export default async function Leads({searchParams}){
  const q=await searchParams;const [leads,imoveis]=await Promise.all([listarLeads(),listar(true)]);
  const f=q.etapa&&NOMES[q.etapa]?q.etapa:'';const L=f?leads.filter(l=>l.etapa===f):leads;
  const cont=e=>leads.filter(l=>l.etapa===e).length;
  return(<main className="in pad"><h1>Contatos e funil</h1><PainelNav ativo="leads"/>
    <div className="chips"><a className={!f?'on':''} href="/painel/leads">Todos ({leads.length})</a>{[...ETAPAS,'perdido'].map(e=><a key={e} className={f===e?'on':''} href={`/painel/leads?etapa=${e}`}>{NOMES[e]} ({cont(e)})</a>)}</div>
    <details className="box" style={{marginBottom:16}}><summary><b>Cadastrar contato manualmente</b></summary>
      <form action={novoContato} className="fg"><div><label htmlFor="n-nome">Nome</label><input id="n-nome" name="nome" required/></div><div><label htmlFor="n-tel">Telefone</label><input id="n-tel" name="telefone" inputMode="tel"/></div>
      <div><label htmlFor="n-canal">De onde veio</label><select id="n-canal" name="canal"><option>WhatsApp</option><option>Instagram</option><option>TikTok</option><option>Indicação</option><option>Placa</option><option>Outro</option></select></div>
      <div><label htmlFor="n-im">Imóvel de interesse</label><select id="n-im" name="imovelId"><option value="">Nenhum</option>{imoveis.map(i=><option key={i.id} value={i.id}>{i.nome}</option>)}</select></div>
      <div className="full"><label htmlFor="n-notas">Observações</label><textarea id="n-notas" name="notas" rows={2}/></div><div className="full"><button className="btn" type="submit">Cadastrar</button></div></form></details>
    <ul className="plist leads">{L.map(l=>(<li key={l.id}><div style={{flex:'1 1 280px'}}>
      <b>{l.nome}</b> <span className="mut">· {ORIGENS[l.origem]||l.origem}{l.canal?' ('+l.canal+')':''} · {fmt(l.criado)}</span>
      <div className="mut">{l.telefone}{l.email?' · '+l.email:''}{l.imovelNome?' · '+l.imovelNome:''}{l.tipo?' · '+l.tipo:''}{l.local?' · '+l.local:''}{l.valor?' · pretende '+l.valor:''}</div>
      {l.mensagem&&<p style={{margin:'6px 0'}}>{l.mensagem}</p>}
      {zapLead(l.telefone)&&<a className="btn sec" href={zapLead(l.telefone)} target="_blank" rel="noopener noreferrer">Chamar no WhatsApp</a>}</div>
      <div style={{flex:'1 1 260px'}}><form action={mudarLead}><input type="hidden" name="id" value={l.id}/>
        <label htmlFor={'e'+l.id}>Etapa</label><select id={'e'+l.id} name="etapa" defaultValue={l.etapa}>{[...ETAPAS,'perdido'].map(e=><option key={e} value={e}>{NOMES[e]}</option>)}</select>
        <label htmlFor={'o'+l.id} style={{marginTop:6}}>Observações</label><textarea id={'o'+l.id} name="notas" rows={2} defaultValue={l.notas||''}/>
        <div className="row"><button className="btn" type="submit">Salvar</button></div></form>
        <form action={excluirContato}><input type="hidden" name="id" value={l.id}/><button className="btn sec" type="submit">Excluir</button></form></div></li>))}</ul>
    {!L.length&&<p className="mut">Nenhum contato aqui ainda.</p>}</main>);
}
