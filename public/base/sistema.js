/* Manu's Barbearia · comportamento comum às páginas: menu, topo, letreiro, links da agenda e entradas */
(()=>{
const M=window.MANUS,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* ---------- celular: trava a altura da tela (--tela) no primeiro toque ----------
   Ao subir a página a barra de endereço volta, e em vários navegadores o 100svh muda junto: a página inteira pulava.
   Solta só quando a largura muda (celular virado) e trava de novo no toque seguinte. */
if(matchMedia('(pointer:coarse)').matches){
  const raiz=document.documentElement;let larg=innerWidth,preso=false;
  const trava=()=>{if(preso)return;const r=document.createElement('div');r.style.cssText='position:absolute;top:0;visibility:hidden;height:100svh';document.body.append(r);const h=r.offsetHeight;r.remove();if(h>200){raiz.style.setProperty('--tela',h+'px');preso=true}};
  addEventListener('touchstart',trava,{passive:true,capture:true});addEventListener('scroll',trava,{passive:true});
  addEventListener('resize',()=>{if(innerWidth===larg)return;larg=innerWidth;preso=false;raiz.style.removeProperty('--tela');raiz.classList.toggle('baixa',innerHeight<=760)});
}
/* ---------- links, preços e tempos: tudo sai do dados.js ---------- */
$$('[data-agenda]').forEach(a=>{a.href=M.agenda(a.dataset.agenda);a.target='_blank';a.rel='noopener'});
$$('[data-wa]').forEach(a=>{a.href=M.wa(a.dataset.wa);a.target='_blank';a.rel='noopener'});
$$('.serv[data-agenda]').forEach(a=>{const[,r,t,desde]=M.S[a.dataset.agenda];a.querySelector('.preco').innerHTML=(desde?'<small>a partir de</small>':'')+M.real(r);a.querySelector('.tempo').textContent=M.dur(t)});
$$('[data-nota]').forEach(a=>{a.href=M.NOTAS[a.dataset.nota].link});
$$('[data-total]').forEach(s=>{s.textContent=M.NOTAS[s.dataset.total].total});
/* ---------- menu do celular ---------- */
const V='/',menu=document.createElement('dialog');menu.className='menu';menu.id='menu';menu.setAttribute('aria-label','Menu');
menu.innerHTML='<span class="mastro" aria-hidden="true"></span><div class="dentro"><div class="alto"><img src="'+V+'img/palavra-p.webp" width="1261" height="538" alt="Manu\'s Barbearia"><button class="abre fecha" type="button" aria-label="Fechar o menu"></button></div><ul>'
  +[['Serviços','#servicos'],['Cortes','catalogo/'],['Planos','#planos'],['A casa','#casa'],['Contato','#contato']].map(([t,h],i)=>'<li style="--n:'+(i+1)+'"><a href="'+V+h+'">'+t+'</a></li>').join('')
  +'</ul><p class="led" style="--n:6"><i></i><span>Atendimento com hora marcada</span></p><div class="duo" style="--n:7"><a class="bt vai" target="_blank" rel="noopener" href="'+M.PERFIL+'">Agendar</a><a class="bt" target="_blank" rel="noopener" href="'+M.wa('Olá! Vim pelo site e quero agendar um horário.')+'">WhatsApp</a></div><address style="--n:8">Av. Perimetral Norte, 10770, Goiânia</address></div>';
document.body.append(menu);
const lenis=()=>window.rolagem&&rolagem.lenis;
const fechar=async()=>{if(!menu.open||menu.classList.contains('sai'))return;if(!calmo){menu.classList.add('sai');await new Promise(r=>setTimeout(r,190));menu.classList.remove('sai')}menu.close()};
$('#abre').onclick=()=>{menu.classList.toggle('escuro',$('#topo').classList.contains('escuro'));menu.showModal();lenis()?.stop()};
menu.querySelector('.fecha').onclick=fechar;
menu.addEventListener('cancel',e=>{e.preventDefault();fechar()});menu.addEventListener('close',()=>lenis()?.start());
menu.addEventListener('click',e=>{if(e.target.closest('li a')){menu.close()}});
matchMedia('(min-width:900px)').addEventListener('change',e=>{if(e.matches&&menu.open)menu.close()});
/* ---------- topo: vidro ao rolar, mais escuro em cima de seção clara ---------- */
const topo=$('#topo'),claras=$$('[data-clara]');
const rolou=()=>{topo.classList.toggle('rolou',scrollY>24);topo.classList.toggle('escuro',claras.some(c=>{const r=c.getBoundingClientRect();return r.top<72&&r.bottom>0}))};
addEventListener('scroll',rolou,{passive:true});rolou();
/* ---------- aberto ou fechado: o relógio é o de Goiânia, não o do aparelho ---------- */
const DIA=['domingo','segunda','terça','quarta','quinta','sexta','sábado'],hm=m=>Math.floor(m/60)+'h'+(m%60?String(m%60).padStart(2,'0'):'');
function situacao(d,m){
  const t=M.HORAS[d];
  if(t&&m>=t[0]&&m<t[1])return[1,'Aberto agora · até '+hm(t[1])];
  if(t&&m<t[0])return[0,'Fechado · abre hoje às '+hm(t[0])];
  for(let i=1;i<8;i++){const n=(d+i)%7;if(M.HORAS[n])return[0,'Fechado · abre '+(i<2?'amanhã':DIA[n])+' às '+hm(M.HORAS[n][0])]}
}
function letreiro(){
  const g=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'America/Sao_Paulo',weekday:'short',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,x.value]));
  const d=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g.weekday),[a,txt]=situacao(d,g.hour*60+ +g.minute);
  $$('.led:not([data-fixo])').forEach(l=>{l.dataset.aberto=a;if(l.lastElementChild.textContent!==txt)l.lastElementChild.textContent=txt});
  $$('[data-dias]').forEach(l=>l.classList.toggle('hoje',l.dataset.dias.includes(d)));
}
M.situacao=situacao;letreiro();setInterval(letreiro,30000);
/* ---------- links da mesma página deslizam ---------- */
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="#"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;const u=new URL(a.href),alvo=u.pathname===location.pathname&&u.hash.length>1&&document.getElementById(u.hash.slice(1));if(!alvo||a.dataset.livre!==undefined)return;e.preventDefault();history.pushState(null,'',u.hash);setTimeout(()=>rolagem.ir(alvo),a.closest('.menu')?30:0)});
/* ---------- vozes: o fim da fita de tempo chama o próximo comentário ---------- */
$$('[data-vozes]').forEach(v=>{
  const L=[...v.querySelectorAll('li')],ul=v.querySelector('ul');let k=0,parou=false,fora=true,em=false;
  L.forEach(l=>{const q=l.querySelector('blockquote');q.innerHTML=q.textContent.trim().split(/\s+/).map((p,i)=>'<span class="pal" style="--i:'+i+'"><span>'+p+'</span></span>').join(' ');l.querySelectorAll('.estrelas i').forEach((e,i)=>e.style.setProperty('--i',i))});
  const m=document.createElement('div');m.className='mando';
  m.innerHTML='<button type="button" class="volta" aria-label="Comentário anterior"><svg class="ic" aria-hidden="true"><use href="/base/icones.svg#chevron-left"/></svg></button><button type="button" class="para" aria-label="Pausar os comentários" aria-pressed="false"><i></i></button><button type="button" class="vai-la" aria-label="Próximo comentário"><svg class="ic" aria-hidden="true"><use href="/base/icones.svg#chevron-left"/></svg></button>';
  const tempo=document.createElement('span');tempo.className='tempo';tempo.setAttribute('aria-hidden','true');v.append(m,tempo);v.classList.add('anda');
  const quieta=()=>v.classList.toggle('quieta',parou||fora||em);
  const vai=(n,mao)=>{k=(n+L.length)%L.length;L.forEach((l,i)=>l.classList.toggle('on',i===k));ul.setAttribute('aria-live',mao?'polite':'off');tempo.replaceChildren(document.createElement('i'))};
  tempo.addEventListener('animationend',()=>vai(k+1));
  m.querySelector('.volta').onclick=()=>vai(k-1,1);m.querySelector('.vai-la').onclick=()=>vai(k+1,1);
  m.querySelector('.para').onclick=e=>{parou=!parou;e.currentTarget.setAttribute('aria-pressed',parou);quieta()};
  ul.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){em=true;quieta()}});ul.addEventListener('pointerleave',()=>{em=false;quieta()});
  let x0=null;ul.addEventListener('pointerdown',e=>{x0=e.clientX});ul.style.touchAction='pan-y';ul.addEventListener('pointerup',e=>{if(x0!==null&&Math.abs(e.clientX-x0)>45)vai(k+(e.clientX<x0?1:-1),1);x0=null});
  new IntersectionObserver(e=>{const antes=fora;fora=!e[0].isIntersecting;if(antes&&!fora)vai(k);quieta()},{threshold:.35}).observe(v);
  vai(0);quieta();
});
/* ---------- cookies: nada de fora carrega antes da escolha ---------- */
const CK='manus_cookies',le=()=>{try{return localStorage.getItem(CK)}catch{return null}};M.cookies=le();
function aviso(foca){
  if($('.aviso'))return;
  const a=document.createElement('section');a.className='aviso';a.setAttribute('aria-labelledby','avisoT');
  a.innerHTML='<h2 id="avisoT" tabindex="-1">Posso usar cookies?</h2><p>O mapa do Google usa. Se recusar, ele só abre com o seu toque.</p><div class="duo"><button class="bt" type="button" data-ck="nao">Só o necessário</button><button class="bt vai" type="button" data-ck="sim">Aceitar</button></div>';
  a.onclick=e=>{const b=e.target.closest('[data-ck]');if(!b)return;M.cookies=b.dataset.ck;try{localStorage.setItem(CK,M.cookies)}catch{}a.remove();document.dispatchEvent(new Event('manus:cookies'));if(foca)$('[data-cookies]')?.focus({preventScroll:true})};
  $('#topo').after(a);if(foca)$('#avisoT').focus({preventScroll:true});
}
if(!M.cookies)setTimeout(aviso,1200);
$$('[data-cookies]').forEach(b=>b.onclick=()=>aviso(true));
/* ---------- entradas ao rolar ---------- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('viu');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.08});
$$('.ve').forEach(e=>io.observe(e));
})();
