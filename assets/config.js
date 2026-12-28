// Configurações do site da Kokelove — mude aqui e o site inteiro acompanha.
window.KL = {
  // Instagram atual. Deixe vazio ('') enquanto não houver perfil novo:
  // a página /siga/ mostra um aviso e o WhatsApp no lugar.
  instagram: 'https://www.instagram.com/kokelovebrasil/',            // ex.: 'https://www.instagram.com/kokelove.oficial/'
  instagramNome: '@kokelovebrasil',        // ex.: '@kokelove.oficial'
  zap: '5521974373020',
  zapTexto: '(21) 97437-3020',
  email: 'kokelove.br@gmail.com',
  // Último dia da Promo Festas (horário do Rio). No dia seguinte o site volta sozinho ao preço cheio.
  promoAte: '2026-12-17',
  // Preços em vigor (sem promoção à mostra): valem por cima da planilha e da lista padrão.
  // Para mudar o preço de uma kokedama, troque aqui. Para voltar ao preço da planilha, apague a linha.
  precos: {'Espadinha':59.9,'Kalanchoe':59.9,'Antúrio':79.9,'Bico-de-papagaio':79.9,'Tuia':99.9,'Bromélia':89.9,'Orquídea':129.9},
  // Meus pedidos e Comprar novamente em /conta/ (false esconde o convite para quem já estava logado).
  historico: true,
  api: 'https://script.google.com/macros/s/AKfycbyNbGJhBDS9WP8kTfOo0nV-3DLWWVVq2QpuI9a8ksqDs1ItTk-Hz6CmSTRB_de2BrMU-Q/exec'
};

// Promoção: ativa até o fim do dia KL.promoAte (Rio, UTC-3).
KL.promoAtiva=function(){return Date.now()<new Date(KL.promoAte+'T23:59:59-03:00').getTime()};
// Depois da data, preço cheio: atual = preco e sem riscado.
KL.semPromo=function(lista){var on=KL.promoAtiva(),f=KL.precos||{};lista.forEach(function(p){if(!on&&p.promo){p.atual=p.preco;p.promo=false}if(f[p.nome]!=null){p.preco=p.atual=f[p.nome];p.promo=false}});return lista};
// Avisos da promoção: elementos com a classe "so-promo" só aparecem enquanto ela vale.
document.addEventListener('DOMContentLoaded',function(){var on=KL.promoAtiva();
 document.querySelectorAll('.so-promo').forEach(function(e){e.hidden=!on});
 document.querySelectorAll('.promo-data').forEach(function(e){var d=KL.promoAte.split('-');e.textContent=d[2]+'/'+d[1]})});
