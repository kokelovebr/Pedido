/* Sacola (carrinho) da Kokelove.
   Ligada só em teste: abra qualquer página com ?teste=1 (desliga com ?teste=0).
   Para ligar para todo mundo no lançamento: em assets/config.js, acrescente  carrinho: true
   No modo bazar (tablet compartilhado) a sacola fica sempre desligada. */
(function(){
 const SCRIPT=document.currentScript, BASE=new URL('..',SCRIPT.src).href;
 const UI=SCRIPT.dataset.ui!=='0';
 const qs=new URLSearchParams(location.search);
 const get=(st,k)=>{try{return st.getItem(k)}catch(e){return null}}, set=(st,k,v)=>{try{v==null?st.removeItem(k):st.setItem(k,v)}catch(e){}};
 if(qs.get('teste')==='1')set(localStorage,'kl_teste','1');
 if(qs.get('teste')==='0')set(localStorage,'kl_teste',null);
 const bazar=/\/bazar\//.test(location.pathname)||qs.get('bazar')==='1'||get(sessionStorage,'kl_bazar')==='1';
 const ativo=!bazar&&(!!(window.KL&&KL.carrinho)||get(localStorage,'kl_teste')==='1');
 const CH='kl_sacola';
 const ler=()=>{try{return JSON.parse(localStorage.getItem(CH)||'[]')}catch(e){return[]}};
 let contaFn=()=>{},avisoFn=()=>{};
 const gravar=l=>{set(localStorage,CH,JSON.stringify(l));contaFn()};
 const R=n=>'R$ '+Number(n).toFixed(2).replace('.',',');
 // Kit Guardião em teste: na sacola ele só aparece em /kids/ e no /pedido/. Para liberar no lançamento, troque por: const kitOk=true;
 const kitOk=/\/(kids|pedido)\//.test(location.pathname), vis=x=>x.tipo!=='kit'||kitOk;
 const chave=x=>x.tipo==='kit'?'kit':'p:'+x.nome;
 const S=window.Sacola={ativo,base:BASE,
  itens:ler,
  set(l){gravar(l.filter(x=>x.qtd>0))},
  limpar(){gravar([])},
  add(it){if(!ativo)return;const l=ler();const e=l.find(x=>chave(x)===chave(it));
   if(e){e.qtd+=it.qtd||1;if(it.tipo==='kit'){if(it.vale)e.vale=true}}else l.push(Object.assign({qtd:1},it));
   gravar(l);avisoFn(it.tipo==='kit'?'Kit na sacola':it.nome+' na sacola')},
  total(){return ler().filter(vis).reduce((n,x)=>n+x.qtd,0)},
  abrir(){abrir()}
 };
 if(!ativo||!UI)return;

 /* ---------- estilos ---------- */
 const css=`
 .sac-btn{position:relative;display:inline-grid;place-items:center;width:44px;height:44px;border-radius:50%;border:1.5px solid var(--l);background:#fff;color:var(--v);cursor:pointer;flex:none}
 .sac-btn:hover{border-color:var(--v)}
 .sac-btn svg{width:22px;height:22px}
 .sac-n{position:absolute;top:-5px;right:-5px;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:#C8DA4A;color:#2F3A1E;font:700 11.5px/20px Quicksand,sans-serif;text-align:center;box-shadow:0 0 0 2px var(--c)}
 .sac-n[hidden]{display:none}
 .sac-btn.pula{animation:sacpula .5s ease}
 @keyframes sacpula{30%{transform:scale(1.18)}60%{transform:scale(.94)}}
 @media (max-width:820px){body.tem-sacola .top .sac-btn{margin-left:auto}body.tem-sacola .top .w>.btn{margin-left:0}}
 .sac-fundo{position:fixed;inset:0;background:rgba(35,42,23,.38);z-index:90;opacity:0;pointer-events:none;transition:opacity .25s}
 .sac-fundo.on{opacity:1;pointer-events:auto}
 .sac-painel{position:fixed;top:0;right:0;bottom:0;width:min(420px,92vw);background:var(--c);z-index:91;display:flex;flex-direction:column;transform:translateX(102%);transition:transform .3s ease;box-shadow:-20px 0 50px -30px rgba(35,42,23,.6)}
 .sac-painel.on{transform:none}
 .sac-cab{display:flex;align-items:center;justify-content:space-between;padding:18px 20px 14px;border-bottom:1px solid var(--l)}
 .sac-cab h2{font-family:Caveat;font-weight:700;font-size:34px;line-height:1;color:var(--v)}
 .sac-x{width:40px;height:40px;border-radius:50%;border:0;background:#fff;color:var(--v);font-size:22px;cursor:pointer;line-height:1}
 .sac-lista{flex:1;overflow:auto;padding:14px 16px;display:grid;gap:12px;align-content:start}
 .sac-it{background:#fff;border-radius:16px;padding:12px;display:grid;grid-template-columns:64px 1fr;gap:12px;box-shadow:0 1px 0 var(--l)}
 .sac-it img{width:64px;height:64px;border-radius:12px;object-fit:cover;background:var(--l)}
 .sac-it h3{font-family:Caveat;font-weight:700;font-size:24px;line-height:1;color:var(--v)}
 .sac-it .pr{font-size:13px;color:var(--s);margin-top:3px}
 .sac-lin{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:8px}
 .sac-q{display:flex;align-items:center;border:1.5px solid var(--l);border-radius:999px}
 .sac-q button{width:32px;height:32px;border:0;background:none;font-size:18px;color:var(--v);cursor:pointer;font-family:inherit}
 .sac-q span{min-width:20px;text-align:center;font-weight:700;font-size:14px}
 .sac-rm{border:0;background:none;font:600 12.5px Quicksand,sans-serif;color:var(--s);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
 .sac-op{grid-column:1/-1;display:grid;gap:8px;border-top:1px solid var(--l);padding-top:10px;margin-top:2px}
 .sac-op label{font-size:12.5px;font-weight:600;color:var(--t)}
 .sac-op select{width:100%;font:inherit;font-size:14px;padding:9px 12px;border:1.5px solid var(--l);border-radius:10px;background:#FFFDF8;margin-top:4px}
 .sac-op .ck{display:flex;gap:8px;align-items:flex-start;font-weight:500;line-height:1.35;cursor:pointer}
 .sac-op .ck input{width:18px;height:18px;accent-color:var(--v);flex:none;margin-top:1px}
 .com-sacola .prod .pr span{white-space:nowrap}.com-sacola .prod .pr span s{display:block;margin:0 0 2px}
 .sac-vazia{text-align:center;padding:40px 10px;color:var(--s);font-size:15px;line-height:1.6}
 .sac-vazia b{display:block;font-family:Caveat;font-size:32px;color:var(--v);margin-bottom:6px}
 .sac-vazia .btn{margin-top:16px}
 .sac-pe{border-top:1px solid var(--l);padding:16px 20px 20px;background:#fff}
 .sac-sub{display:flex;justify-content:space-between;align-items:baseline;font-size:14px;color:var(--s)}
 .sac-sub strong{font-size:20px;color:var(--v)}
 .sac-pe small{display:block;font-size:12.5px;color:var(--s);margin-top:6px;line-height:1.45}
 .sac-pe .btn{width:100%;margin-top:14px;font-size:16px;padding:15px}
 .sac-mais{display:block;width:100%;margin-top:8px;border:0;background:none;font:600 14px Quicksand,sans-serif;color:var(--v);padding:8px;cursor:pointer}
 .sac-aviso{position:fixed;left:50%;bottom:24px;transform:translate(-50%,20px);z-index:95;background:var(--v2);color:var(--c);border-radius:999px;padding:12px 14px 12px 20px;display:flex;align-items:center;gap:14px;font:600 14px Quicksand,sans-serif;box-shadow:0 14px 30px -14px rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:all .25s;max-width:calc(100vw - 32px)}
 @media (max-width:700px){.sac-aviso{bottom:86px}}
 .sac-aviso.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}
 .sac-aviso button{border:0;border-radius:999px;background:var(--c);color:var(--v2);font:700 13px Quicksand,sans-serif;padding:8px 14px;cursor:pointer;white-space:nowrap}
 .sac-aviso span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 `;
 const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

 /* ---------- botão no topo ---------- */
 const ic='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/></svg>';
 const bt=document.createElement('button');bt.type='button';bt.className='sac-btn';bt.setAttribute('aria-label','Abrir sacola');bt.innerHTML=ic+'<span class="sac-n" hidden>0</span>';
 const topo=document.querySelector('.top .w');
 if(topo){const b=topo.querySelector(':scope > .btn');b?topo.insertBefore(bt,b):topo.appendChild(bt);document.body.classList.add('tem-sacola')}
 bt.onclick=()=>abrir();

 /* ---------- painel ---------- */
 const fundo=document.createElement('div');fundo.className='sac-fundo';
 const pn=document.createElement('aside');pn.className='sac-painel';pn.setAttribute('aria-label','Sua sacola');pn.setAttribute('aria-hidden','true');
 pn.innerHTML='<div class="sac-cab"><h2>Sua sacola</h2><button class="sac-x" type="button" aria-label="Fechar">×</button></div><div class="sac-lista"></div><div class="sac-pe"><div class="sac-sub"><span>Subtotal</span><strong></strong></div><small>Frete à parte: confirmamos o valor pelo WhatsApp depois do pedido.</small><a class="btn" href="'+BASE+'pedido/?sacola=1">Fechar pedido</a><button class="sac-mais" type="button">Continuar escolhendo</button></div>';
 document.body.append(fundo,pn);
 const fechar=()=>{pn.classList.remove('on');fundo.classList.remove('on');pn.setAttribute('aria-hidden','true')};
 function abrir(){if(typeof av!=='undefined')av.classList.remove('on');desenha();pn.classList.add('on');fundo.classList.add('on');pn.setAttribute('aria-hidden','false');pn.querySelector('.sac-x').focus()}
 fundo.onclick=fechar;pn.querySelector('.sac-x').onclick=fechar;pn.querySelector('.sac-mais').onclick=fechar;
 addEventListener('keydown',e=>{if(e.key==='Escape')fechar()});

 function foto(x){if(x.tipo==='kit')return BASE+'assets/'+((window.KL_KIT&&KL_KIT.foto)||'kids/kit.jpg');
  const p=(window.KL_PRODUTOS||[]).find(y=>y.nome===x.nome);return p?BASE+'assets/fotos/'+p.foto:''}
 function desenha(){
  const l=ler(), L=pn.querySelector('.sac-lista'), pe=pn.querySelector('.sac-pe');L.innerHTML='';
  if(!l.filter(vis).length){L.innerHTML='<div class="sac-vazia"><b>Sua sacola está vazia</b>Escolha a sua kokedama.<br><a class="btn" href="'+BASE+'#kokedamas">Ver kokedamas</a></div>';pe.hidden=true;return}
  pe.hidden=false;let t=0,sem=false;
  l.forEach((x,i)=>{if(!vis(x))return;const d=document.createElement('div');d.className='sac-it';
   const nome=x.tipo==='kit'?((window.KL_KIT&&KL_KIT.nome)||'Kit Kokelove Guardião'):x.nome;
   const pu=x.tipo==='kit'?(window.KL_KIT&&KL_KIT.preco):x.preco;
   if(pu)t+=pu*x.qtd;else sem=true;
   d.innerHTML='<img alt=""><div><h3></h3><div class="pr"></div><div class="sac-lin"><div class="sac-q"><button type="button" aria-label="Menos">−</button><span></span><button type="button" aria-label="Mais">+</button></div><button class="sac-rm" type="button">Remover</button></div></div>';
   d.querySelector('img').src=foto(x);d.querySelector('h3').textContent=nome;
   d.querySelector('.pr').textContent=pu?R(pu)+(x.qtd>1?' cada':''):'Valor a confirmar';
   d.querySelector('.sac-q span').textContent=x.qtd;
   const [m,,p]=d.querySelectorAll('.sac-q > *');
   m.onclick=()=>{l[i].qtd=Math.max(0,l[i].qtd-1);S.set(l);desenha()};p.onclick=()=>{l[i].qtd++;S.set(l);desenha()};
   d.querySelector('.sac-rm').onclick=()=>{l[i].qtd=0;S.set(l);desenha()};
   if(x.tipo==='kit'&&window.KL_KIT){const o=document.createElement('div');o.className='sac-op';
    o.innerHTML='<label>Planta da Mini Kokedama<select></select></label>'+(KL_KIT.vale?'<label class="ck"><input type="checkbox"><span>É vale-presente de Natal (o kit chega em janeiro)</span></label>':'');
    const s=o.querySelector('select');KL_KIT.plantas.forEach(n=>{const op=document.createElement('option');op.textContent=n;s.appendChild(op)});
    if(x.planta)s.value=x.planta;s.onchange=()=>{l[i].planta=s.value;S.set(l)};
    const c=o.querySelector('input');if(c){c.checked=!!x.vale;c.onchange=()=>{l[i].vale=c.checked;S.set(l)}}
    d.appendChild(o)}
   L.appendChild(d)});
  pn.querySelector('.sac-sub strong').textContent=t?R(t)+(sem?' + kit':''):(sem?'A confirmar':R(0));
 }

 /* ---------- contador e aviso ---------- */
 function conta(){const n=S.total(),b=bt.querySelector('.sac-n');b.textContent=n;b.hidden=!n;
  bt.setAttribute('aria-label',n?'Abrir sacola, '+n+(n>1?' itens':' item'):'Abrir sacola');
  const hb=topo&&topo.querySelector(':scope > .btn');if(hb){if(!hb.dataset.txt)hb.dataset.txt=hb.textContent;
   if(n){hb.textContent='Fechar pedido';hb.href=BASE+'pedido/?sacola=1'}else{hb.textContent=hb.dataset.txt;hb.href=hb.dataset.href||hb.getAttribute('href')}}}
 if(topo){const hb=topo.querySelector(':scope > .btn');if(hb)hb.dataset.href=hb.getAttribute('href')}
 const av=document.createElement('div');av.className='sac-aviso';av.setAttribute('role','status');av.innerHTML='<span></span><button type="button">Ver sacola</button>';document.body.appendChild(av);
 av.querySelector('button').onclick=()=>{av.classList.remove('on');abrir()};
 let tA;function aviso(t){av.querySelector('span').textContent='✓ '+t;av.classList.add('on');bt.classList.remove('pula');void bt.offsetWidth;bt.classList.add('pula');clearTimeout(tA);tA=setTimeout(()=>av.classList.remove('on'),3200)}
 contaFn=conta;avisoFn=aviso;
 addEventListener('storage',e=>{if(e.key===CH)conta()});
 /* botões com data-sacola-kit / data-sacola-produto="Nome" */
 document.addEventListener('click',e=>{const a=e.target.closest('[data-sacola-kit],[data-sacola-produto]');if(!a)return;e.preventDefault();
  if(a.hasAttribute('data-sacola-kit')){const K=window.KL_KIT||{};S.add({tipo:'kit',planta:(K.plantas||[])[0]||'',vale:a.dataset.sacolaKit==='vale'})}
  else{const nm=a.dataset.sacolaProduto,p=(window.KL_PRODUTOS||[]).find(y=>y.nome===nm);S.add({tipo:'p',nome:nm,preco:p?p.atual:null})}});
 conta();
})();
