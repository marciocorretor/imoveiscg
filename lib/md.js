const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const inl=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
export function md(t){
  const out=[];let list=null;
  const fecha=()=>{if(list){out.push(`</${list}>`);list=null}};
  for(const raw of String(t||'').split('\n')){
    const l=raw.trim();
    if(!l){fecha();continue}
    let m;
    if((m=l.match(/^(#{2,3})\s+(.*)$/))){fecha();out.push(`<h${m[1].length}>${inl(m[2])}</h${m[1].length}>`)}
    else if((m=l.match(/^[-*]\s+(.*)$/))){if(list!=='ul'){fecha();out.push('<ul>');list='ul'}out.push(`<li>${inl(m[1])}</li>`)}
    else if((m=l.match(/^\d+\.\s+(.*)$/))){if(list!=='ol'){fecha();out.push('<ol>');list='ol'}out.push(`<li>${inl(m[1])}</li>`)}
    else{fecha();out.push(`<p>${inl(l)}</p>`)}
  }
  fecha();return out.join('\n');
}
export const fdata=d=>d?new Date(d).toLocaleDateString('pt-BR',{timeZone:'America/Campo_Grande',day:'2-digit',month:'long',year:'numeric'}):'';
