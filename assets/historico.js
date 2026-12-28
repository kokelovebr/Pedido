/* Meus pedidos + Comprar novamente (página /conta/).
   Os pedidos vêm da planilha pela ação "meusPedidos" (arquivo Historico.gs no Apps Script) e só
   aparecem para quem confirmou o e-mail com o código, que devolve a chave guardada em kl_sessao.
   Quem já estava logado antes do lançamento não tem chave: com  historico: true  no config.js,
   aparece para essa pessoa o convite para confirmar o e-mail.
   Prévia com pedidos de exemplo: /conta/?previa=1 */
(function(){
 const $=i=>document.getElementById(i), P=window.KL_PRODUTOS||[], FOTOS='../assets/fotos/';
 const previa=new URLSearchParams(location.search).get('previa')==='1';
 const R=n=>'R$ '+Number(n).toFixed(2).replace('.',',');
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
 function situacao(o){if(/cancel/i.test(o.status+o.pagamento))return['Cancelado','canc'];if(/entreg/i.test(o.status))return['Entregue',''];
  return /^pago/i.test(o.pagamento)?['Em preparação','']:['Aguardando pagamento','pend']}
 // Pedidos antigos têm bairro e cidade dentro do endereço
 function lugar(o){let {end='',bairro='',cidade=''}=o;if(!bairro){const p=end.split(',').map(x=>x.trim());if(p.length>3&&/^(Niter[óo]i|Rio de Janeiro|São Gonçalo|Maricá)$/i.test(p[p.length-1])){cidade=p.pop();bairro=p.pop();end=p.join(', ')}}
  return !end||/retirada|a combinar/i.test(end)?null:{end,bairro,cidade}}
 const txt=l=>[l.end,l.bairro,l.cidade].filter(Boolean).join(', ');

 let cli=null, todos=[];
 function desenha(tudo){
  const b=$('pedidos');b.textContent='';
  if(previa)b.append(el('div','previa','Prévia com pedidos de exemplo. Nada aqui é enviado.'));
  if(!todos.length){const v=el('div','cx');v.append(el('p','','Quando você fizer seu primeiro pedido, ele aparece aqui para comprar de novo em poucos toques.'));b.append(v);return}
  (tudo?todos:todos.slice(0,3)).forEach(o=>{
   const c=el('article','pd'),t=el('div','pd-t'),e=el('div'),s=situacao(o);
   e.append(el('b','',dia(o.data)),'Pedido '+o.os);t.append(e,el('span','st '+s[1],s[0]));c.append(t);
   const l=el('div','its');o.l=itens(o);o.l.forEach(x=>{const r=el('div','it'),d=el('div','',x.qtd+'× '+x.nome);if(x.cor)d.append(el('small','',x.cor));r.append(foto(x),d);l.append(r)});c.append(l);
   if(o.total){const r=el('div','pd-r');r.append('Total',el('b','',R(o.total)));c.append(r)}
   const k=el('button','btn g','Comprar novamente');k.type='button';k.onclick=()=>abre(o,k);c.append(k);
   const a=el('a','lk aj','Ajuda com este pedido');a.target='_blank';a.rel='noopener';a.href='https://wa.me/'+KL.zap+'?text='+encodeURIComponent('Oi, Kokelove! 🌿 Preciso de ajuda com o pedido '+o.os+'.');c.append(a);
   b.append(c)});
  if(!tudo&&todos.length>3){const m=el('button','btn claro g','Ver todos os '+todos.length+' pedidos');m.type='button';m.onclick=()=>desenha(true);b.append(m)}
 }

 /* ---------- folha "Comprar novamente" ---------- */
 let sel=[],volta=null,lug=null;
 function soma(){let t=0,n=0,sem=false;sel.forEach(x=>{n+=x.qtd;if(x.p)t+=x.qtd*x.p.atual;else if(x.qtd)sem=true});
  $('flQ').textContent=n?n+(n>1?' itens':' item'):'Nenhum item';$('flV').textContent=t?R(t)+(sem?' + a confirmar':''):sem?'A confirmar':R(0);$('flOk').disabled=!n;$('flErro').hidden=true}
 function linha(x){
  const c=el('div','op-it'),l=el('div','op-l'),d=el('div'),q=el('div','qt'),a=el('button','','−'),n=el('span','',x.qtd),m=el('button','','+');let f=foto(x);
  d.append(el('h3','',x.nome),el('small','',x.p?R(x.p.atual):'Valor a confirmar'));
  a.type=m.type='button';a.setAttribute('aria-label','Menos '+x.nome);m.setAttribute('aria-label','Mais '+x.nome);n.setAttribute('aria-live','polite');
  const mud=v=>{x.qtd=Math.max(0,x.qtd+v);n.textContent=x.qtd;c.classList.toggle('zero',!x.qtd);soma()};a.onclick=()=>mud(-1);m.onclick=()=>mud(1);
  q.append(a,n,m);l.append(f,d,q);c.append(l);x.c=c;
  if(x.p&&x.p.cores){const w=el('div','crs'),g=el('div');g.setAttribute('role','radiogroup');g.setAttribute('aria-label','Cor da '+x.nome);w.append(el('span','',x.cor?'Cor':'Escolha a cor'),g);
   x.p.cores.forEach(k=>{const b=el('button','chip'),i=el('i');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-checked',k.nome===x.cor);i.style.background=k.hex;b.append(i,k.nome);
    b.onclick=()=>{x.cor=k.nome;c.classList.remove('falta');g.querySelectorAll('.chip').forEach(y=>y.setAttribute('aria-checked',y===b));const nf=foto(x);f.replaceWith(nf);f=nf;soma()};g.append(b)});
   c.append(w)}
  return c}
 function abre(o,bt){
  volta=bt;sel=o.l.map(x=>Object.assign({},x));$('flI').replaceChildren(...sel.map(linha));
  const cad=cli.end&&cli.bairro?{end:cli.end,bairro:cli.bairro,cidade:cli.cidade}:null,cadOk=cad&&lugar(cad),ant=lugar(o),ops=[];
  const igual=ant&&cadOk&&txt(ant).toLowerCase()===txt(cadOk).toLowerCase();
  if(ant&&!igual)ops.push([ant,'No mesmo lugar deste pedido',txt(ant)]);
  if(cadOk)ops.push(['cad','No meu endereço',txt(cadOk)]);
  ops.push([{},'Em outro endereço','Você preenche na próxima tela']);
  lug=ops[0][0];
  $('flE').replaceChildren(...ops.map(([v,t,p],i)=>{const l=el('label','on-op'),r=el('input'),d=el('span','',t);r.type='radio';r.name='flonde';r.checked=!i;r.onchange=()=>{lug=v};d.append(el('small','',p));l.append(r,d);return l}));
  soma();$('fundo').classList.add('on');$('folha').classList.add('on');document.body.style.overflow='hidden';$('folha').querySelector('.fl-b').scrollTop=0;$('flT').focus({preventScroll:true})}
 function fecha(){$('fundo').classList.remove('on');$('folha').classList.remove('on');document.body.style.overflow='';volta&&volta.focus({preventScroll:true})}
 $('flX').onclick=$('fundo').onclick=fecha;
 addEventListener('keydown',e=>{if(!$('folha').classList.contains('on'))return;if(e.key==='Escape')fecha();
  if(e.key==='Tab'){const f=[...$('folha').querySelectorAll('button:not([disabled]),input')].filter(x=>x.offsetParent),a=document.activeElement;if(e.shiftKey&&(a===f[0]||a===$('flT'))){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}}});
 $('flOk').onclick=()=>{
  const s=sel.filter(x=>x.qtd),f=s.find(x=>x.p&&x.p.cores&&!x.cor);
  if(f){f.c.classList.add('falta');f.c.scrollIntoView({block:'center'});$('flErro').textContent='Escolha a cor da '+f.nome+'.';$('flErro').hidden=false;return}
  try{sessionStorage.setItem('kl_repetir',JSON.stringify({itens:s.map(x=>({nome:x.nome,qtd:x.qtd,cor:x.cor||null})),onde:lug,previa}))}catch(e){}
  location.href='../pedido/?repetir=1'};
 addEventListener('pageshow',e=>{if(e.persisted)fecha()});

 /* ---------- buscar ---------- */
 const chave=()=>{try{return localStorage.getItem('kl_sessao')}catch(e){return null}};
 function confirma(){const v=el('div','cx'),k=el('button','btn g','Receber código');v.append(el('p','','Para ver seus pedidos e comprar de novo, confirme seu e-mail com um código. É só desta vez.'),k,Object.assign(el('div','erro'),{hidden:true}));k.type='button';
  k.onclick=()=>{k.disabled=true;k.textContent='Enviando…';email=cli.email;pedir('pEmail').then(()=>{k.disabled=false;k.textContent='Receber código'})};$('pedidos').replaceChildren(v)}
 function falhou(){const v=el('div','cx'),k=el('button','btn claro g','Tentar de novo');k.type='button';k.onclick=busca;v.append(el('p','','Não conseguimos carregar seus pedidos agora.'),k);$('pedidos').replaceChildren(v)}
 function busca(){$('pedidos').replaceChildren(el('div','carrega','Carregando seus pedidos…'));
  const dono=cli;
  post({acao:'meusPedidos',token:chave()}).then(r=>{if(cli!==dono)return;if(r&&r.ok&&r.pedidos){todos=r.pedidos;desenha()}else if(r&&r.erro==='sessao'){try{localStorage.removeItem('kl_sessao')}catch(e){}confirma()}else falhou()}).catch(()=>{if(cli===dono)falhou()})}
 window.Historico={previa,
  cliente:{nome:'Marcelo',zap:'21900000000',email:'exemplo@kokelove.com',end:'Rua das Flores, 100, apto 201',bairro:'Icaraí',cidade:'Niterói'},
  abrir(c){cli=c;todos=[];const on=previa||!!chave()||!!KL.historico;$('meus').hidden=!on;if(!on)return;
   $('sub').textContent='Peça de novo o que você já comprou ou escolha uma kokedama diferente.';
   if(previa){todos=EXEMPLO;desenha()}else if(chave())busca();else confirma()}};
 const EXEMPLO=[
  {os:'nº 0004',data:'22/12/2026',itens:'1× Orquídea\n2× Kalanchoe',cores:{'Orquídea':'1 branca','Kalanchoe':'1 amarela, 1 rosa'},total:249.7,pagamento:'Pago',status:'Novo',end:'Rua das Flores, 100, apto 201',bairro:'Icaraí',cidade:'Niterói'},
  {os:'nº 0003',data:'16/12/2026',itens:'1× Espadinha',cores:{},total:59.9,pagamento:'Pago',status:'Entregue',end:'Rua do Sol, 45',bairro:'Tijuca',cidade:'Rio de Janeiro'},
  {os:'nº 0002',data:'10/12/2026',itens:'1× Antúrio\nSob consulta: 1× Jiboia Limão (R$ 79,90)',cores:{},total:159.8,pagamento:'Pago',status:'Entregue',end:'Rua das Flores, 100, apto 201',bairro:'Icaraí',cidade:'Niterói'},
  {os:'nº 0001',data:'30/11/2026',itens:'1× Orquídea',cores:{},total:129.9,pagamento:'Pago',status:'Entregue',end:'Rua das Flores, 100, apto 201',bairro:'Icaraí',cidade:'Niterói'}];
})();
