#!/usr/bin/env python3
# Gera /cuidados/ e /cuidados/<planta>/ a partir de _plantas.py
import os,sys,json
from html import escape as e
from urllib.parse import quote
D=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,D); sys.dont_write_bytecode=True
from _plantas import PLANTAS
V='1'
SITE='https://kokelovebrasil.com.br'
CORES={'kalanchoe':[('Rosa','#E8468A','kalanchoe.jpg?v=6'),('Amarela','#F3BE12','kalanchoe-amarela.jpg?v=2'),('Branca','#F7F4EC','kalanchoe-branca.jpg?v=2'),('Vermelha','#CA1E1E','kalanchoe-vermelha.jpg?v=2')],
'orquidea':[('Rosa','#C2399B','orquidea.jpg?v=5'),('Branca','#F7F4EC','orquidea-branca.jpg?v=1'),('Amarela','#E9C43F','orquidea-amarela.jpg?v=1'),('Arlequim','radial-gradient(circle at 30% 32%,#A3247A 0 2px,transparent 2.6px),radial-gradient(circle at 66% 40%,#A3247A 0 2.2px,transparent 2.8px),radial-gradient(circle at 45% 72%,#A3247A 0 2px,transparent 2.6px),#F7F4EC','orquidea-arlequim.jpg?v=1')]}
GOTA='<path d="M12 2.5c-3.2 4.2-6 7.7-6 11.2a6 6 0 0 0 12 0c0-3.5-2.8-7-6-11.2z"/>'
SOL='<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>'
FOLHA='<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/>'
FLOR='<path d="M12 20c-3-2-4.500-5-4.500-8S9.500 6 12 4c2.500 2 4.500 5 4.500 8s-1.500 6-4.500 8zM12 20c-4 0-8-2-9-8 3 0 5 1 6.500 3M12 20c4 0 8-2 9-8-3 0-5 1-6.500 3"/>'
PATA='<ellipse cx="6" cy="11" rx="2" ry="2.700"/><ellipse cx="10" cy="6.500" rx="2" ry="2.900"/><ellipse cx="14.500" cy="6.500" rx="2" ry="2.900"/><ellipse cx="18.500" cy="11" rx="2" ry="2.700"/><path d="M12.250 11.500c-2.800 0-5.250 3-5.250 5.500 0 2 1.500 2.800 3 2.500 1.500-.3 3-.3 4.500 0s3-.5 3-2.500c0-2.500-2.450-5.500-5.250-5.500z"/>'
def ic(p,c='',on=True): return f'<svg class="i {c}{"" if on else " off"}" viewBox="0 0 24 24" aria-hidden="true">{p}</svg>'
def tres(p,n,c): return ''.join(ic(p,c,i<n) for i in range(3))
AG={1:'Pouca água',2:'Moderada',3:'Mais água'};LZ={1:'Sol suave',2:'Boa claridade',3:'Sol direto'};FC={3:'Muito fácil',2:'Intermediário',1:'Mais atenção'};PT={0:'Segura',1:'Tóxica leve',2:'Mais tóxica'}
def selos(p):
    it=[('Água',tres(GOTA,p['agua'],'gota'),AG[p['agua']]),('Luz',tres(SOL,p['luz'],'sol'),LZ[p['luz']]),('Flor',ic(FLOR,'flor') if p['flor'] else '<span class="nada"></span>','Floresce' if p['flor'] else 'Sem flor'),('Cuidado',tres(FOLHA,p['facil'],'folha'),FC[p['facil']]),('Pets',ic(PATA,'pata p%d'%p['pets']),PT[p['pets']])]
    return '<dl class="selos">'+''.join(f'<div><dt>{a}</dt><dd><span class="ics">{b}</span>{c}</dd></div>' for a,b,c in it)+'</dl>'
WA='<svg class="wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.2-.4.2-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.200 5.200 5.200 0 0 0 1.100 2.800 11.900 11.900 0 0 0 4.600 4c1.700.7 2.400.8 3.200.7a2.800 2.800 0 0 0 1.800-1.300 2.300 2.300 0 0 0 .2-1.300c-.1-.1-.3-.2-.5-.3z"/></svg>'
def pagina(tit,desc,url,img,raiz,corpo,js=''):
    return f'''<!DOCTYPE html><html lang="pt-BR"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<!-- Página gerada por cuidados/_gerar.py a partir de cuidados/_plantas.py. Não edite aqui. -->
<title>{e(tit)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{SITE}{url}">
<meta property="og:title" content="{e(tit)}"><meta property="og:description" content="{e(desc)}"><meta property="og:image" content="{SITE}/assets/{img}"><meta property="og:url" content="{SITE}{url}">
<link rel="icon" href="{raiz}assets/favicon.png"><link rel="apple-touch-icon" href="{raiz}assets/icone.png">
<link rel="stylesheet" href="{raiz}assets/base.css?v=9"><link rel="stylesheet" href="{raiz}assets/cuidados.css?v={V}">
<script src="/assets/track.js?v=1" defer></script>
</head><body>
<header class="top"><div class="w"><a href="{raiz}" aria-label="Kokelove, início"><img src="{raiz}assets/logo.png" alt="kokelove" width="126" height="30"></a><nav><a href="{raiz}cuidados/">Cuidados</a><a class="btn" href="{raiz}pedido/">Fazer pedido</a></nav></div></header>
<main>
{corpo}
</main>
<footer><div class="w"><img src="{raiz}assets/logo.png" alt="kokelove" width="126" height="30"><div class="sig">Your piece of Love &amp; Nature.</div><p><a href="{raiz}siga/">@kokelovebrasil</a> · <a href="{raiz}">kokelovebrasil.com.br</a></p></div></footer>
{js}</body></html>
'''
def cartao(p,raiz):
    return f'<a class="pl" href="{raiz}cuidados/{p["slug"]}/"><img src="{raiz}assets/fotos/{p["foto"]}" width="1200" height="682" loading="lazy" alt="Kokedama de {e(p["nome"])}"><span class="b"><b>{e(p["nome"])}</b><small>{e(p["palavra"])}</small></span></a>'
def minusc(n): return n[0].lower()+n[1:]
def zap(t): return 'https://wa.me/5521974373020?text='+quote(t)
for k,p in enumerate(PLANTAS):
    r='../../'; f,m,b=p['banho']; cs=CORES.get(p['slug'])
    cores=''
    if cs: cores='<div class="cores" role="group" aria-label="Ver outras cores">'+''.join(f'<button type="button" class="{"on" if i==0 else ""}" aria-pressed="{"true" if i==0 else "false"}" data-f="{c[2]}" data-c="{c[0]}"><i style="background:{c[1]}"></i>{c[0]}</button>' for i,c in enumerate(cs))+'</div>'
    outras=[PLANTAS[(k+i)%len(PLANTAS)] for i in (1,2,3,4)]
    url=f'/cuidados/{p["slug"]}/'
    enviar=f'https://wa.me/?text='+quote(f'Oi! Vou viajar. Você cuida da minha kokedama de {minusc(p["nome"])}? 🌿 O passo a passo está aqui: {SITE}{url}')
    corpo=f'''<div class="w"><a class="volta" href="../"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>Todas as plantas</a></div>
<section class="perfil"><div class="w">
  <div class="retrato"><div class="fig"><img id="foto" src="{r}assets/fotos/{p["foto"]}" width="1200" height="682" alt="Kokedama de {e(p["nome"])}"></div>{cores}</div>
  <div class="quem"><span class="palavra">{e(p["palavra"])}</span><h1>{e(p["nome"])}</h1><p class="sci"><i>{e(p["sci"])}</i>, {e(p["apelido"])}</p><p class="frase">{e(p["frase"])}</p><p class="txt">{e(p["quem"])}</p></div>
</div></section>
<div class="w">{selos(p)}</div>
<section class="w porque"><h2>Por que escolher</h2><ul>{"".join(f"<li>{e(x)}</li>" for x in p["porque"])}</ul></section>
<section class="branco"><div class="w"><h2>Como cuidar</h2>
<div class="banho"><div><h3>{ic(GOTA,"gota")}Banho</h3><p>{e(b)}</p></div><dl><div><dt>Quando</dt><dd>{e(f)}</dd></div><div><dt>Quanto tempo</dt><dd>{e(m)}</dd></div></dl></div>
<div class="cards">
<article><h3>{ic(SOL,"sol")}Luz e lugar</h3><p>{e(p["lugar"])}</p></article>
<article><h3>{ic(FLOR if p["flor"] else FOLHA,"flor" if p["flor"] else "folha")}{e(p["extra"][0])}</h3><p>{e(p["extra"][1])}</p></article>
<article><h3>{ic(FOLHA,"folha")}Adubo</h3><p>{e(p["adubo"])}</p></article>
<article><h3>{ic(PATA,"pata p%d"%p["pets"])}Pets e crianças</h3><p>{e(p["pet"])}{"" if p["pets"]==0 else " Se houver ingestão, procure um veterinário ou um médico."}</p></article>
</div>
<p class="nota">Os dias são um ponto de partida. Quem manda é o peso: bola leve pede banho, bola pesada espera.</p></div></section>
<section class="w"><h2>Se a planta der algum sinal</h2><dl class="sinais">{"".join(f"<div><dt>{e(a)}</dt><dd>{e(b2)}</dd></div>" for a,b2 in p["sinais"])}</dl>
<p class="ajuda">Ainda com dúvida? <a href="{zap("Oi, Kokelove! 🌿 Preciso de ajuda com a minha kokedama de "+minusc(p["nome"])+".")}" target="_blank" rel="noopener">Mande uma foto no WhatsApp</a>.</p></section>
<section class="w"><div class="viagem"><div><h2>Vai viajar?</h2><p><b>{e(p["viagem"][0])}.</b> {e(p["viagem"][1])}</p><p>Dê um banho na véspera, escorra bem e deixe em lugar claro e fresco, sem sol direto.</p></div><a class="btn" href="{enviar}" target="_blank" rel="noopener">{WA}Enviar para quem vai cuidar</a></div></section>
<section class="w fim"><a class="btn" id="pedir" href="{r}pedido/?p={quote(p["nome"])}">Quero uma kokedama de {e(minusc(p["nome"]))}</a></section>
<section class="branco"><div class="w"><h2>Conheça também</h2><div class="grade4">{"".join(cartao(x,r) for x in outras)}</div></div></section>'''
    js=''
    if cs: js="<script>document.querySelectorAll('.cores button').forEach(function(b){b.onclick=function(){document.getElementById('foto').src='../../assets/fotos/'+b.dataset.f;document.getElementById('pedir').href='../../pedido/?p="+quote(p['nome'])+"&cor='+encodeURIComponent(b.dataset.c);document.querySelectorAll('.cores button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)})}})</script>\n"
    os.makedirs(f'{D}/{p["slug"]}',exist_ok=True)
    open(f'{D}/{p["slug"]}/index.html','w').write(pagina(f'{p["nome"]}: como cuidar da sua kokedama · Kokelove',f'{p["frase"]} Conheça a {p["nome"]} e veja quando dar banho, onde deixar e o que fazer se ela der algum sinal.' if p['slug'] not in('anturio','bico-de-papagaio','filodendro-birkin') else f'{p["frase"]} Conheça o {p["nome"]} e veja quando dar banho, onde deixar e o que fazer se ele der algum sinal.',url,'fotos/'+p['foto'],r,corpo,js))
passos=[('Sinta o peso','Levante a kokedama. Se a bola estiver leve, é hora do banho.'),('Mergulhe a bola','Use uma tigela com água em temperatura ambiente, só até cobrir o musgo. As folhas ficam de fora.'),('Espere as bolhas','De 5 a 10 minutos, conforme a planta. Quando as bolhas param, a bola já bebeu o que precisava.'),('Escorra bem','Aperte de leve com as mãos e deixe pingar. Só depois devolva ao lugar.')]
hub=f'''<section class="cab"><div class="w"><h1>Cuidados para a sua kokedama</h1><p>Toque na sua planta para conhecer a história dela e ver o guia completo: banho, luz, lugar e o que fazer quando ela der algum sinal.</p></div></section>
<div class="w grade">{"".join(cartao(p,"../") for p in PLANTAS)}<a class="pl outra" href="{zap("Oi, Kokelove! 🌿 Quero saber como cuidar da minha kokedama de ")}" target="_blank" rel="noopener"><b>É outra planta?</b><small>Fizemos a sua sob consulta? Chame no WhatsApp e a gente explica os cuidados.</small></a></div>
<section class="branco"><div class="w"><h2>O banho da kokedama</h2><p class="lead">Kokedama não tem vaso: ela bebe água por imersão. Vale para todas as plantas; o que muda é a frequência.</p><ol class="passos">{"".join(f"<li><b>{e(a)}</b><span>{e(b)}</span></li>" for a,b in passos)}</ol></div></section>
<section class="w"><h2>Nos primeiros dias</h2><p class="lead">Ela acabou de mudar de casa. Escolha um lugar claro, longe do vento e do ar-condicionado, e evite ficar trocando de canto. Uma ou outra folha amarela na primeira semana é normal.</p><p class="ajuda">Ficou com alguma dúvida? <a href="{zap("Oi, Kokelove! 🌿 Tenho uma dúvida sobre os cuidados da minha kokedama.")}" target="_blank" rel="noopener">Fale com a gente no WhatsApp</a>.</p></section>'''
open(f'{D}/index.html','w').write(pagina('Cuidados para a sua kokedama · Kokelove','Conheça cada planta da Kokelove e veja o guia completo de cuidados: banho, luz, lugar, pets e viagem.','/cuidados/','og-ano-novo.jpg','../',hub))
print(len(PLANTAS),'plantas')
