'use client';
import {useState,useRef,useEffect} from 'react';
export default function Gallery({fotos,nome}){
  const [i,setI]=useState(0),[open,setOpen]=useState(false),t=useRef(null);
  const n=fotos.length,go=d=>setI(x=>(x+d+n)%n);
  useEffect(()=>{
    if(!open)return;
    const k=e=>{if(e.key==='Escape')setOpen(false);if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};
    window.addEventListener('keydown',k);return()=>window.removeEventListener('keydown',k);
  },[open]);
  if(!n)return null;
  const sw={onTouchStart:e=>{t.current=e.touches[0].clientX},onTouchEnd:e=>{if(t.current==null)return;const d=e.changedTouches[0].clientX-t.current;if(Math.abs(d)>40)go(d<0?1:-1);t.current=null}};
  const stop=f=>e=>{e.stopPropagation();f()};
  return(<div>
    <div className="gmain" {...sw}>
      <img src={fotos[i]} alt={`${nome}, foto ${i+1} de ${n}`} onClick={()=>setOpen(true)}/>
      {n>1&&<><button className="gnav l" type="button" onClick={()=>go(-1)} aria-label="Foto anterior">‹</button><button className="gnav r" type="button" onClick={()=>go(1)} aria-label="Próxima foto">›</button></>}
      <span className="gcount">{i+1}/{n}</span>
    </div>
    {n>1&&<div className="gthumbs">{fotos.map((u,k)=><button key={u} type="button" className={k===i?'on':''} onClick={()=>setI(k)} aria-label={`Ver foto ${k+1}`}><img src={u} alt=""/></button>)}</div>}
    {open&&<div className="lb" role="dialog" aria-modal="true" aria-label="Foto ampliada" onClick={()=>setOpen(false)} {...sw}>
      <img src={fotos[i]} alt={`${nome}, foto ${i+1}`} onClick={e=>e.stopPropagation()}/>
      <button className="lbx" type="button" onClick={stop(()=>setOpen(false))} aria-label="Fechar">×</button>
      {n>1&&<><button className="gnav l" type="button" onClick={stop(()=>go(-1))} aria-label="Foto anterior">‹</button><button className="gnav r" type="button" onClick={stop(()=>go(1))} aria-label="Próxima foto">›</button></>}
    </div>}
  </div>);
}
