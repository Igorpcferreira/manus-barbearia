/* Manu's Barbearia · os dados da casa, num lugar só.
   Mudou preço, horário ou link? Mude aqui: a home, o catálogo e o simulador leem deste arquivo.
   Preços, tempos e números de link lidos na página pública do Booksy em 29/12/2026.
   vid = variantId do Booksy. Se um serviço for apagado e recriado lá, o número muda. */
window.MANUS=(()=>{
const PERFIL='https://booksy.com/pt-br/133338_manu-s-barbearia_barbearias_392563_goiania',FONE='5562984001740';
/* chave: [vid, reais, minutos, preço "a partir de"] */
/* notas lidas em 29/12/2026: conferir de tempos em tempos */
const NOTAS={google:{nota:'5,0',total:52,link:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent("Manu's Barbearia, Av. Perimetral Norte, 10770, Goiânia - GO")},booksy:{nota:'5,0',total:279,link:PERFIL}};
const S={
  corte:[1749850,45,35],freestyle:[2402263,50,45],maquina:[2754266,30,30],feminino:[2754272,75,80,1],penteado:[2319177,25,30],pezinho:[2319176,17,15],
  barba:[2567624,45,35],barboterapia:[2336830,50,45],pigmentacao:[2502565,30,40],
  combo:[1749876,90,55],comboS:[3233898,102,60],corteS:[2835206,57,45],
  sobrancelha:[1749875,12,15],pele:[2881894,35,35],ozonio:[2319178,50,25],selagem:[1749852,75,75,1],luzes:[2517157,120,180,1],platinado:[2319192,190,240,1]
};
/* Dicas de visagismo do Marcos, do catálogo que ele fez no Canva (29/12/2026). Texto dele, só encurtado.
   rosto e fio alimentam o "Qual combina comigo?"; evita tira o corte da lista; fioTxt é o que aparece escrito.
   deduzido:1 = ele escreveu o efeito ("alonga o rosto") e nós ligamos ao rosto. CONFIRMAR COM ELE. Sem "foto": ainda não temos foto real. */
const TODOS=['liso','ondulado','cacheado','crespo'];
const VISAGISMO={
  high:{nome:'High Fade',dica:'O contraste alto do lado alonga o rosto. Melhor evitar se o seu já é bem comprido.',curta:'Alonga o rosto',rosto:['redondo'],evita:['alongado'],fio:['liso'],fioTxt:'Liso ou grosso',deduzido:1,foto:1},
  mid:{nome:'Mid Fade',dica:'A transição na altura da têmpora equilibra o lado e o topo. Vai bem em rosto oval ou redondo.',curta:'Vai bem em rosto oval ou redondo',rosto:['oval','redondo'],fio:['liso','ondulado'],fioTxt:'Liso ou ondulado',foto:1},
  low:{nome:'Low Fade',dica:'A linha baixa mantém a proporção do rosto. Vai bem em rosto oval ou alongado.',curta:'Vai bem em rosto oval ou alongado',rosto:['oval','alongado'],fio:TODOS,fioTxt:'Qualquer tipo',fim:'Efeito mate: Macholândia, que fixa e hidrata, ou Fox, de fixação forte',foto:1},
  buzz:{nome:'Buzz Cut',dica:'Mostra o contorno da cabeça e da mandíbula. Vai bem em rosto oval ou quadrado, e é prático no dia a dia.',curta:'Vai bem em rosto oval ou quadrado',rosto:['oval','quadrado'],foto:1},
  old:{nome:'Old Money',dica:'O topo penteado de lado suaviza o rosto quadrado. O lado fica limpo e elegante.',curta:'Suaviza o rosto quadrado',rosto:['quadrado'],fio:['liso'],fioTxt:'Liso e fino',fim:'Leave-in Kairos M:12/12, da Macholândia',foto:1},
  volume:{nome:'Social Volumoso',dica:'O volume da frente para trás alonga o rosto. Pede secador e pomada.',curta:'Alonga o rosto',rosto:['redondo'],evita:['alongado'],fio:['liso','ondulado'],fioTxt:'Médio a grosso',deduzido:1,foto:1},
  mullet:{nome:'Mullet Degradê Curto',dica:'O lado compacto afina o rosto, e o comprimento na nuca cria profundidade.',curta:'Afina o rosto',rosto:['redondo'],fio:['liso'],fioTxt:'Liso',deduzido:1,foto:1},
  black:{nome:'Black Power',dica:'O volume no topo alonga o rosto redondo, e o degradê diminui a largura do lado.',rosto:['redondo'],fio:['crespo']},
  taper:{nome:'High Taper Fade',dica:'As linhas na diagonal alongam o rosto, e o taper guarda o volume nas têmporas.',rosto:['redondo'],fio:['cacheado','crespo'],deduzido:1},
  mulletLow:{nome:'Mullet Low Fade',dica:'A textura no topo dá altura, e o degradê baixo conserva a moldura do rosto.',fio:['cacheado','crespo']}
};
return{
  PERFIL,S,NOTAS,VISAGISMO,
  agenda:k=>S[k]?PERFIL+'?do=open-widget&variantId='+S[k][0]:PERFIL,
  wa:t=>'https://wa.me/'+FONE+'?text='+encodeURIComponent(t),
  real:n=>'R$ '+(Number.isInteger(n)?n:n.toFixed(2).replace('.',',')),
  dur:m=>m<60?m+' min':Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):''),
  /* planos do site atual. O avulso vem dos serviços acima */
  PLANOS:{corte:{avulso:'corte',smart:132,livre:147,nome:'corte'},combo:{avulso:'combo',smart:232,livre:247,nome:'corte + barba'}},
  /* minutos desde a meia-noite, 0 = domingo. Feriado não entra na conta */
  HORAS:{1:[540,1170],2:[540,1170],3:[540,1170],4:[540,1170],5:[540,1170],6:[540,1080]}
}})();
