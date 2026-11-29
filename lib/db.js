import {neon} from '@neondatabase/serverless';
import {SEED} from './seed';
let ready;
async function db(){
  const s=neon(process.env.DATABASE_URL);
  if(!ready){ready=(async()=>{
    await s`CREATE TABLE IF NOT EXISTS imoveis(id text PRIMARY KEY, dados jsonb NOT NULL, criado timestamptz DEFAULT now())`;
    await s`CREATE TABLE IF NOT EXISTS leads(id text PRIMARY KEY, dados jsonb NOT NULL, criado timestamptz DEFAULT now())`;
    await s`CREATE TABLE IF NOT EXISTS eventos(id bigserial PRIMARY KEY, criado timestamptz DEFAULT now(), tipo text NOT NULL, caminho text, imovel text, ref text)`;
    await s`CREATE TABLE IF NOT EXISTS posts(slug text PRIMARY KEY, dados jsonb NOT NULL, criado timestamptz DEFAULT now())`;
    const r=await s`SELECT count(*)::int AS n FROM imoveis`;
    if(!r[0].n){for(const i of SEED){await s`INSERT INTO imoveis(id,dados) VALUES(${i.id},${JSON.stringify(i)}::jsonb)`}}
  })().catch(e=>{ready=null;throw e})}
  await ready;return s;
}
export async function listar(todos){const s=await db();const r=await s`SELECT dados FROM imoveis ORDER BY criado DESC`;return r.map(x=>x.dados).filter(i=>todos||i.ativo!==false)}
export async function obter(id){const s=await db();const r=await s`SELECT dados FROM imoveis WHERE id=${id}`;return r[0]?r[0].dados:null}
export async function salvar(i){const s=await db();await s`INSERT INTO imoveis(id,dados) VALUES(${i.id},${JSON.stringify(i)}::jsonb) ON CONFLICT (id) DO UPDATE SET dados=EXCLUDED.dados`}
export async function excluir(id){const s=await db();await s`DELETE FROM imoveis WHERE id=${id}`}
export async function criarLead(l){const s=await db();await s`INSERT INTO leads(id,dados) VALUES(${l.id},${JSON.stringify(l)}::jsonb)`}
export async function salvarLead(l){const s=await db();await s`UPDATE leads SET dados=${JSON.stringify(l)}::jsonb WHERE id=${l.id}`}
export async function obterLead(id){const s=await db();const r=await s`SELECT dados FROM leads WHERE id=${id}`;return r[0]?r[0].dados:null}
export async function listarLeads(){const s=await db();const r=await s`SELECT dados FROM leads ORDER BY criado DESC`;return r.map(x=>x.dados)}
export async function excluirLead(id){const s=await db();await s`DELETE FROM leads WHERE id=${id}`}
export async function registrarEvento(e){const s=await db();await s`INSERT INTO eventos(tipo,caminho,imovel,ref) VALUES(${e.tipo},${e.caminho},${e.imovel},${e.ref})`}
export async function estatisticas(dias){
  const s=await db();
  const [tipo,porImovel,refs,dia]=await Promise.all([
    s`SELECT tipo,count(*)::int AS n FROM eventos WHERE criado>now()-make_interval(days=>${dias}) GROUP BY tipo`,
    s`SELECT imovel,tipo,count(*)::int AS n FROM eventos WHERE imovel IS NOT NULL AND criado>now()-make_interval(days=>${dias}) GROUP BY imovel,tipo`,
    s`SELECT ref,count(*)::int AS n FROM eventos WHERE tipo='view' AND criado>now()-make_interval(days=>${dias}) GROUP BY ref ORDER BY n DESC LIMIT 8`,
    s`SELECT to_char(criado AT TIME ZONE 'America/Campo_Grande','DD/MM') AS d,count(*)::int AS n FROM eventos WHERE tipo='view' AND criado>now()-make_interval(days=>${dias}) GROUP BY 1 ORDER BY min(criado)`]);
  return {tipo,porImovel,refs,dia};
}
export async function listarPosts(todos){const s=await db();const r=await s`SELECT dados FROM posts ORDER BY criado DESC`;const L=r.map(x=>x.dados).filter(p=>todos||p.publicado);return L.sort((a,b)=>String(b.publicadoEm||b.criado).localeCompare(String(a.publicadoEm||a.criado)))}
export async function obterPost(slug){const s=await db();const r=await s`SELECT dados FROM posts WHERE slug=${slug}`;return r[0]?r[0].dados:null}
export async function salvarPost(p){const s=await db();await s`INSERT INTO posts(slug,dados) VALUES(${p.slug},${JSON.stringify(p)}::jsonb) ON CONFLICT (slug) DO UPDATE SET dados=EXCLUDED.dados`}
export async function excluirPost(slug){const s=await db();await s`DELETE FROM posts WHERE slug=${slug}`}
