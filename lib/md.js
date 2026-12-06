const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const inl=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\*(.+?)\*/g,'<em>$1</em>').replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
export function md(t){
  const out=[];let list=null;
  const fecha=()=>{if(list){out.push(`</${list}>`);list=null}};
  const BUL='▪■●◦▫‣▸';
  const linhas=String(t||'').split('\n').flatMap(x=>x.split(new RegExp('\\s+(?=['+BUL+']\\s)')));
  for(const raw of linhas){
    const l=raw.trim();
    if(!l){fecha();continue}
    let m;
    if((m=l.match(/^(#{1,3})\s+(.*)$/))){fecha();const n=Math.max(2,m[1].length);out.push(`<h${n}>${inl(m[2])}</h${n}>`)}
    else if((m=l.match(/^[-*•·▪■●◦▫‣▸]\s+(.*)$/))){if(list!=='ul'){fecha();out.push('<ul>');list='ul'}out.push(`<li>${inl(m[1])}</li>`)}
    else if((m=l.match(/^\d+\.\s+(.*)$/))){if(list!=='ol'){fecha();out.push('<ol>');list='ol'}out.push(`<li>${inl(m[1])}</li>`)}
    else{fecha();out.push(`<p>${inl(l)}</p>`)}
  }
  fecha();return out.join('\n');
}
export const fdata=d=>d?new Date(d).toLocaleDateString('pt-BR',{timeZone:'America/Campo_Grande',day:'2-digit',month:'long',year:'numeric'}):'';
