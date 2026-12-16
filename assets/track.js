// Kokelove · medição do site
// 1) Pixel da Meta (Gerenciador de Eventos, conjunto "Kokelove - site kokelovebrasil.com.br")
// 2) Visitas gravadas na aba "Visitas" da planilha de pedidos, que alimenta o painel (/painel).
//    Não grava IP, nome nem nada pessoal: só página, de onde veio, campanha e tipo de aparelho.
(function () {
  var PIXEL = '1181150154321981';
  var API = 'https://script.google.com/macros/s/AKfycbyNbGJhBDS9WP8kTfOo0nV-3DLWWVVq2QpuI9a8ksqDs1ItTk-Hz6CmSTRB_de2BrMU-Q/exec';
  var ua = navigator.userAgent || '';
  var robo = /bot|crawl|spider|slurp|preview|facebookexternalhit|lighthouse|headless/i.test(ua);
  var noPainel = /^\/painel/.test(location.pathname);

  // Pixel da Meta
  if (!noPainel) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s) }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL);
    fbq('track', 'PageView');
    if (/^\/pedido/.test(location.pathname)) fbq('track', 'InitiateCheckout');
  }

  // Quem entrou no painel não conta como visita (para não inflar os números).
  var admin = false; try { admin = !!localStorage.getItem('kl_painel') } catch (e) {}
  var sessao = ''; try { sessao = sessionStorage.getItem('kl_s') || Math.random().toString(36).slice(2, 10); sessionStorage.setItem('kl_s', sessao) } catch (e) {}

  function enviar(evento) {
    if (robo || admin || noPainel) return;
    var q = new URLSearchParams(location.search);
    var campanha = [q.get('utm_source'), q.get('utm_medium'), q.get('utm_campaign')].filter(Boolean).join(' / ');
    if (!campanha && q.get('fbclid')) campanha = 'anúncio Meta';
    var origem = '';
    try { if (document.referrer) { origem = new URL(document.referrer).hostname.replace(/^www\./, ''); if (origem === location.hostname.replace(/^www\./, '')) origem = '(navegação no site)' } } catch (e) {}
    if (!origem) origem = '(direto)';
    var corpo = JSON.stringify({ acao: 'visita', p: location.pathname, r: origem, u: campanha, d: /Mobi|Android|iPhone|iPad/i.test(ua) ? 'celular' : 'computador', s: sessao, e: evento || 'visita' });
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(API, new Blob([corpo], { type: 'text/plain;charset=utf-8' }))) return;
    } catch (e) {}
    try { fetch(API, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: corpo }) } catch (e) {}
  }
  enviar();

  // Para as páginas marcarem momentos importantes, ex.: klEvento('Purchase', {value: 79.9, currency: 'BRL'})
  window.klEvento = function (nome, dados) {
    try { if (window.fbq) fbq('track', nome, dados || {}) } catch (e) {}
    enviar(nome);
  };
})();
