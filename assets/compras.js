/* Peças usadas em Minhas compras (/conta/) e na sugestão "Comprar novamente?" (/pedido/). */
window.KLCompras=(function(){
 const P=window.KL_PRODUTOS||[], FOTOS='../assets/fotos/';
 const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
 const folhinha='<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19c0-9 5-14 15-14 0 10-5 15-13 14M5 21c1-5 4-8 9-11"/></svg>';
 const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
 const dia=t=>{const m=String(t||'').match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);return m?+m[1]+' de '+MES[m[2]-1]+(+m[3]===new Date().getFullYear()?'':' de '+m[3]):''};
 const prod=n=>P.find(p=>p.nome.toLowerCase()===n.toLowerCase());
 const sing=t=>t.toLowerCase().replace(/ns$/,'m').replace(/s$/,'');
 // "1× Orquídea\nSob consulta: 1× Jiboia Limão (R$ 79,90)" + "Orquídea: 1 branca" -> itens separados por cor
 function itens(o){
  const l=[];String(o.itens||'').split(/\n| · /).forEach(t=>{t=t.replace(/^\s*Sob consulta:\s*/i,'').trim();if(!t)return;
   const m=t.match(/^(\d+)\s*[×x]\s*(.+)$/i),qtd=m?+m[1]:1,nome=(m?m[2]:t).replace(/\s*\((?:R\$|valor|Mini Kokedama).*$/i,'').trim(),p=prod(nome);
   if(!p||!p.cores){l.push({qtd,nome:p?p.nome:nome,p});return}
   let falta=qtd;const c=(o.cores||{})[p.nome]||'';
   c.split(',').forEach(x=>{const y=x.trim().match(/^(\d+)\s+(.+)$/);if(!y)return;const k=p.cores.find(z=>sing(z.nome)===sing(y[2]));if(!k||!falta)return;const n=Math.min(+y[1],falta);falta-=n;l.push({qtd:n,nome:p.nome,p,cor:k.nome})});
   if(falta>0)l.push({qtd:falta,nome:p.nome,p,cor:null})});
  return l}
 function foto(x){if(!x.p){const i=el('i');i.innerHTML=folhinha;return i}
  const g=el('img');g.alt='';g.loading='lazy';const c=x.cor&&x.p.cores.find(k=>k.nome===x.cor);g.src=FOTOS+(c?c.foto:x.p.foto);return g}
 const EXEMPLO=[
  {os:'nº 0004',data:'22/12/2026',itens:'1× Orquídea\n2× Kalanchoe',cores:{'Orquídea':'1 branca','Kalanchoe':'1 amarela, 1 rosa'},total:249.7,pagamento:'Pago',status:'Novo',end:'Rua das Flores, 100, apto 201',bairro:'Icaraí',cidade:'Niterói'},
  {os:'nº 0003',data:'16/12/2026',itens:'1× Espadinha',cores:{},total:59.9,pagamento:'Pago',status:'Entregue',end:'Rua do Sol, 45',bairro:'Tijuca',cidade:'Rio de Janeiro'},
  {os:'nº 0002',data:'10/12/2026',itens:'1× Antúrio\nSob consulta: 1× Jiboia Limão (R$ 79,90)',cores:{},total:159.8,pagamento:'Pago',status:'Entregue',end:'Rua das Flores, 100, apto 201',bairro:'Icaraí',cidade:'Niterói'},
  {os:'nº 0001',data:'30/11/2026',itens:'1× Orquídea',cores:{},total:129.9,pagamento:'Pago',status:'Entregue',end:'Rua das Flores, 100, apto 201',bairro:'Icaraí',cidade:'Niterói'}];
 const cancelado=o=>/cancel/i.test(o.status+o.pagamento);
 const ler=k=>{try{return localStorage.getItem(k)}catch(e){return null}}, por=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
 return{el,dia,itens,foto,EXEMPLO,
  chave:()=>ler('kl_sessao'),
  entrou(t){por('kl_ultima',null);por('kl_sessao',t||null)},
  sair(){por('kl_sessao',null);por('kl_ultima',null)},
  // a última compra fica guardada no aparelho para a sugestão abrir na hora
  guarda(l){const u=(l||[]).find(o=>!cancelado(o));por('kl_ultima',u?JSON.stringify(u):null);return u||null},
  ultima(){try{return JSON.parse(ler('kl_ultima')||'null')}catch(e){return null}}};
})();
