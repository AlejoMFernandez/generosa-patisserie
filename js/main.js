// Generosa Pâtisserie · demo

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const H = document.documentElement;
const celu = () => innerWidth < 900;
const NS = 'http://www.w3.org/2000/svg';
const pesos = v => '$ ' + Number(v).toLocaleString('es-AR');
let kit = null;
const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- 1. medallón de laureles ---------- */
const HOJA = 'M0,0 C3.5,-4.6 10,-5.2 15,0 C10,5.2 3.5,4.6 0,0Z';
function laurel(svg) {
  const [rx, ry, n, esc = 1, a1 = 262] = svg.dataset.laurel.split(',').map(Number);
  const g = document.createElementNS(NS, 'g');
  const a0 = 98; let i = 0;
  [-1, 1].forEach(lado => {
    const pts = [];
    for (let k = 0; k <= 40; k++) {
      const a = (a0 + (a1 - a0) * k / 40) * Math.PI / 180;
      pts.push([lado * rx * Math.cos(a) * -1, ry * Math.sin(a)]);
    }
    const tallo = document.createElementNS(NS, 'path');
    tallo.setAttribute('d', 'M' + pts.map(p => p.map(v => v.toFixed(2)).join(',')).join(' L'));
    tallo.setAttribute('class', 'tallo');
    g.appendChild(tallo);
    requestAnimationFrame(() => { try { tallo.style.setProperty('--len', tallo.getTotalLength()); } catch (e) {} });
    for (let k = 0; k < n; k++) {
      const t = (k + .5) / n;
      const a = (a0 + (a1 - a0) * t) * Math.PI / 180;
      const x = lado * rx * Math.cos(a) * -1, y = ry * Math.sin(a);
      const ang = Math.atan2(ry * Math.cos(a), lado * rx * Math.sin(a)) * 180 / Math.PI;
      const fuera = k % 2 ? 1 : -1, tam = (1.05 - t * .38) * esc;
      [fuera * 38 * lado, -fuera * 38 * lado].forEach((off, j) => {
        if (j === 1 && k % 3 === 2) return;
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('d', HOJA); p.setAttribute('class', 'hj');
        const tr = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${(ang + off).toFixed(1)}deg) scale(${tam.toFixed(2)})`;
        p.style.setProperty('--t', tr); p.style.transform = tr; p.style.setProperty('--i', i++);
        g.appendChild(p);
      });
    }
  });
  svg.insertBefore(g, svg.firstChild);
}
$$('svg[data-laurel]').forEach(laurel);

function brillar(el) { if (!el) return; el.classList.remove('brilla'); void el.offsetWidth; el.classList.add('brilla'); }

/* ---------- 2. intro → la lupa ---------- */
function abrir() { H.classList.add('listo'); setTimeout(() => H.classList.remove('con-intro'), 50); }
const intro = $('.intro');
$$('.ln').forEach((l, i) => l.style.setProperty('--d', i));
if (H.classList.contains('con-intro') && intro) {
  scrollTo(0, 0);
  $$('.intro-nombre span').forEach((s, i) => s.style.setProperty('--i', i));
  const fuentes = document.fonts ? document.fonts.ready : Promise.resolve();
  const foto = new Promise(r => {
    const img = $('.lente-pista img[src]');
    if (!img || img.complete) return r();
    img.addEventListener('load', r, { once: true }); img.addEventListener('error', r, { once: true });
    setTimeout(r, 2200);
  });
  Promise.race([fuentes, new Promise(r => setTimeout(r, 900))]).then(() => {
    intro.classList.add('corre');
    Promise.all([new Promise(r => setTimeout(r, celu() ? 1250 : 1650)), foto]).then(volar);
  });
  function volar() {
    const med = $('.intro-med'), destino = $('.lente');
    const a = med.getBoundingClientRect(), b = destino.getBoundingClientRect();
    const ow = a.width * (96 / 140), oh = a.height * (128 / 168);
    const dx = (b.left + b.width / 2) - (a.left + a.width / 2), dy = (b.top + b.height / 2) - (a.top + a.height / 2);
    intro.classList.add('sale');
    med.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx}px,${dy}px) scale(${b.width / ow},${b.height / oh})`, opacity: 0 }],
      { duration: 650, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'forwards' });
    setTimeout(() => { abrir(); brillar($('.lente .destello')); }, 380);
    setTimeout(() => intro.remove(), 700);
  }
} else { abrir(); intro && intro.remove(); }

addEventListener('scroll', () => $('.top').classList.toggle('baja', scrollY > 20), { passive: true });

/* entradas al hacer scroll */
const vio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visto'); $$('.destello', e.target).forEach(brillar); vio.unobserve(e.target); } }), { threshold: .18 });
$$('.rv, .platos').forEach(el => vio.observe(el));

/* ---------- 3. la vitrina con lupa ---------- */
const PIEZAS = [
  { id: 'generosa', cat: 'Petit gâteau', n: 'Generosa', d: 'Brownie, avellanas caramelizadas y mousse de chocolate.', p: 18500 },
  { id: 'lemoncello', cat: 'Petit gâteau', n: 'Lemoncello', d: 'Dacquoise de avellanas, gianduja y mousseline de limón.', p: 18500 },
  { id: 'citron', cat: 'Tartelette', n: 'Citron', d: 'Masa sucrée, crema de almendras y crema de limón.', p: 13000 },
  { id: 'cheesecake-choco', cat: 'Petit gâteau', n: 'Cheesecake de chocolate', d: 'Cheesecake de chocolate con confitura de naranjas.', p: 16000 },
  { id: 'macarons', cat: 'Macarons', n: 'Macarons', d: 'Frambuesa, vainilla, limón y chocolate.', p: 5000 },
  { id: 'cheesecake', cat: 'Petit gâteau', n: 'Cheesecake', d: 'Base de masa sucrée con confitura de frambuesas.', p: 14500 },
  { id: 'kouign-amann', cat: 'Viennoiserie · fin de semana', n: 'Kouign-amann', d: 'Masa laminada de Bretaña con azúcar caramelizada.', p: 4500 },
  { id: 'caramel-crumble', cat: 'Tartelette', n: 'Caramel crumble', d: 'Masa sucrée, praliné, caramelo salado y crumble.', p: 13000 },
  { id: 'madeleines', cat: 'Madeleines', n: 'Madeleine trío', d: 'Vainilla, limón y chocolate rocher.', p: 7500 },
];
const N = PIEZAS.length, COPIAS = 3;
const joya = $('.joya'), pista = $('.pista'), lp = $('.lente-pista'), ficha = $('.ficha');
const piezaHTML = (pz, xl, c, k) => {
  const ya = !xl || (c === 1 && k === 0), src = `img/p-${pz.id}${xl ? '-xl' : ''}.webp`;
  return `<button class="pieza" type="button" tabindex="-1" data-id="${pz.id}" aria-label="${pz.n}"><i><img ${ya ? `src="${src}"` : `data-src="${src}"`} width="${xl ? 820 : 320}" height="${xl ? 820 : 320}" alt="" draggable="false" decoding="async"${xl && ya ? ' fetchpriority="high"' : ''}${xl ? '' : ' loading="lazy"'} data-kit-ph="no"></i></button>`;
};
for (let c = 0; c < COPIAS; c++) PIEZAS.forEach((pz, k) => { pista.insertAdjacentHTML('beforeend', piezaHTML(pz, false, c, k)); lp.insertAdjacentHTML('beforeend', piezaHTML(pz, true, c, k)); });
const bPiezas = $$('.pieza', pista), lPiezas = $$('.pieza', lp);
const cargarResto = () => $$('img[data-src]').forEach(im => { im.src = im.dataset.src; im.removeAttribute('data-src'); });
addEventListener('load', () => setTimeout(cargarResto, 2600));
addEventListener('scroll', cargarResto, { once: true, passive: true });

let D, pw, ph, paso, M, R, cx, x = 0, idx = N;
function medir() {
  const vh = innerHeight, vw = innerWidth;
  D = celu() ? Math.min(vw * .78, vh * (vh < 780 ? .34 : .38), 360) : Math.min(vw * .34, vh * (vh < 760 ? .38 : .44), 450);
  D = Math.round(Math.max(240, D));
  pw = Math.round(D * (celu() ? .3 : .33)); ph = Math.round(pw * 1.27);
  paso = Math.round(pw * (celu() ? 1.36 : 1.5));
  R = D * .86 / 2; M = (R * 2 * .82) / ph;
  joya.style.setProperty('--D', D + 'px'); joya.style.setProperty('--pw', pw + 'px');
  joya.style.setProperty('--ph', ph + 'px'); joya.style.setProperty('--paso', paso + 'px');
  lp.style.setProperty('--M', M.toFixed(3));
  bPiezas.forEach((b, i) => { b.style.left = (i * paso) + 'px'; });
  lPiezas.forEach((b, i) => {
    b.style.left = (i * paso * M) + 'px'; b.style.width = (paso * M) + 'px';
    const ii = b.querySelector('i'); ii.style.width = (pw * M) + 'px'; ii.style.height = (ph * M) + 'px';
  });
  lp.style.height = (ph * M) + 'px'; lp.style.top = (R - ph * M / 2) + 'px';
  cx = joya.clientWidth / 2; x = destinoX(idx); pintar();
}
const destinoX = i => cx - (i * paso + paso / 2);
function pintar() {
  pista.style.transform = `translate3d(${x}px,0,0)`;
  lp.style.transform = `translate3d(${R + (x - cx) * M}px,0,0)`;
}
const centrado = () => Math.round((cx - x - paso / 2) / paso);
let anim = null;
function ir(i, dur = 620) {
  idx = i; const x0 = x, x1 = destinoX(i), t0 = performance.now();
  cancelAnimationFrame(anim);
  const step = t => {
    const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    x = x0 + (x1 - x0) * e; pintar(); vigilar();
    if (k < 1) anim = requestAnimationFrame(step); else normalizar();
  };
  anim = requestAnimationFrame(step);
}
function normalizar() { if (idx < N || idx >= 2 * N) { idx = ((idx % N) + N) % N + N; x = destinoX(idx); pintar(); } }
let mostrado = -1;
function vigilar() {
  const c = ((centrado() % N) + N) % N;
  if (c === mostrado) return;
  mostrado = c; const pz = PIEZAS[c];
  $('.aro-nombre').textContent = pz.n.toUpperCase();
  $('.aro-precio').textContent = pesos(pz.p);
  $('.ficha-cat').textContent = pz.cat;
  $('.ficha-nombre').textContent = pz.n;
  $('.ficha-desc').textContent = pz.d;
  $('.ficha-precio').textContent = pesos(pz.p);
  $('.mas').setAttribute('aria-label', `Sumar ${pz.n} a tu caja`);
  pintarCant();
  ficha.classList.remove('cambia'); void ficha.offsetWidth; ficha.classList.add('cambia');
  brillar($('.lente .destello'));
}
let arr = null;
joya.addEventListener('pointerdown', e => {
  if (e.button !== 0 || e.target.closest('.joya-flecha')) return;
  tocar(); cancelAnimationFrame(anim);
  arr = { x0: e.clientX, y0: e.clientY, xi: x, t: performance.now(), v: 0, lx: e.clientX, mov: false, id: e.pointerId, dir: null };
});
addEventListener('pointermove', e => {
  if (!arr || e.pointerId !== arr.id) return;
  const dx = e.clientX - arr.x0, dy = e.clientY - arr.y0;
  if (!arr.dir) {
    if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
    arr.dir = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    if (arr.dir === 'x') { joya.classList.add('arrastra'); try { joya.setPointerCapture(e.pointerId); } catch (_) {} }
  }
  if (arr.dir !== 'x') return;
  e.preventDefault(); arr.mov = true;
  const t = performance.now(); arr.v = (e.clientX - arr.lx) / Math.max(1, t - arr.t); arr.t = t; arr.lx = e.clientX;
  x = arr.xi + dx; pintar(); vigilar();
}, { passive: false });
addEventListener('pointerup', e => {
  if (!arr || e.pointerId !== arr.id) return;
  joya.classList.remove('arrastra');
  if (arr.mov) { x += arr.v * 180; ir(centrado(), 520); }
  else if (arr.dir !== 'y') {
    const p = document.elementFromPoint(e.clientX, e.clientY), b = p && p.closest('.pista .pieza');
    if (b) ir(bPiezas.indexOf(b));
  }
  arr = null;
});
addEventListener('pointercancel', () => { if (arr) { joya.classList.remove('arrastra'); ir(centrado()); arr = null; } });
$('.joya-flecha--ant').addEventListener('click', () => { tocar(); normalizar(); ir(idx - 1); });
$('.joya-flecha--sig').addEventListener('click', () => { tocar(); normalizar(); ir(idx + 1); });
joya.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') { tocar(); normalizar(); ir(idx - 1); }
  if (e.key === 'ArrowRight') { tocar(); normalizar(); ir(idx + 1); }
});
let auto = null, tocada = false;
function tocar() { if (tocada) return; tocada = true; clearInterval(auto); cargarResto(); }
function arrancarAuto() { if (quieto() || /quieto/.test(location.search)) return; auto = setInterval(() => { if (!tocada && !document.hidden) { normalizar(); ir(idx + 1, 900); } }, 3400); }
medir(); vigilar();
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { medir(); $$('.pliego').forEach(el => el.querySelector('.secc-nav') && paginar(el)); }, 120); });
new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting && !auto && !tocada) arrancarAuto(); }), { threshold: .4 }).observe(joya);

/* el + de la ficha suma a la caja del kit */
function cantDe(id) { return kit ? kit.carrito.lineas.filter(l => l.id === id).reduce((a, l) => a + l.cant, 0) : 0; }
function pintarCant() {
  const pz = PIEZAS[mostrado]; if (!pz) return;
  const n = cantDe(pz.id), b = $('.mas-n'); b.textContent = n; b.hidden = !n;
}
$('.mas').addEventListener('click', e => {
  tocar(); if (!kit) return;
  kit.carrito.agregar(PIEZAS[mostrado].id, 1, { origen: e.currentTarget });
  const b = $('.mas-n'); b.hidden = false;
  b.animate([{ transform: 'scale(.4)' }, { transform: 'scale(1.15)' }, { transform: 'none' }], { duration: 380, easing: 'ease-out' });
});

/* en el celu, el carrito flotante no tapa la vitrina */
{
  const vis = new Map();
  const io = new IntersectionObserver(es => { es.forEach(en => vis.set(en.target, en.isIntersecting)); H.classList.toggle('en-hero', celu() && [...vis.values()].some(Boolean)); }, { threshold: .25 });
  io.observe($('.vitrine')); io.observe($('.hist'));
}

/* ---------- 4. de Paris à Devoto ---------- */
{
  const hs = $('.hist'), fotos = $$('.hist-fotos img'), pasos = $$('.hist-paso'), ind = $$('.hist-indice li'), barra = $('.hist-barra');
  let actual = 0, pend = false;
  const set = n => {
    if (n === actual) return;
    const prev = actual;
    fotos.forEach((f, i) => { f.classList.toggle('sale', i === prev); f.classList.toggle('activa', i === n); });
    setTimeout(() => { if (actual !== prev) fotos[prev].classList.remove('sale'); }, 950);
    pasos.forEach((p, i) => p.classList.toggle('activo', i === n));
    ind.forEach((p, i) => p.classList.toggle('activo', i === n));
    actual = n; brillar($('.hist-fotos .destello'));
  };
  const leer = () => {
    pend = false;
    const r = hs.getBoundingClientRect(), total = hs.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / total));
    barra.style.setProperty('--p', p.toFixed(3));
    set(Math.min(3, Math.floor(p * 4 * .999)));
  };
  addEventListener('scroll', () => { if (!pend) { pend = true; requestAnimationFrame(leer); } }, { passive: true });
  leer();
}

/* ---------- 5. arrastre con el mouse en filas deslizables ---------- */
$$('[data-arrastre]').forEach(el => {
  let d = null;
  el.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || el.scrollWidth <= el.clientWidth) return;
    d = { x: e.clientX, s: el.scrollLeft, mov: false };
  });
  addEventListener('pointermove', e => {
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.mov && Math.abs(dx) > 5) { d.mov = true; el.classList.add('arrastra'); }
    if (d.mov) { e.preventDefault(); el.scrollLeft = d.s - dx; }
  });
  addEventListener('pointerup', () => {
    if (!d) return;
    if (d.mov) {
      el.classList.remove('arrastra');
      const kids = [...el.children], cerca = kids.reduce((m, k) => Math.abs(k.offsetLeft - el.scrollLeft - parseFloat(getComputedStyle(el).paddingLeft)) < Math.abs(m.offsetLeft - el.scrollLeft - parseFloat(getComputedStyle(el).paddingLeft)) ? k : m, kids[0]);
      el.scrollTo({ left: cerca.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: 'smooth' });
    }
    d = null;
  });
  el.addEventListener('click', e => { if (el.classList.contains('arrastra')) e.preventDefault(); }, true);
});
$$('[data-tira]').forEach(b => b.addEventListener('click', () => {
  const t = $('.tira'), w = t.querySelector('.tf').offsetWidth + 24;
  t.scrollBy({ left: w * Number(b.dataset.tira), behavior: 'smooth' });
}));

/* ---------- 6. popup de encargo ---------- */
let scrollGuardado = 0;
function bloquear(on) {
  if (on) { scrollGuardado = scrollY; document.body.style.cssText = `position:fixed;top:-${scrollGuardado}px;left:0;right:0`; }
  else { document.body.style.cssText = ''; H.style.scrollBehavior = 'auto'; scrollTo(0, scrollGuardado); H.style.scrollBehavior = ''; }
}
const pop = $('#pop-encargo');
function abrirEncargo() { pop.hidden = false; H.classList.add('pop-abierto'); bloquear(true); setTimeout(() => $('.pop-x', pop).focus(), 50); }
function cerrarEncargo() { if (pop.hidden) return; pop.hidden = true; H.classList.remove('pop-abierto'); bloquear(false); }
$$('[data-abrir="encargo"]').forEach(b => b.addEventListener('click', abrirEncargo));
$$('[data-cerrar]', pop).forEach(b => b.addEventListener('click', cerrarEncargo));
addEventListener('keydown', e => { if (e.key === 'Escape') cerrarEncargo(); });

/* ---------- 7. la carta: pliegos, secciones y foto del plato ---------- */
const LLEVAR = new Set(['viennoiserie', 'petits-gateaux', 'tartelettes', 'macarons', 'madeleines', 'cookies', 'encargos']);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function template(p, ctx) {
  const precio = ctx.money(p.precio) ?? `<span class="kit-price--na">${p.precio == null && LLEVAR.has(p.categoria) ? 'A confirmar' : 'Consultar'}</span>`;
  const foto = p.foto ? ctx.asset(p.foto) : '';
  return `${foto ? `<img class="it-mini" src="${esc(foto)}" width="52" height="52" alt="" loading="lazy">` : '<span class="it-sinfoto"></span>'}
    <div class="it-txt"><div class="it-fila"><h4 class="it-n">${esc(p.nombre)}${foto ? '<i class="it-punto" aria-hidden="true"></i>' : ''}</h4><span class="it-puntos" aria-hidden="true"></span><span class="it-p">${precio}</span></div>
    ${p.descripcion ? `<p class="it-d">${esc(p.descripcion)}</p>` : ''}</div>
    <div class="it-lado">${LLEVAR.has(p.categoria) ? `<div data-kit-qty="${esc(p.id)}"></div>` : ''}</div>`;
}
function vestirCarta(el, cats) {
  $$('.kit-carta__panel', el).forEach(panel => {
    const id = panel.querySelector('.kit-item')?.dataset.cat; const c = cats.find(x => x.id === id);
    if (!c || panel.querySelector('.seccion-cab')) return;
    panel.insertAdjacentHTML('afterbegin', `<header class="seccion-cab"><h3>${esc(c.nombre)}</h3>${c.bajada ? `<p>${esc(c.bajada)}</p>` : ''}</header>`);
    $$('.kit-item', panel).forEach(it => { if (it.dataset.photo) it.dataset.foto = '1'; });
  });
  if (!el.querySelector('.secc-nav')) {
    el.insertAdjacentHTML('beforeend', `<div class="secc-nav"><button type="button" data-secc="-1"><span aria-hidden="true">←</span> Anterior</button><span class="secc-pag"></span><button type="button" data-secc="1">Siguiente <span aria-hidden="true">→</span></button></div>`);
    $$('[data-secc]', el).forEach(b => b.addEventListener('click', () => pasar(el, Number(b.dataset.secc))));
  }
  paginar(el);
}
/* cada sección se muestra en hojas de alto fijo: los platos se reparten según lo que entra en la hoja */
function estadoCarta(el) {
  const tabs = $$('.kit-tab', el), i = Math.max(0, tabs.findIndex(t => t.classList.contains('is-on')));
  const panel = $$('.kit-carta__panel', el).find(p => !p.hidden) || $('.kit-carta__panel', el);
  const items = panel ? $$('.kit-item', panel) : [];
  return { tabs, i, panel, items };
}
function armarHojas(el, st) {
  st.items.forEach(it => it.classList.remove('fuera'));
  if (!st.panel || el.hidden) return [st.items];
  const cab = st.panel.querySelector('.seccion-cab');
  const tabsH = $('.kit-tabs', el)?.offsetHeight || 0, navH = $('.secc-nav', el)?.offsetHeight || 0;
  const disponible = el.clientHeight - tabsH - navH - (cab ? cab.offsetHeight + 18 : 0) - 16;
  const cols = getComputedStyle(st.panel).gridTemplateColumns.split(' ').length;
  const hojas = []; let hoja = [], usado = 0;
  for (let k = 0; k < st.items.length; k += cols) {
    const fila = st.items.slice(k, k + cols), alto = Math.max(...fila.map(f => f.offsetHeight));
    if (hoja.length && usado + alto > disponible) { hojas.push(hoja); hoja = []; usado = 0; }
    hoja.push(...fila); usado += alto;
  }
  if (hoja.length) hojas.push(hoja);
  return hojas;
}
function paginar(el) {
  const st = estadoCarta(el), hojas = armarHojas(el, st);
  el._pag = Math.min(el._pag || 0, hojas.length - 1);
  st.items.forEach(it => it.classList.toggle('fuera', !hojas[el._pag].includes(it)));
  el._hojas = hojas.length;
  const [ant, sig] = $$('[data-secc]', el);
  if (ant) ant.disabled = st.i <= 0 && el._pag <= 0;
  if (sig) sig.disabled = st.i >= st.tabs.length - 1 && el._pag >= hojas.length - 1;
  const pag = $('.secc-pag', el); if (pag) pag.textContent = hojas.length > 1 ? `${el._pag + 1} / ${hojas.length}` : '';
}
function pasar(el, dir) {
  const st = estadoCarta(el), pag = el._pag || 0;
  if (dir > 0 && pag < (el._hojas || 1) - 1) el._pag = pag + 1;
  else if (dir < 0 && pag > 0) el._pag = pag - 1;
  else {
    const n = st.tabs[st.i + dir]; if (!n) return;
    n.click(); el._pag = dir > 0 ? 0 : 99;
  }
  setTimeout(() => { paginar(el); const h = el.closest('.hoja'); if (h.getBoundingClientRect().top < 0) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 0);
}
document.addEventListener('click', e => {
  const t = e.target.closest('.pliego .kit-tab'); if (!t || !e.isTrusted) return;
  const el = t.closest('.pliego'); el._pag = 0;
  setTimeout(() => vestirCarta(el, kit?.config?.carta?.categorias || []), 0);
});
function irPliego(id) {
  $$('.pliego-tab').forEach(b => { const on = b.dataset.pliego === id; b.classList.toggle('activo', on); b.setAttribute('aria-selected', on); });
  $$('.pliego').forEach(p => { const on = p.id === 'pl-' + id; p.hidden = !on; p.classList.toggle('activo', on); });
  const primero = $(`#pl-${id} .kit-item[data-photo]`);
  if (primero) mostrarFoto(primero);
  else { fotoActual = 'img/h-mesa-s.webp'; hf.src = fotoActual; hfn.textContent = 'Votre table'; }
  const el = $('#pl-' + id); if (el && el.querySelector('.secc-nav')) paginar(el);
}
$$('.pliego-tab').forEach(b => b.addEventListener('click', () => irPliego(b.dataset.pliego)));
$$('a[data-pliego]').forEach(a => a.addEventListener('click', () => irPliego(a.dataset.pliego)));
const hf = $('.hf-plato img'), hfn = $('.hf-nombre');
let fotoActual = '';
function mostrarFoto(it) {
  const src = it.dataset.photo; if (!src || src === fotoActual) return;
  fotoActual = src; hf.style.opacity = 0;
  const im = new Image(); im.onload = () => { hf.src = src; hf.style.opacity = 1; brillar($('.hf-plato .destello')); }; im.src = src;
  hfn.textContent = it.querySelector('.it-n')?.textContent || '';
}
$('.hoja-carta').addEventListener('pointerover', e => { const it = e.target.closest('.kit-item[data-photo]'); if (it && e.pointerType === 'mouse') mostrarFoto(it); });

/* ---------- 8. abierto / cerrado ---------- */
function pintarEstado() {
  if (!kit) return;
  const e = kit.abierto(), corto = $('[data-estado]'), largo = $('[data-estado-largo]');
  const txt = e.abierto ? `Abierto ahora · hasta las ${e.cierra}\u00a0hs` : e.abre ? `Cerrado ahora · abre hoy a las ${e.abre}\u00a0hs` : 'Cerrado ahora · martes a domingo de 9:00 a 20:00\u00a0hs';
  if (corto) corto.textContent = txt;
  if (largo) largo.textContent = txt;
}

/* ---------- 9. el kit ---------- */
try {
  const { initKit } = await import('../kit/kit.js?v=1');
  kit = await initKit({
    config: 'cliente.json',
    carta: { template, itemClass: 'it', numerar: false },
    carrito: { label: 'Tu caja Generosa', icono: '<svg viewBox="0 0 24 24"><path d="M4 9h16v11H4zM3 5h18v4H3zM12 5v15"/></svg>' },
    imagenes: { lqip: 'img/lqip.json' },
    badge: true,
  });
  window.kit = kit;
  document.addEventListener('kit:carta', e => vestirCarta(e.detail.el, e.detail.categorias || kit.config?.carta?.categorias || []));
  $$('.pliego').forEach(el => vestirCarta(el, kit.config?.carta?.categorias || []));
  const primero = $('#pl-desayuno .kit-item[data-photo]'); if (primero) mostrarFoto(primero);
  const caja = $('.top-link--der');
  const pintarCaja = () => {
    const n = kit.carrito.lineas.reduce((a, l) => a + l.cant, 0);
    caja.querySelector('span').textContent = n ? `Tu caja · ${n}` : 'Encargar';
    caja.dataset.caja = n ? '1' : '';
  };
  caja.addEventListener('click', e => { if (caja.dataset.caja) { e.stopImmediatePropagation(); kit.carrito.abrir(); } }, true);
  document.addEventListener('kit:carrito', () => { pintarCant(); pintarCaja(); });
  pintarCaja();
  new IntersectionObserver(es => es.forEach(en => H.classList.toggle('en-pie', en.isIntersecting)), { threshold: .05 }).observe($('.pie'));
  new IntersectionObserver(es => es.forEach(en => H.classList.toggle('en-carta', en.isIntersecting)), { threshold: .3 }).observe($('.hoja'));
  pintarCant(); pintarEstado(); setInterval(pintarEstado, 60000);
} catch (err) { console.error('[generosa] kit', err); }
