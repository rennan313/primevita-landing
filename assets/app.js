// PrimeVita Landing — partes vivas (GSAP 3.12.5 + ScrollTrigger)
const { gsap, ScrollTrigger } = window;
gsap.registerPlugin(ScrollTrigger);
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── 1. "PRIMEVITA" gigante, com os mesmos traços da logo (marca/svg/primevita-logo.svg) ── */
// glifos monolinha da logo, altura 100; x = posição na palavra (a mesma da logo, em unidades)
const GLIFOS = [
  ['P', 0,     'M 0 100 V 0 H 38.4 C 60 0 72 12 72 26 C 72 40 60 52 38.4 52 H 0', 'prime'],
  ['R', 110.4, 'M 0 100 V 0 H 38.4 C 60 0 72 12 72 26 C 72 40 60 52 38.4 52 H 0 M 36 52 L 76.8 100', 'prime'],
  ['I', 223.2, 'M 0 0 V 100', 'prime'],
  ['M', 259.2, 'M 0 100 V 0 L 48 100 L 96 0 V 100', 'prime'],
  ['E', 391.2, 'M 64.8 0 H 0 V 100 H 64.8 M 0 50 H 57.6', 'prime'],
  ['V', 492,   'M 0 0 L 45.6 100 L 91.2 0', 'vita'],
  ['I', 619.2, 'M 0 0 V 100', 'vita'],
  ['T', 655.2, 'M 0 0 H 76.8 M 38.4 0 V 100', 'vita'],
  ['A', 768,   'M 0 100 L 46.8 0 L 93.6 100 M 18 62 H 75.6', 'vita'],
];
const ESC = 2;            // 100 → 200 unidades de altura
const word = document.getElementById('word');
const NS = 'http://www.w3.org/2000/svg';
word.setAttribute('viewBox', `-6 -6 ${861.6 * ESC + 12} ${100 * ESC + 12}`);
word.innerHTML = `
  <defs>
    <linearGradient id="wOuro" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${861.6 * ESC}" y2="0">
      <stop offset="0" stop-color="#A8762F"/><stop offset=".5" stop-color="#C6974A"/><stop offset="1" stop-color="#94651F"/>
    </linearGradient>
    <linearGradient id="wBrilho" gradientUnits="userSpaceOnUse" x1="-500" y1="0" x2="-100" y2="0">
      <stop offset="0" stop-color="#FFF6E0" stop-opacity="0"/>
      <stop offset=".5" stop-color="#FFF6E0" stop-opacity="1"/>
      <stop offset="1" stop-color="#FFF6E0" stop-opacity="0"/>
    </linearGradient>
  </defs>`;
const letras = [];
GLIFOS.forEach(([ch, x, d, grupo], i) => {
  const g = document.createElementNS(NS, 'g');
  g.setAttribute('class', `l l--${grupo}`);
  g.dataset.i = i;
  const base = `<path d="${d}" transform="translate(${x * ESC} 0) scale(${ESC})" fill="none" stroke-linejoin="miter" stroke-miterlimit="1.5" pathLength="1"`;
  g.innerHTML =
    `${base} class="w-base" stroke="url(#wOuro)" stroke-opacity=".92"/>` +
    `${base} class="w-brilho" stroke="url(#wBrilho)"/>`;
  word.appendChild(g);
  letras.push(g);
});
// espessura em unidades do desenho: com non-scaling-stroke o tracejado da entrada parava antes do fim (o P não fechava)
const espessura = () => {
  const larg = word.clientWidth || innerWidth * .76;
  const px = Math.max(1.6, larg / 400);
  const un = px * (861.6 * ESC + 12) / larg / ESC;
  word.querySelectorAll('path').forEach(p => p.setAttribute('stroke-width', un.toFixed(2)));
};
espessura(); addEventListener('resize', espessura);

/* ── 2. Entrada ── */
const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
if (!reduz) {
  gsap.set('.w-base, .w-brilho', { strokeDasharray: 1, strokeDashoffset: 1 });
  tl.from('.hero__plate, .hero__people', { scale: 1.06, opacity: 0, duration: 1.6, ease: 'power2.out' }, 0)
    .to('.w-base', { strokeDashoffset: 0, duration: 1.8, stagger: .07, ease: 'power2.inOut' }, .3)
    .set('.w-brilho', { strokeDashoffset: 0 }, 2.2)
    .from('#nav', { y: -30, opacity: 0, duration: .9 }, .5)
    .from('.hero__title span', { yPercent: 60, opacity: 0, duration: 1, stagger: .1 }, .8)
    .from('.hero__lead, .hero__pillars li, .hero__tag', { y: 18, opacity: 0, duration: .8, stagger: .06 }, 1.05);
}

/* ── 3. O que o vídeo mostra: a luz dourada percorre o PRIMEVITA e a foto respira ── */
const brilho = document.getElementById('wBrilho');
const LARG = 861.6 * ESC;
function varrer(delay = 0) {
  return gsap.fromTo(brilho, { attr: { x1: -520, x2: -120 } },
    { attr: { x1: LARG + 120, x2: LARG + 520 }, duration: 2.6, ease: 'sine.inOut', delay });
}
// o ciclo ocioso do vídeo (6 s): varredura → pulso da Amora. As interações chamam as mesmas funções.
const amoraPilar = document.getElementById('amoraPilar');
function pulsoAmora() {
  amoraPilar.classList.remove('pulse'); void amoraPilar.offsetWidth; amoraPilar.classList.add('pulse');
}
// o ciclo ocioso do vídeo: a varredura dourada e, depois, o pulso da Amora
function ciclo() { varrer(); gsap.delayedCall(1.9, pulsoAmora); }
if (!reduz) {
  gsap.delayedCall(2.6, () => { ciclo(); setInterval(ciclo, 6500); });
  gsap.to('.hero__plate, .hero__people', { scale: 1.028, duration: 7, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.7, transformOrigin: '62% 60%' });
}

/* ── 4. Cursor: a luz quente segue o mouse (o "repintar" da Aerra) ── */
const hero = document.querySelector('.hero');
hero.addEventListener('pointermove', e => {
  const r = hero.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
  hero.style.setProperty('--mx', `${px * 100}%`);
  hero.style.setProperty('--my', `${py * 100}%`);
});
// passar o mouse sobre o título dispara a varredura
word.style.pointerEvents = 'none';
document.querySelector('.hero__title').addEventListener('pointerenter', () => varrer());
amoraPilar.addEventListener('pointerenter', pulsoAmora);

/* ── 5. Scroll: as letras se afastam e sobem (Aerra), a cena se aproxima ── */
if (!reduz) {
  const st = { trigger: hero, start: 'top top', end: 'bottom top', scrub: .6 };
  letras.forEach((g, i) => {
    const off = i - 4;
    gsap.to(g, { x: off * 70, y: -60 - Math.abs(off) * 22, opacity: .15, ease: 'none', scrollTrigger: st });
  });
  gsap.to('.hero__stage', { scale: 1.08, yPercent: 6, ease: 'none', scrollTrigger: st });
  gsap.to('.hero__copy', { y: -80, opacity: 0, ease: 'none', scrollTrigger: { ...st, end: '60% top' } });
}
ScrollTrigger.create({ start: 40, end: 'max', onToggle: s => document.getElementById('nav').classList.toggle('is-compact', s.isActive) });



/* ═════════════ Fase 2: as seções ═════════════ */

/* entradas suaves */
gsap.utils.toArray('.reveal').forEach(el => {
  gsap.from(el, { y: 36, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
});

/* números do dashboard contam até o valor */
document.querySelectorAll('[data-conta]').forEach(el => {
  const alvo = +el.dataset.conta, suf = el.dataset.suf || '';
  const o = { v: 0 };
  ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () =>
    gsap.to(o, { v: alvo, duration: 1.6, ease: 'power2.out', onUpdate: () => { el.textContent = Math.round(o.v).toLocaleString('pt-BR') + suf; } }) });
});
ScrollTrigger.create({ trigger: '#creditosBar', start: 'top 90%', once: true,
  onEnter: () => gsap.to('#creditosBar', { width: '62%', duration: 1.6, ease: 'power2.out' }) });

/* agenda: o horário em andamento vai descendo a cada poucos segundos (o dia passando) */
const itens = [...document.querySelectorAll('#agenda li')];
const originais = itens.map(li => li.querySelector('em').outerHTML);
let atual = 2;
function avancarAgenda(i = (atual + 1) % itens.length) {
  itens.forEach((li, k) => {
    li.classList.toggle('agora', k === i);
    const em = li.querySelector('em');
    if (k < i) { em.className = 'pill pill--ok'; em.textContent = 'Concluído'; }
    else if (k === i) { em.className = 'pill pill--info'; em.textContent = 'Em andamento'; }
    else { em.outerHTML = originais[k]; }
  });
  gsap.fromTo(itens[i], { backgroundColor: 'rgba(16,164,144,.10)' }, { backgroundColor: 'rgba(16,164,144,0)', duration: 1.6 });
  atual = i;
}
itens.forEach((li, k) => li.addEventListener('click', () => avancarAgenda(k)));
itens.forEach(li => li.style.cursor = 'pointer');
ScrollTrigger.create({ trigger: '#agenda', start: 'top 80%', once: true, onEnter: () => setInterval(() => avancarAgenda(), 4200) });

/* ── A Amora em pessoa ──
   Sem falas: ela age. Cada gesto tem um instante (em, em segundos do vídeo) em que faz algo acontecer na página.
   Todo vídeo começa e termina na pose padrão; um pedido no meio de um gesto não corta: ela conclui mais depressa e emenda.
   Nenhum efeito se perde: se o gesto for trocado ou o vídeo falhar, a página muda do mesmo jeito. */
const corpoAmora = document.getElementById('amoraCorpo');
const posesAmora = document.getElementById('amoraPoses');
const filmes = Object.fromEntries([...posesAmora.querySelectorAll('video')].map(v => [v.dataset.mov, v]));
const fotoBase = posesAmora.querySelector('.mascote__base');
let emCena = null, gesto = null, proximo = null, vez = 0;

const pronto = v => v.readyState >= 2 ? Promise.resolve() : new Promise(r => { v.addEventListener('loadeddata', r, { once: true }); v.addEventListener('error', r, { once: true }); v.preload = 'auto'; v.load(); });
const cumprir = g => { if (g && !g.feito) { g.feito = true; clearTimeout(g.rede); g.fazer?.(); } };
const usado = {};                                                      // quando cada gesto apareceu pela última vez
let conta = 0;
async function entrar(g) {
  usado[g.nome] = ++conta;
  const v = filmes[g.nome], minha = ++vez;
  gesto = g;
  if (g.fazer) g.rede = setTimeout(() => cumprir(g), 4500);          // se o vídeo não vier, a página segue
  await pronto(v);
  if (minha !== vez || v.error) return;
  const antes = emCena;
  v.currentTime = 0; v.playbackRate = 1;
  try { await v.play(); } catch { return; }
  if (minha !== vez) { if (v !== emCena) v.pause(); return; }
  emCena = v; posesAmora.classList.add('viva'); v.classList.add('on');
  if (antes && antes !== v) { antes.classList.remove('on'); antes.pause(); }
}
function gesticular(nome, { em = .6, fazer = null, fim = null } = {}) {
  const g = { nome, em, fazer, fim };
  if (reduz) { cumprir(g); return; }                                 // sem movimento: só o efeito
  const ocupada = gesto && gesto.nome !== 'parada';
  if (!ocupada) return entrar(g);
  if (gesto.nome === nome && !fazer && !fim) return;                 // já está fazendo isso
  if (proximo) cumprir(proximo);
  proximo = g;
  if (emCena === filmes[gesto.nome]) emCena.playbackRate = 2;
}
/* não se repetir: entre as reações que cabem no momento, escolhe a que está há mais tempo sem aparecer */
const menosUsado = (lista, nomeDe = x => x) => [...lista].sort((a, b) => (usado[nomeDe(a)] || 0) - (usado[nomeDe(b)] || 0))[0];
function reagir(lista, opcoes) {
  const livres = lista.filter(n => n !== gesto?.nome && n !== proximo?.nome);
  const n = menosUsado(livres.length ? livres : lista);
  usado[n] = ++conta;
  gesticular(n, opcoes);
}
/* só reage quando o cursor fica: passar por cima sem parar não dispara nada */
function aoPousar(el, lista) {
  let t;
  el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') t = setTimeout(() => typeof lista === 'function' ? lista() : reagir(lista), 160); });
  el.addEventListener('pointerleave', () => clearTimeout(t));
}
Object.entries(filmes).forEach(([nome, v]) => { if (nome !== 'parada') v.addEventListener('ended', () => {
  if (v !== emCena) return;
  const g = gesto; cumprir(g);
  const n = proximo; proximo = null;
  gesto = null;
  if (n) return entrar(n);
  g.fim?.();
  if (!gesto) entrar({ nome: 'parada' });
}); });

/* onde ela aparece: o corpo inteiro (vídeo), o rosto pequeno e as duas espiadas são a mesma cena, desenhada em canvas */
const recortes = [
  { el: document.getElementById('amoraMini'), x: .09, y: .016, l: .78, fundo: '#EFE6F7' },
  ...[...document.querySelectorAll('.espia canvas')].map(el => ({ el, x: 0, y: 0, l: 1, fundo: '#FFF' })),
];
function desenhar(r) {
  const f = emCena || fotoBase, w = f.videoWidth || f.naturalWidth, h = f.videoHeight || f.naturalHeight, c = r.el;
  if (!w) return;
  const x = r.ctx ||= c.getContext('2d'), l = r.l * w;
  x.globalCompositeOperation = 'source-over'; x.fillStyle = r.fundo; x.fillRect(0, 0, c.width, c.height);
  x.globalCompositeOperation = 'multiply'; x.drawImage(f, r.x * w, r.y * h, l, l * c.height / c.width, 0, 0, c.width, c.height);
}
const desenharTodos = () => recortes.forEach(desenhar);
fotoBase.complete ? desenharTodos() : fotoBase.addEventListener('load', desenharTodos);
const aVista = new Set();
const olho = new IntersectionObserver(es => {
  es.forEach(e => { e.isIntersecting ? aVista.add(e.target) : aVista.delete(e.target); });
  if (emCena) aVista.size ? emCena.play().catch(() => {}) : emCena.pause();
});
[posesAmora, ...recortes.map(r => r.el.closest('.espia') || r.el)].forEach(el => olho.observe(el));
gsap.ticker.add(() => {
  if (!emCena || emCena.paused) return;
  if (gesto?.fazer && !gesto.feito && emCena === filmes[gesto.nome] && emCena.currentTime >= gesto.em) cumprir(gesto);
  recortes.forEach(r => { if (aVista.has(r.el.closest('.espia') || r.el)) desenhar(r); });
});
const buscar = nomes => { if (!reduz) nomes.forEach(n => { const v = filmes[n]; if (v.preload !== 'auto') { v.preload = 'auto'; v.load(); } }); };
ScrollTrigger.create({ trigger: '#plataforma', start: 'top bottom+=500', once: true, onEnter: () => buscar(['parada', 'oculos', 'riso', 'olhar']) });
ScrollTrigger.create({ trigger: '#amora', start: 'top bottom+=900', once: true, onEnter: () => buscar(Object.keys(filmes)) });

/* o corpo acompanha o cursor e balança com a rolagem, de leve, com os pés no lugar */
if (!reduz) {
  const corpos = [posesAmora, ...document.querySelectorAll('.espia canvas')].map(el => {
    gsap.set(el, { transformOrigin: '50% 100%' });
    return { el, ref: el.closest('.espia') || el, gira: gsap.quickTo(el, 'rotation', { duration: .9, ease: 'power3.out' }) };
  });
  let mx = null, vento = 0, yAntes = scrollY;
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') mx = e.clientX; }, { passive: true });
  gsap.ticker.add(() => {
    vento += (gsap.utils.clamp(-5, 5, (scrollY - yAntes) * .12) - vento) * .12; yAntes = scrollY;
    corpos.forEach(c => {
      if (!aVista.has(c.ref)) return;
      let d = 0;
      if (mx !== null) { const r = c.ref.getBoundingClientRect(); d = gsap.utils.clamp(-1, 1, (mx - r.left - r.width / 2) / (innerWidth * .5)); }
      const alvo = Math.round((d * 3 + vento) * 20) / 20;
      if (alvo !== c.alvo) c.gira(c.alvo = alvo);
    });
  });
}

/* ── O prontuário que ela preenche (Figma 10A–10G) ── */
const soap = document.querySelector('.soap');
const passos = [...document.querySelectorAll('#passos li')];
const soapEstado = document.getElementById('soapEstado');
const btnAprovar = document.getElementById('soapAprovar');
const fontes = [...document.querySelectorAll('.fontes li')];
const marcas = [...document.querySelectorAll('mark[data-f]')];
const sugs = [...document.querySelectorAll('#sugs li')];
const palavrasSoap = [];
soap.querySelectorAll('.soap__bloco p').forEach(p => {
  const nos = []; const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); while (w.nextNode()) nos.push(w.currentNode);
  nos.forEach(n => { const f = document.createDocumentFragment(); n.data.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) return f.append(t); const s = document.createElement('span'); s.className = 'pal'; s.textContent = t; palavrasSoap.push(s); f.append(s); }); n.replaceWith(f); });
});
function irPasso(i) {
  passos.forEach((li, k) => { li.classList.toggle('feito', k < i); li.classList.toggle('on', k === i); });
  const assinado = i >= 4;
  soapEstado.className = `pill pill--${assinado ? 'ok' : i === 3 ? 'lilas' : 'aten'}`;
  soapEstado.textContent = assinado ? 'Evolução aprovada · assinada' : i === 3 ? 'Condutas em andamento' : 'Rascunho · não assinado';
  btnAprovar.classList.toggle('feito', assinado);
  btnAprovar.textContent = assinado ? 'Aprovada ✓' : 'Aprovar evolução';
}
const mostrar = (els, cl, cada) => els.forEach((el, k) => { el.style.transitionDelay = reduz ? '0s' : `${k * cada}s`; el.classList.toggle('some', !cl); });
/* o que já está pronto no prontuário em cada etapa: 1 fontes · 2 evolução · 3 sugestões */
let cena = -1;
function cenario(n, animado) {
  if (n === cena) return; cena = n;
  mostrar(fontes, n >= 1, animado ? .45 : .04);
  mostrar(palavrasSoap, n >= 2, animado ? .018 : 0);
  soap.classList.toggle('vazio', n < 2);
  mostrar(sugs, n >= 3, animado ? .3 : .04);
}
function riscar(classe) { soap.classList.remove('varre', 'assina'); void soap.offsetWidth; soap.classList.add(classe); }
/* cada etapa faz a mesma coisa na página, mas ao repetir ela usa outro gesto: [gesto, segundo do vídeo em que a página muda] */
const ETAPAS = [
  { com: [['lendo', .85]],                     fazer: () => { cenario(0, true); riscar('varre'); } },                     // toca no tablet: o prontuário acorda
  { com: [['ouvindo', .6]],                    fazer: () => cenario(1, true) },                                           // mão no peito: chegam as frases da conversa
  { com: [['explicando', .7], ['surpresa', 1.1]], fazer: () => { cenario(2, true); autoFontes(); } },                     // abre a mão: a evolução se escreve
  { com: [['pensando', 1.9], ['olhar', .7]],   fazer: () => cenario(3, true) },                                           // tem a ideia: surgem as sugestões
  { com: [['feliz', .45], ['isso', .5]],       fazer: () => { irPasso(4); riscar('assina'); gsap.fromTo(soapEstado, { scale: .8 }, { scale: 1, duration: .6, ease: 'back.out(2.4)' }); } },
];
let passo = 0, sozinha = true;                                        // sozinha: a demonstração anda até quem visita assumir
let iniciada = false;
function etapa(i, fim) {
  iniciada = true;
  passo = i; irPasso(Math.min(i, 3));                              // assinado só quando ela comemora
  cenario(Math.max(i - 1, 0), false);                // o que vem antes já está pronto
  const [nome, em] = menosUsado(ETAPAS[i].com, x => x[0]);
  gesticular(nome, { em, fazer: ETAPAS[i].fazer, fim });
}
function seguir() { if (sozinha && passo < 3) etapa(passo + 1, seguir); }
const assumir = () => { sozinha = false; };
corpoAmora.addEventListener('click', () => { assumir(); etapa((passo + 1) % 5); });
passos.forEach((li, k) => li.addEventListener('click', () => { assumir(); etapa(k); }));
btnAprovar.addEventListener('click', () => { assumir(); etapa(4); });

// cada fonte acende o trecho da evolução que saiu dela (e vice-versa); sem mouse, elas acendem em sequência
function acender(f) {
  fontes.forEach(li => li.classList.toggle('on', li.dataset.f === f));
  marcas.forEach(m => m.classList.toggle('on', m.dataset.f === f));
}
let fonteAuto = null, fi = 0;
function autoFontes() { clearInterval(fonteAuto); fonteAuto = setInterval(() => { acender(String(fi % 3)); fi++; }, 1800); }
[...fontes, ...marcas].forEach(el => {
  el.addEventListener('pointerenter', () => { if (cena < 2) return; clearInterval(fonteAuto); acender(el.dataset.f); });
  aoPousar(el, () => { if (cena >= 2 && (!sozinha || passo >= 3)) reagir(['olhar', 'explicando', 'surpresa', 'ouvindo']); });
  el.addEventListener('pointerleave', () => { if (cena < 2) return; acender(null); autoFontes(); });
});
// sugestões: aceitar acende o trecho no Plano; ignorar apaga
const trechoPlano = [[...palavrasSoap].filter(s => /^TSH/.test(s.textContent)).slice(-1), marcas.filter(m => m.dataset.f === '2')];
sugs.forEach((li, k) => {
  li.querySelector('.sug-ok').addEventListener('click', () => {
    assumir(); li.classList.remove('ignorada'); li.classList.add('aceita'); li.querySelector('.sug-ok').textContent = 'Aceita ✓';
    reagir(['isso', 'riso', 'feliz'], { em: .5, fazer: () => trechoPlano[k].forEach(t => { t.classList.remove('brilha'); void t.offsetWidth; t.classList.add('brilha'); }) });
  });
  li.querySelector('.sug-no').addEventListener('click', () => { assumir(); li.classList.remove('aceita'); li.classList.add('ignorada'); li.querySelector('.sug-ok').textContent = 'Aceitar'; reagir(['ouvindo', 'olhar', 'pensando']); });
});

if (reduz) { cenario(3, false); irPasso(2); passo = 2; autoFontes(); }
else {
  cenario(0, false); irPasso(0);
  ScrollTrigger.create({ trigger: '#mascote', start: 'top 70%', once: true, onEnter: () => { if (sozinha && passo === 0) gesticular('ola', { fim: () => { if (sozinha && passo === 0 && cena === 0) etapa(0, seguir); } }); } });
  // quem já desceu para ler não espera: a evolução se escreve na chegada
  ScrollTrigger.create({ trigger: soap, start: 'top 42%', once: true, onEnter: () => { if (cena < 2 && passo < 2) { passo = 2; irPasso(2); cenario(2, true); autoFontes(); gesticular('explicando', { fim: seguir }); } } });
}

/* ── Ela espia por trás dos cartões: cada lugar tem a sua chegada e as suas reações ── */
const SURGE = {
  pulo:    t => gsap.timeline().to(t, { yPercent: 0, duration: .95, ease: 'back.out(1.3)' }),
  espreita: t => gsap.timeline().to(t, { yPercent: 52, duration: .7, ease: 'power3.out' }).to(t, { yPercent: 0, duration: .8, ease: 'back.out(1.2)' }, '+=.55'),   // primeiro só os olhos
};
function espiar(id, jeito, chegada) {
  const caixa = document.getElementById(id), tela = caixa.querySelector('canvas'), e = { caixa, tela, tl: null };
  if (reduz) return e;
  gsap.set(tela, { yPercent: 104 });
  let vem = false;
  new IntersectionObserver(([x]) => {
    const agora = x.intersectionRatio > .55;
    if (agora === vem) return; vem = agora;
    e.tl?.kill();
    e.tl = vem ? SURGE[jeito](tela) : gsap.timeline().to(tela, { yPercent: 104, duration: .4, ease: 'power2.in' });
    if (vem) reagir(chegada);
  }, { threshold: [0, .55, .6, 1] }).observe(caixa);
  // tocar nela: ri, se esconde e volta
  tela.addEventListener('click', () => {
    if (e.tl?.isActive()) return;
    reagir(['riso', 'surpresa', 'isso']);
    e.tl = gsap.timeline().to(tela, { yPercent: 104, duration: .3, ease: 'power2.in' }).to(tela, { yPercent: 0, duration: .8, ease: 'back.out(1.5)' }, '+=.35');
  });
  return e;
}
/* Plataforma: curiosa com o painel */
espiar('espiaPlat', 'espreita', ['oculos']);
document.querySelectorAll('.kpis li').forEach(li => aoPousar(li, ['olhar', 'oculos', 'riso']));
document.querySelectorAll('#agenda li').forEach(li => li.addEventListener('click', () => reagir(['isso', 'riso', 'oculos'])));
/* Integrações: surpresa com o que chega de fora do consultório */
espiar('espiaInteg', 'pulo', ['surpresa']);
[['explicando', 'olhar', 'riso'], ['ouvindo', 'isso'], ['lendo', 'pensando']].forEach((r, k) => aoPousar(document.querySelectorAll('.integ__card')[k], r));
/* Equipe: reage à validade de cada registro */
espiar('espiaEquipe', 'espreita', ['olhar', 'oculos']);
document.querySelectorAll('.docs li').forEach(li => {
  const p = li.querySelector('.pill');
  aoPousar(li, p.classList.contains('pill--erro') ? ['surpresa'] : p.classList.contains('pill--aten') ? ['pensando', 'olhar'] : ['isso', 'riso', 'ouvindo']);
});
/* Planos: abaixa, passa por trás e surge no cartão apontado; no primeiro, fica ao lado e abre a mão para ele */
const espiaP = espiar('espiaPlanos', 'pulo', ['riso', 'ola']);
const REACAO_PLANO = [['explicando', 'surpresa'], ['ola', 'ouvindo', 'pensando'], ['feliz', 'isso', 'riso']];
let planoAtual = 1;
document.querySelectorAll('.plano').forEach((p, k) => aoPousar(p, () => {
  const alvo = Math.max(k, 1);
  if (reduz || innerWidth <= 960) return;
  if (alvo === planoAtual) return reagir(REACAO_PLANO[k]);
  planoAtual = alvo;
  espiaP.tl?.kill();
  espiaP.tl = gsap.timeline()
    .to(espiaP.tela, { yPercent: 104, duration: .28, ease: 'power2.in' })
    .add(() => { espiaP.caixa.dataset.em = planoAtual; reagir(REACAO_PLANO[k]); })
    .to(espiaP.tela, { yPercent: 0, duration: .7, ease: 'back.out(1.3)' });
}));
/* ninguém mexeu em nada por um tempo: ela puxa assunto, cada vez de um jeito */
if (!reduz) {
  let quieto = performance.now();
  ['pointermove', 'pointerdown', 'keydown', 'scroll'].forEach(t => addEventListener(t, () => { quieto = performance.now(); }, { passive: true }));
  setInterval(() => {
    // a demonstração foi interrompida (alguém pulou pelo menu e voltou): retoma de onde parou
    if (sozinha && passo < 3 && gesto?.nome === 'parada' && (aVista.has(posesAmora) || aVista.has(recortes[0].el))) return iniciada || cena > 0 ? seguir() : etapa(0, seguir);
    if (performance.now() - quieto < 8000 || !aVista.size || document.hidden || gesto?.nome !== 'parada' || (sozinha && passo < 3 && aVista.has(posesAmora))) return;
    quieto = performance.now() + 4000;
    reagir(['olhar', 'ola', 'riso', 'pensando', 'ouvindo']);
  }, 1000);
}

/* Integrações: o treino de hoje (marcar exercícios) */
const treinoBtns = [...document.querySelectorAll('#treino button')];
function progressoTreino() {
  const feitos = treinoBtns.filter(b => b.getAttribute('aria-pressed') === 'true').length;
  document.getElementById('treinoBar').style.width = `${feitos / treinoBtns.length * 100}%`;
}
treinoBtns.forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); progressoTreino();
  const feitos = treinoBtns.filter(x => x.getAttribute('aria-pressed') === 'true').length;
  if (b.getAttribute('aria-pressed') === 'true') feitos === treinoBtns.length ? gesticular('feliz') : reagir(['isso', 'ouvindo', 'riso']);   // ela torce por quem treina
}));
progressoTreino();
const spark = document.querySelector('.spark-line path');
if (spark) {
  const L = spark.getTotalLength();
  gsap.set(spark, { strokeDasharray: L, strokeDashoffset: L });
  ScrollTrigger.create({ trigger: spark, start: 'top 90%', once: true, onEnter: () => gsap.to(spark, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' }) });
}

/* frase longa: as palavras acendem com o scroll; a foto desliza */
const frase = document.getElementById('frase');
frase.innerHTML = frase.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' ');
const palavras = [...frase.querySelectorAll('.w')];
ScrollTrigger.create({ trigger: '.frase', start: 'top 70%', end: 'bottom 70%', scrub: true,
  onUpdate: s => { const n = Math.round(s.progress * palavras.length * 1.15); palavras.forEach((w, k) => w.classList.toggle('on', k < n)); } });
if (!reduz) gsap.fromTo('.frase__img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.frase', start: 'top bottom', end: 'bottom top', scrub: true } });

/* o cuidado continua em casa: cartões que sobem, pássaros, aviso do app e as três autorizações */
if (!reduz) {
  gsap.from('.card', { y: 80, opacity: 0, duration: 1.3, stagger: .14, ease: 'expo.out', scrollTrigger: { trigger: '.cards__grid', start: 'top 82%' } });
  document.querySelectorAll('.card > img, .card__foto > img').forEach(img =>
    gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: img.closest('.card'), start: 'top bottom', end: 'bottom top', scrub: 1 } }));
}
document.querySelectorAll('.passaros path').forEach((p, k) => {
  const x0 = 40 + k * 46, y0 = 40 + (k % 3) * 22;
  gsap.set(p, { x: x0, y: y0, scale: .8 + (k % 2) * .25, transformOrigin: '12px 6px' });
  if (reduz) return;
  gsap.to(p, { x: x0 + 260, y: y0 - 50 - k * 6, duration: 16 + k * 2, ease: 'none', repeat: -1, delay: -k * 3 });
  gsap.to(p, { scaleY: .3, duration: .35 + k * .04, yoyo: true, repeat: -1, ease: 'sine.inOut' });
});
const aviso = document.getElementById('aviso');
if (!reduz) {
  gsap.set(aviso, { yPercent: -160 });
  const avisar = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.8 })
    .to(aviso, { yPercent: 0, duration: .9, ease: 'expo.out' })
    .to(aviso, { yPercent: -160, duration: .7, ease: 'power3.inOut' }, '+=3.2');
  ScrollTrigger.create({ trigger: '.card--meio', start: 'top 70%', end: 'bottom top', onToggle: s => s.isActive ? avisar.play() : avisar.pause() });
}
const autorizacoes = [...document.querySelectorAll('#toggles button')];
const ligar = (b, v) => b.setAttribute('aria-checked', String(v));
let mexeu = false;   // quem visita manda: depois do primeiro clique, a demonstração para
autorizacoes.forEach(b => b.addEventListener('click', () => { mexeu = true; ligar(b, b.getAttribute('aria-checked') !== 'true'); }));
ScrollTrigger.create({ trigger: '#toggles', start: 'top 85%', once: true,
  onEnter: () => autorizacoes.forEach((b, k) => setTimeout(() => { if (!mexeu) ligar(b, true); }, 500 + k * 650)) });

/* perfis: o batimento dourado atravessa o símbolo; passar o mouse num perfil dispara o pulso */
const pulso = document.querySelector('#pulso .pulso__luz');
const comp = pulso.getTotalLength();
gsap.set(pulso, { strokeDasharray: `140 ${comp}`, strokeDashoffset: 140 });
function bater() {
  gsap.fromTo(pulso, { strokeDashoffset: 140 }, { strokeDashoffset: -comp, duration: 2.2, ease: 'power1.inOut' });
  gsap.fromTo('.perfis__simbolo', { scale: 1 }, { scale: 1.06, duration: .18, yoyo: true, repeat: 1, delay: .85, ease: 'power2.out' });
}
ScrollTrigger.create({ trigger: '.perfis', start: 'top 60%', once: true, onEnter: () => { bater(); setInterval(bater, 4000); } });
document.querySelectorAll('.perfil').forEach(p => p.addEventListener('pointerenter', bater));
if (!reduz) gsap.to('.perfis__simbolo', { rotate: 6, y: -10, ease: 'none', scrollTrigger: { trigger: '.perfis', start: 'top bottom', end: 'bottom top', scrub: true } });

/* nav: o link da seção visível ganha o traço dourado */
document.querySelectorAll('.nav__links a').forEach(a => {
  const alvo = document.querySelector(a.getAttribute('href'));
  if (alvo) ScrollTrigger.create({ trigger: alvo, start: 'top 50%', end: 'bottom 50%', onToggle: s => a.classList.toggle('on', s.isActive) });
});

/* formulário (sem envio real nesta versão) */
const form = document.getElementById('form');
form.addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll('input, select').forEach(i => { const v = i.checkValidity() && i.value.trim(); i.classList.toggle('erro', !v); if (!v) ok = false; });
  if (!ok) { gsap.fromTo(form, { x: -6 }, { x: 0, duration: .5, ease: 'elastic.out(1, .3)' }); return; }
  document.getElementById('formOk').hidden = false;
  form.querySelector('.vidro__btn').disabled = true;
});

window.pv = { gesticular, reagir, etapa, cenario, varrer, pulsoAmora, ciclo, avancarAgenda, irPasso, acender, bater };
