'use client';
import {usePathname} from 'next/navigation';
import {useEffect} from 'react';
function enviar(o){try{const b=JSON.stringify(o);if(navigator.sendBeacon)navigator.sendBeacon('/api/evento',new Blob([b],{type:'application/json'}));else fetch('/api/evento',{method:'POST',body:b,keepalive:true,headers:{'Content-Type':'application/json'}})}catch(e){}}
function origem(){try{const u=new URL(location.href).searchParams.get('utm_source');if(u)return u.slice(0,40);if(document.referrer){const h=new URL(document.referrer).hostname;if(h!==location.hostname)return h.slice(0,60)}}catch(e){}return 'direto'}
const imv=p=>{const m=p.match(/^\/imovel\/([^/]+)/);return m?m[1]:null};
export default function Track(){
  const p=usePathname();
  useEffect(()=>{if(p.startsWith('/painel'))return;enviar({tipo:'view',caminho:p,imovel:imv(p),ref:origem()})},[p]);
  useEffect(()=>{
    const c=e=>{const t=e.target.closest&&e.target.closest('[data-ev]');if(!t)return;enviar({tipo:t.dataset.ev,caminho:location.pathname,imovel:imv(location.pathname),ref:origem()})};
    document.addEventListener('click',c);return()=>document.removeEventListener('click',c);
  },[]);
  return null;
}
