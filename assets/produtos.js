// Lista padrão (usada até os preços da planilha carregarem).
window.KL_PRODUTOS = [
 {
  "nome": "Tuia",
  "desc": "Um pinheirinho perfumado para presentear.",
  "preco": 99.9,
  "atual": 99.9,
  "promo": false,
  "foto": "tuia.jpg?v=5"
 },
 {
  "nome": "Orquídea",
  "desc": "Delicadeza que floresce de novo.",
  "preco": 129.9,
  "atual": 129.9,
  "promo": false,
  "foto": "orquidea.jpg?v=5",
  "cores": [
   {"nome": "Rosa", "hex": "#C2399B", "foto": "orquidea.jpg?v=5"},
   {"nome": "Branca", "hex": "#F7F4EC", "foto": "orquidea-branca.jpg?v=1"},
   {"nome": "Amarela", "hex": "#E9C43F", "foto": "orquidea-amarela.jpg?v=1"},
   {"nome": "Arlequim", "hex": "radial-gradient(circle at 30% 32%, #A3247A 0 1.6px, transparent 2.2px), radial-gradient(circle at 66% 40%, #A3247A 0 1.8px, transparent 2.4px), radial-gradient(circle at 45% 70%, #A3247A 0 1.6px, transparent 2.2px), radial-gradient(circle at 72% 74%, #A3247A 0 1.2px, transparent 1.8px), #F7F4EC", "foto": "orquidea-arlequim.jpg?v=1"}
  ]
 },
 {
  "nome": "Bromélia",
  "desc": "Cor tropical que dura meses.",
  "preco": 89.9,
  "atual": 89.9,
  "promo": false,
  "foto": "bromelia.jpg?v=5"
 },
 {
  "nome": "Bico-de-papagaio",
  "desc": "A flor do Natal, cheia de cor.",
  "preco": 79.9,
  "atual": 79.9,
  "promo": false,
  "foto": "bico-de-papagaio.jpg?v=5"
 },
 {
  "nome": "Antúrio",
  "desc": "Um coração vermelho o ano inteiro.",
  "preco": 79.9,
  "atual": 79.9,
  "promo": false,
  "foto": "anturio.jpg?v=5"
 },
 {
  "nome": "Kalanchoe",
  "desc": "Flores que duram semanas.",
  "preco": 59.9,
  "atual": 59.9,
  "promo": false,
  "foto": "kalanchoe.jpg?v=6",
  "cores": [
   {"nome": "Rosa", "hex": "#E8468A", "foto": "kalanchoe.jpg?v=6"},
   {"nome": "Amarela", "hex": "#F3BE12", "foto": "kalanchoe-amarela.jpg?v=2"},
   {"nome": "Branca", "hex": "#F7F4EC", "foto": "kalanchoe-branca.jpg?v=2"},
   {"nome": "Vermelha", "hex": "#CA1E1E", "foto": "kalanchoe-vermelha.jpg?v=2"}
  ]
 },
 {
  "nome": "Espadinha",
  "desc": "Firme e protetora. Quase não pede água.",
  "preco": 59.9,
  "atual": 59.9,
  "promo": false,
  "foto": "espadinha.jpg?v=5"
 },
{
 "nome": "Zamioculca",
 "desc": "Folhas brilhantes que pedem quase nada.",
 "preco": 69.9,
 "atual": 69.9,
 "promo": false,
 "novo": true,
 "foto": "zamioculca.jpg?v=1"
},
{
 "nome": "Jiboia Limão",
 "desc": "Verde-limão vibrante que alegra qualquer canto.",
 "preco": 79.9,
 "atual": 79.9,
 "promo": false,
 "novo": true,
 "foto": "jiboia-limao.jpg?v=1"
},
{
 "nome": "Jiboia Enjoy Mini",
 "desc": "Pequena, rajada e cheia de charme.",
 "preco": 39.9,
 "atual": 39.9,
 "promo": false,
 "novo": true,
 "foto": "jiboia-enjoy.jpg?v=1"
},
{
 "nome": "Filodendro Birkin",
 "desc": "Listras claras que parecem pintadas à mão.",
 "preco": 69.9,
 "atual": 69.9,
 "promo": false,
 "novo": true,
 "foto": "filodendro-birkin.jpg?v=1"
}
];
if(window.KL&&KL.semPromo)KL.semPromo(window.KL_PRODUTOS);
