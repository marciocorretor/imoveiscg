import Link from 'next/link';
import {notFound} from 'next/navigation';
import {obterPost} from '@/lib/db';
import FotoInput from '@/components/FotoInput';
import {salvarArtigo,excluirArtigo} from '../actions';
export const dynamic='force-dynamic';
const VAZIO={slug:'',titulo:'',resumo:'',conteudo:'',fontes:[],capa:'',publicado:false};
export default async function Editar({params}){
  const {id}=await params;const novo=id==='novo';
  const p=novo?VAZIO:await obterPost(id);if(!p)notFound();
  return(<main className="in pad" style={{maxWidth:820}}><Link className="back" href="/painel/blog">‹ Voltar</Link><h1>{novo?'Novo artigo':'Editar artigo'}</h1>
    <form action={salvarArtigo}><input type="hidden" name="slugOrig" value={p.slug}/>
      <div className="fg">
        <div className="full"><label htmlFor="titulo">Título</label><input id="titulo" name="titulo" defaultValue={p.titulo} required/></div>
        <div className="full"><label htmlFor="resumo">Resumo (aparece no Google e nos cartões, até 300 caracteres)</label><textarea id="resumo" name="resumo" rows={2} maxLength={300} defaultValue={p.resumo}/></div>
        <div className="full"><label htmlFor="conteudo">Texto do artigo</label><textarea id="conteudo" name="conteudo" rows={18} defaultValue={p.conteudo}/>
          <p className="mut" style={{fontSize:13}}>Formatação: linha em branco separa parágrafos. <code>## Título</code> e <code>### Subtítulo</code>. Listas com <code>- item</code> ou <code>1. item</code>. <code>**negrito**</code>, <code>*itálico*</code> e <code>[texto](https://link)</code>.</p></div>
        <div className="full"><label htmlFor="fontes">Fontes consultadas (uma por linha, opcional)</label><textarea id="fontes" name="fontes" rows={3} defaultValue={(p.fontes||[]).join('\n')}/></div>
        <div className="full"><label htmlFor="capaArq">Imagem de capa (opcional)</label>{p.capa&&<div><img src={p.capa} alt="Capa atual" style={{width:160,borderRadius:6}}/><label><input type="checkbox" name="removerCapa" style={{width:'auto'}}/> remover capa</label></div>}<FotoInput name="capaArq" multiple={false}/></div>
        <div className="full"><label><input type="checkbox" name="publicado" defaultChecked={!!p.publicado} style={{width:'auto'}}/> Publicado (aparece no site)</label></div>
      </div>
      <div className="row"><button className="btn" type="submit">Salvar</button></div>
    </form>
    {!novo&&<form action={excluirArtigo}><input type="hidden" name="slug" value={p.slug}/><button className="btn sec" type="submit">Excluir artigo</button></form>}</main>);
}
