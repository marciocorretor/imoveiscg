'use server';
import {put} from '@vercel/blob';
import {redirect} from 'next/navigation';
import {revalidatePath} from 'next/cache';
import {obterPost,salvarPost,excluirPost,listarPosts} from '@/lib/db';
import {slug} from '@/lib/util';
const fim=()=>{revalidatePath('/blog');revalidatePath('/');revalidatePath('/painel/blog');redirect('/painel/blog')};
export async function salvarArtigo(f){
  const s0=String(f.get('slugOrig')||''),ex=s0?await obterPost(s0):null;
  const titulo=String(f.get('titulo')||'').trim().slice(0,160);if(!titulo)redirect('/painel/blog');
  const p={...(ex||{})};
  p.titulo=titulo;p.resumo=String(f.get('resumo')||'').trim().slice(0,300);p.conteudo=String(f.get('conteudo')||'').slice(0,60000);
  p.fontes=String(f.get('fontes')||'').split('\n').map(x=>x.trim()).filter(Boolean).slice(0,20);
  p.publicado=f.get('publicado')==='on';
  const agora=new Date().toISOString();
  if(!ex){let s=slug(titulo)||'artigo';const L=(await listarPosts(true)).map(x=>x.slug);if(L.includes(s)||s==='novo')s+='-'+Date.now().toString(36);p.slug=s;p.criado=agora}
  const arq=f.get('capaArq');
  if(arq&&typeof arq==='object'&&arq.size>0){const b=await put(`blog/${p.slug}/capa.jpg`,arq,{access:'public',addRandomSuffix:true,contentType:'image/jpeg'});p.capa=b.url}
  if(f.get('removerCapa')==='on')p.capa='';
  p.atualizadoEm=agora;if(p.publicado&&!p.publicadoEm)p.publicadoEm=agora;
  await salvarPost(p);fim();
}
export async function excluirArtigo(f){await excluirPost(String(f.get('slug')));fim()}
