import Link from 'next/link';
import {listarPosts} from '@/lib/db';
import PainelNav from '@/components/PainelNav';
import {fdata} from '@/lib/md';
export const dynamic='force-dynamic';
export default async function PainelBlog(){
  const P=await listarPosts(true);
  return(<main className="in pad"><h1>Blog</h1><PainelNav ativo="blog"/>
    <div className="row"><Link className="btn" href="/painel/blog/novo">Novo artigo</Link><Link className="btn sec" href="/blog">Ver o blog</Link></div>
    <ul className="plist">{P.map(p=><li key={p.slug}><span><b>{p.titulo}</b> · <em className="mut">{p.publicado?'publicado em '+fdata(p.publicadoEm):'rascunho'}</em></span><Link className="btn sec" href={`/painel/blog/${p.slug}`}>Editar</Link></li>)}</ul>
    {!P.length&&<p className="mut">Nenhum artigo ainda. Toque em Novo artigo.</p>}</main>);
}
