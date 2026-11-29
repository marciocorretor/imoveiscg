'use client';
import {useState} from 'react';
export default function CopiarTexto({alvo}){
  const [ok,setOk]=useState(false);
  async function copiar(){const t=document.getElementById(alvo);if(!t)return;try{await navigator.clipboard.writeText(t.value)}catch(e){t.select();document.execCommand&&document.execCommand('copy')}setOk(true);setTimeout(()=>setOk(false),2000)}
  return <button className="btn sec" type="button" onClick={copiar}>{ok?'Copiado!':'Copiar legenda'}</button>;
}
