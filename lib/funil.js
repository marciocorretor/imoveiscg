export const ETAPAS=['novo','contato','visita','proposta','fechado'];
export const NOMES={novo:'Novo',contato:'Em contato',visita:'Visita agendada',proposta:'Proposta',fechado:'Fechado',perdido:'Perdido'};
export const ORIGENS={imovel:'Página do imóvel',vender:'Quero vender',contato:'Contato',manual:'Cadastro manual'};
export const fmt=d=>new Date(d).toLocaleString('pt-BR',{timeZone:'America/Campo_Grande',day:'2-digit',month:'2-digit',year:'2-digit',hour:'2-digit',minute:'2-digit'});
export const zapLead=t=>{const d=String(t||'').replace(/\D/g,'');return d?`https://wa.me/${d.startsWith('55')&&d.length>=12?d:'55'+d}`:''};
export const alcancou=(l,i)=>{let m=ETAPAS.indexOf(l.etapa);for(const h of l.historico||[])m=Math.max(m,ETAPAS.indexOf(h.etapa));return m>=i};
export const pct=(a,b)=>b?Math.round(a*100/b)+'%':'-';
