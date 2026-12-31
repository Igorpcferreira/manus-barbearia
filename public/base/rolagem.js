// Rolagem da casa: Lenis (MIT, vendor/) macio no mouse e no teclado, toque nativo no celular, e uma barra própria no lugar da do sistema.
// O laço dorme quando a página para: Lenis não gasta bateria à toa. Quem pediu menos movimento fica com a rolagem do navegador.
// Uso: rolagem.ir(elemento) desliza; rolagem.ir(elemento, true) pula. Receita completa: ecossistema-toolkit/padroes/rolagem.md
// Com GSAP na página: depois deste arquivo, rolagem.lenis?.on('scroll', ScrollTrigger.update)
window.rolagem = (() => {
  const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches, mouse = matchMedia('(hover:hover) and (pointer:fine)').matches
  let lenis = null, acordado = false
  if (window.Lenis && mouse && !calmo) {
    lenis = new Lenis({ lerp: .11, wheelMultiplier: 1, autoRaf: false, allowNestedScroll: true })
    const laco = (t) => { lenis.raf(t); if (lenis.isScrolling === 'smooth') requestAnimationFrame(laco); else acordado = false }
    // ao acordar, o relógio do Lenis volta para agora: sem isto ele conta o tempo dormido e pula o caminho inteiro num quadro
    const acorda = () => { if (!acordado) { acordado = true; requestAnimationFrame((t) => { lenis.time = t - 8; laco(t) }) } }
    lenis.on('virtual-scroll', acorda)
    lenis.acorda = acorda
  }
  const ir = (alvo, ja = false) => {
    const y = typeof alvo === 'number' ? alvo : alvo.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(alvo).scrollMarginTop) || 0)
    if (!lenis) return scrollTo({ top: y, behavior: ja || calmo ? 'auto' : 'smooth' })
    lenis.resize(); lenis.scrollTo(y, { immediate: ja, force: true }); if (!ja) lenis.acorda()
  }
  // ---------- a barra: um fio e uma luz. Arrasta, clica, e diz em que parte da página você está ----------
  if (mouse) {
    const raiz = document.documentElement, t = document.createElement('div'), luz = document.createElement('i'), nome = document.createElement('span')
    t.className = 'trilho'; t.setAttribute('aria-hidden', 'true'); t.append(luz, nome); document.body.append(t); raiz.classList.add('com-trilho')
    const partes = [...document.querySelectorAll('[data-parte]')]; let alt = 60, curso = 1, max = 1, pedido = false
    const medir = () => { max = Math.max(1, raiz.scrollHeight - innerHeight); const util = innerHeight - 28; alt = Math.max(44, util * innerHeight / raiz.scrollHeight); curso = util - alt; t.style.setProperty('--alt', alt + 'px'); t.hidden = max < 40; por() }
    const por = () => { pedido = false; t.style.setProperty('--y', (scrollY / max * curso).toFixed(1) + 'px'); let n = ''; for (const p of partes) if (p.getBoundingClientRect().top < innerHeight * .5) n = p.dataset.parte; if (nome.textContent !== n) nome.textContent = n }
    addEventListener('scroll', () => { if (!pedido) { pedido = true; requestAnimationFrame(por) } }, { passive: true }); addEventListener('resize', medir); new ResizeObserver(medir).observe(document.body)
    let pega = null
    t.addEventListener('pointerdown', (e) => { e.preventDefault(); t.setPointerCapture(e.pointerId); t.classList.add('puxa'); const r = luz.getBoundingClientRect(); pega = e.clientY >= r.top && e.clientY <= r.bottom ? e.clientY - r.top : alt / 2; mover(e) })
    const mover = (e) => { if (pega !== null) ir(Math.min(1, Math.max(0, (e.clientY - 14 - pega) / curso)) * max, true) }
    t.addEventListener('pointermove', mover); const solta = () => { pega = null; t.classList.remove('puxa') }; t.addEventListener('pointerup', solta); t.addEventListener('pointercancel', solta)
    medir()
  }
  return { ir, lenis }
})()
