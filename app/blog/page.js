import Link from 'next/link';
import {listarPosts} from '@/lib/db';
import {fdata} from '@/lib/md';
export const dynamic='force-dynamic';
export const metadata={title:'Blog',description:'Dicas e informações sobre compra, venda e aluguel de imóveis em Campo Grande - MS.'};
export default async function Blog(){
  const P=await listarPosts();
  return(<main className="in pad"><h1>Blog</h1><p className="mut">Dicas e informações sobre compra, venda e aluguel de imóveis.</p>
    <div className="list" style={{paddingTop:16}}>{P.map(p=>(<Link key={p.slug} className="card" href={`/blog/${p.slug}`}>
      {p.capa&&<img src={p.capa} alt=""/>}<div className="b"><h3>{p.titulo}</h3><div className="mut">{fdata(p.publicadoEm)}</div><p>{p.resumo}</p></div></Link>))}</div>
    {!P.length&&<p className="mut">Em breve, novos artigos.</p>}</main>);
}
