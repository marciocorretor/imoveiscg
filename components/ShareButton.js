'use client';
import {useState} from 'react';
export default function ShareButton({url,titulo}){
  const [open,setOpen]=useState(false),[ok,setOk]=useState(false);
  const e=encodeURIComponent;
  async function share(){
    if(navigator.share){try{await navigator.share({title:titulo,text:titulo,url});return}catch(x){if(x&&x.name==='AbortError')return}}
    setOpen(o=>!o);
  }
  async function copiar(){try{await navigator.clipboard.writeText(url);setOk(true);setTimeout(()=>setOk(false),2000)}catch(x){}}
  const L=[['WhatsApp',`https://wa.me/?text=${e(titulo+' '+url)}`],['Facebook',`https://www.facebook.com/sharer/sharer.php?u=${e(url)}`],['X',`https://twitter.com/intent/tweet?text=${e(titulo)}&url=${e(url)}`],['Telegram',`https://t.me/share/url?url=${e(url)}&text=${e(titulo)}`],['E-mail',`mailto:?subject=${e(titulo)}&body=${e(url)}`]];
  return(<div className="share">
    <button className="btn sec" data-ev="share" type="button" onClick={share} aria-expanded={open}>Compartilhar</button>
    {open&&<div className="smenu">
      {L.map(([n,h])=><a key={n} href={h} target="_blank" rel="noopener noreferrer">{n}</a>)}
      <button type="button" onClick={copiar}>{ok?'Link copiado!':'Copiar link'}</button>
      <p className="mut" style={{fontSize:13,margin:'6px 0 0'}}>Para o Instagram, copie o link e cole nos stories ou na bio.</p>
    </div>}
  </div>);
}
