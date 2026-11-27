/* SOLÈNE — Fine Diamonds · scroll experience */
(() => {
'use strict';
gsap.registerPlugin(ScrollTrigger);
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const isM = () => innerWidth <= 860;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
history.scrollRestoration = 'manual';
scrollTo(0, 0);

/* ---------- smooth scroll ---------- */
const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, smoothWheel: !reduce });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop();

/* ---------- products ---------- */
const P = {
  solitaire: { n: 'Solitaire Grace', d: '2.01 ct round brilliant · Platinum', c: 'rings', img: 'p-solitaire', p: 2850000, t: 'Icon' },
  halo:      { n: 'Halo Lumière', d: '1.50 ct cushion · micro-pavé halo', c: 'rings', img: 'p-halo', p: 1940000, t: 'Bestseller' },
  emerald:   { n: 'Émeraude Étoile', d: '3.02 ct emerald cut · baguettes', c: 'rings', img: 'p-emerald', p: 4200000, t: 'Rare' },
  trilogy:   { n: 'Oval Trilogy', d: '1.80 ct oval · pear side stones', c: 'rings', img: 'p-trilogy', p: 2350000 },
  bands:     { n: 'Eternity Duo', d: '2 × 1.60 ct tw · Platinum', c: 'rings', img: 'p-bands', p: 890000, t: 'Wedding' },
  pear:      { n: 'Pear Drop Earrings', d: '2.40 ct tw · 18k white gold', c: 'earrings', img: 'p-pear', p: 1320000, t: 'Bestseller' },
  studs:     { n: 'Solitaire Studs', d: '1.00 ct tw · four-prong', c: 'earrings', img: 'p-studs', p: 610000 },
  tennis:    { n: 'Riviera Tennis Bracelet', d: '5.20 ct tw · 18k white gold', c: 'bracelets', img: 'p-tennis', p: 1450000 },
  pendant:   { n: 'Classic Pear Pendant', d: '0.70 ct pear · fine chain', c: 'necklaces', img: 'p-pendant', p: 295000, t: 'Gift' },
  pearhalo:  { n: 'Pear Halo Pendant', d: '2.10 ct pear · diamond chain', c: 'necklaces', img: 'p-pearhalo', p: 1180000, t: 'New' },
  riviere:   { n: 'Graduated Rivière', d: '12.0 ct tw · 18k white gold', c: 'necklaces', img: 'p-riviere', p: 6900000, t: 'High jewellery' },
  collar:    { n: 'Cascade Collar', d: '38.6 ct tw · 312 diamonds', c: 'necklaces', img: 'p-collar', p: 18500000 }
};
const fmt = n => 'Rs. ' + n.toLocaleString('en-PK');
const heart = '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/></svg>';
const card = id => { const p = P[id]; return `
<article class="card" data-c="${p.c}" data-id="${id}">
  <div class="card__img">${p.t ? `<span class="tag">${p.t}</span>` : ''}<button class="fav" aria-label="Wishlist ${p.n}">${heart}</button>
    <img src="assets/img/${p.img}.webp" alt="${p.n}" loading="lazy"><div class="quick"><button data-add="${id}">Add to bag</button></div></div>
  <div class="card__b"><div><h4>${p.n}</h4><p>${p.d}</p></div><span class="pr">${fmt(p.p)}</span></div>
</article>`; };
$('#grid').innerHTML = ['solitaire', 'pear', 'halo', 'tennis', 'pendant', 'studs', 'trilogy', 'riviere'].map(card).join('');
$('#neckGrid').innerHTML = ['riviere', 'pearhalo', 'pendant'].map(card).join('');
$('#ringsTrack').innerHTML = ['solitaire', 'halo', 'emerald', 'trilogy', 'bands'].map((id, i) => { const p = P[id]; return `
<article class="rcard" data-id="${id}">
  <div class="rcard__img"><span class="rcard__n">0${i + 1}</span><img src="assets/img/${p.img}.webp" alt="${p.n}" loading="lazy"><button class="rcard__add" data-add="${id}">Add to bag</button></div>
  <div class="rcard__b"><div><h4>${p.n}</h4><p>${p.d}</p></div><span class="rcard__pr">${fmt(p.p)}</span></div>
</article>`; }).join('');
$('#marq').innerHTML = Array(2).fill(`<span>Rings <svg viewBox="0 0 24 24"><path d="M7 3h10l5 6-10 12L2 9z"/></svg> <em>Necklaces</em> <svg viewBox="0 0 24 24"><path d="M7 3h10l5 6-10 12L2 9z"/></svg> Earrings <svg viewBox="0 0 24 24"><path d="M7 3h10l5 6-10 12L2 9z"/></svg> <em>Bracelets</em> <svg viewBox="0 0 24 24"><path d="M7 3h10l5 6-10 12L2 9z"/></svg> Bespoke <svg viewBox="0 0 24 24"><path d="M7 3h10l5 6-10 12L2 9z"/></svg></span>`).join('');

/* ---------- bag / wishlist / toast ---------- */
const bag = []; let wish = 0;
function addToBag(id) {
  const p = P[id]; if (!p) return;
  const ex = bag.find(b => b.id === id); ex ? ex.q++ : bag.push({ id, q: 1 });
  renderBag(); toast(`${p.n} added to your bag`);
  gsap.fromTo('#bagBtn', { rotate: -14 }, { rotate: 0, duration: .9, ease: 'elastic.out(1,.35)' });
}
function renderBag() {
  const n = bag.reduce((a, b) => a + b.q, 0); $('#cnt').textContent = n; $('#cnt').classList.toggle('on', n > 0);
  $('#bagItems').innerHTML = bag.length ? bag.map((b, i) => { const p = P[b.id]; return `<div class="li"><img src="assets/img/${p.img}.webp" alt=""><div><h6>${p.n}</h6><p>${p.d} · Qty ${b.q}</p><button class="rm" data-i="${i}">Remove</button></div><span>${fmt(p.p * b.q)}</span></div>`; }).join('') : '<p class="empty">Your bag is waiting<br>for something brilliant.</p>';
  $('#bagTot').textContent = fmt(bag.reduce((a, b) => a + P[b.id].p * b.q, 0));
}
renderBag();
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]'); if (a) { addToBag(a.dataset.add); return; }
  const rm = e.target.closest('.rm'); if (rm) { bag.splice(+rm.dataset.i, 1); renderBag(); return; }
  const f = e.target.closest('.fav'); if (f) {
    f.classList.toggle('on'); wish += f.classList.contains('on') ? 1 : -1;
    $('#wcnt').textContent = wish; $('#wcnt').classList.toggle('on', wish > 0);
    gsap.fromTo(f, { scale: .6 }, { scale: 1, duration: .6, ease: 'back.out(3)' });
  }
});
const openBag = o => { document.body.classList.toggle('bag-on', o); o ? lenis.stop() : lenis.start(); };
$('#bagBtn').addEventListener('click', () => openBag(true));
$('#bagClose').addEventListener('click', () => openBag(false));
$('#scrim').addEventListener('click', () => openBag(false));
let tt; function toast(t) { $('#toastT').textContent = t; $('#toast').classList.add('on'); clearTimeout(tt); tt = setTimeout(() => $('#toast').classList.remove('on'), 2600); }
$('#visitF').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('Thank you — our concierge will call you shortly'); });
$('#newsF').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('Welcome to the Solène circle'); });

/* ---------- menu & anchors ---------- */
function toggleMenu(o) { document.body.classList.toggle('menu', o); o ? lenis.stop() : lenis.start(); }
$('#burger').addEventListener('click', () => toggleMenu(!document.body.classList.contains('menu')));
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href'); e.preventDefault(); if (id.length < 2) return;
  const t = $(id); if (!t) return;
  if (document.body.classList.contains('menu')) toggleMenu(false);
  if (a.dataset.filter) setFilter(a.dataset.filter);
  lenis.scrollTo(id === '#top' ? 0 : t, { offset: id === '#atelier' ? innerHeight * .5 : 0, duration: 1.8 });
}));
addEventListener('keydown', e => { if (e.key === 'Escape') { openBag(false); toggleMenu(false); } });

/* ---------- filters ---------- */
function setFilter(f) {
  $$('#filters button').forEach(b => b.classList.toggle('on', b.dataset.f === f));
  const cards = $$('#grid .card');
  gsap.to(cards, { opacity: 0, y: 16, duration: .25, stagger: .02, overwrite: true, onComplete: () => {
    cards.forEach(c => c.classList.toggle('out', f !== 'all' && c.dataset.c !== f));
    gsap.fromTo(cards.filter(c => !c.classList.contains('out')), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: .8, stagger: .06, ease: 'power3.out' });
    ScrollTrigger.refresh();
  } });
}
$$('#filters button').forEach(b => b.addEventListener('click', () => setFilter(b.dataset.f)));

/* ---------- cursor & tilt ---------- */
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
if (fine) {
  const cur = $('.cursor'), xs = gsap.quickTo(cur, 'x', { duration: .3, ease: 'power3' }), ys = gsap.quickTo(cur, 'y', { duration: .3, ease: 'power3' });
  addEventListener('mousemove', e => { xs(e.clientX); ys(e.clientY); }, { passive: true });
  document.addEventListener('mouseover', e => cur.classList.toggle('big', !!e.target.closest('a,button,.card__img,.rcard__img')));
  $$('.card__img').forEach(el => {
    const rx = gsap.quickTo(el, 'rotationX', { duration: .6, ease: 'power3' }), ry = gsap.quickTo(el, 'rotationY', { duration: .6, ease: 'power3' });
    gsap.set(el, { transformPerspective: 900 });
    el.addEventListener('mousemove', e => { const r = el.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - .5) * 8); rx(-((e.clientY - r.top) / r.height - .5) * 8); });
    el.addEventListener('mouseleave', () => { rx(0); ry(0); });
  });
}

/* ---------- gold dust (canvas) ---------- */
function Dust(cv, count, opts = {}) {
  const ctx = cv.getContext('2d'); let w, h, dpr, on = false, raf;
  const spr = document.createElement('canvas'); spr.width = spr.height = 32;
  const sx = spr.getContext('2d'), g = sx.createRadialGradient(16, 16, 0, 16, 16, 16);
  g.addColorStop(0, 'rgba(255,246,220,1)'); g.addColorStop(.25, 'rgba(232,214,166,.55)'); g.addColorStop(1, 'rgba(201,169,110,0)');
  sx.fillStyle = g; sx.fillRect(0, 0, 32, 32);
  const ps = Array.from({ length: count }, () => ({ x: Math.random(), y: Math.random(), s: .4 + Math.random() * 1.2, v: .00006 + Math.random() * .00018, ph: Math.random() * 6.28, f: .6 + Math.random() * 1.6, dx: (Math.random() - .5) * .00008 }));
  const size = () => { dpr = Math.min(devicePixelRatio || 1, 1.5); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * dpr; cv.height = h * dpr; };
  size(); addEventListener('resize', size);
  const loop = t => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
    for (const p of ps) {
      p.y -= p.v * 16; p.x += p.dx * 16; if (p.y < -.02) { p.y = 1.02; p.x = Math.random(); }
      const a = (opts.alpha || .7) * (.35 + .65 * Math.max(0, Math.sin(t * .001 * p.f + p.ph)));
      const r = p.s * (opts.scale || 6);
      ctx.globalAlpha = a; ctx.drawImage(spr, p.x * w - r, p.y * h - r, r * 2, r * 2);
    }
    if (on) raf = requestAnimationFrame(loop);
  };
  new IntersectionObserver(([e]) => { on = e.isIntersecting && !reduce; if (on) { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); } }).observe(cv);
}
Dust($('#heroDust'), isM() ? 28 : 60, { alpha: .65, scale: 5 });
Dust($('#filmDust'), isM() ? 18 : 36, { alpha: .45, scale: 4 });

/* ---------- split lines ---------- */
$$('.split').forEach(el => {
  el.innerHTML = el.innerHTML.split(/<br\s*\/?>/i).map(l => `<span class="ln"><span>${l.trim()}</span></span>`).join('');
});

/* ======================================================
   SCROLL FILM — canvas image sequence
   ====================================================== */
const film = (() => {
  const cv = $('#filmCv'), ctx = cv.getContext('2d', { alpha: false });
  const sec = $('#atelier');
  const set = innerWidth < 600 ? 'm' : 'd';
  const N = +cv.dataset.n || 400;
  const K = (cv.dataset.k || '0,80,160,240,320,399').split(',').map(Number);
  const saver = navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || ''));
  const step = saver ? 2 : 1;
  const imgs = new Array(N), ok = new Uint8Array(N);
  let loaded = 0, started = false, total = Math.ceil(N / step);
  const src = i => `assets/seq/${set}/f_${String(i).padStart(4, '0')}.webp`;

  // coarse-to-fine queue
  const order = [], seen = new Uint8Array(N);
  for (const s of [24, 12, 6, 3, 1]) for (let i = 0; i < N; i += s * step) if (!seen[i]) { seen[i] = 1; order.push(i); }
  if (!seen[N - 1]) order.splice(1, 0, N - 1);
  K.forEach(k => { const j = order.indexOf(k); if (j > 2) { order.splice(j, 1); order.splice(2, 0, k); } });
  total = order.length;
  function start() {
    if (started) return; started = true;
    let q = 0; const par = 6;
    const next = () => {
      if (q >= order.length) return;
      const i = order[q++], im = new Image(); im.decoding = 'async'; im.src = src(i);
      const done = () => { imgs[i] = im; ok[i] = 1; loaded++; prog(); if (Math.abs(i - Math.round(cur)) < 30) need = true; next(); };
      im.decode ? im.decode().then(done, () => { loaded++; next(); }) : (im.onload = done);
    };
    for (let p = 0; p < par; p++) next();
  }
  const bar = $('#filmLoad i');
  function prog() { const f = loaded / total; bar.style.transform = `scaleX(${f})`; if (f >= 1) bar.style.opacity = 0; }
  new IntersectionObserver(([e]) => e.isIntersecting && start(), { rootMargin: '250% 0px' }).observe(sec);

  // sizing
  let W, H, dpr;
  function size() { dpr = Math.min(devicePixelRatio || 1, 1.5); W = cv.clientWidth; H = cv.clientHeight; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); need = true; }
  // drawing
  let cur = 0, target = 0, drawn = -1, need = true;
  function nearest(i) { if (ok[i]) return i; for (let d = 1; d < N; d++) { if (i - d >= 0 && ok[i - d]) return i - d; if (i + d < N && ok[i + d]) return i + d; } return -1; }
  function draw() {
    const i = nearest(Math.round(cur)); if (i < 0) return;
    if (i === drawn && !need) return; drawn = i; need = false;
    const im = imgs[i], iw = im.naturalWidth, ih = im.naturalHeight, cw = cv.width, ch = cv.height;
    const desk = !isM();
    const tab = desk && cw / ch < 1.6;
    const ph = set === 'm';
    let s = ph ? cw / iw : tab ? Math.max(cw / iw, ch / ih * .82) : Math.max(cw / iw, ch / ih) * (desk ? 1.1 : 1.02);
    const dw = iw * s, dh = ih * s;
    const sh = desk ? clamp(.07 + (1.78 - cw / ch) * .2, .07, .17) : 0;
    let x = (cw - dw) / 2 + cw * sh, y = tab || (ph && dh < ch) ? ch - dh : (ch - dh) / 2;
    x = tab ? Math.max(cw - dw, cw * .62 - dw / 2) : Math.min(0, Math.max(cw - dw, x));
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cw, ch);
    ctx.drawImage(im, x, y, dw, dh);
    if (x > 0) { const g = ctx.createLinearGradient(x, 0, x + cw * .18, 0); g.addColorStop(0, '#000'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(x, 0, cw * .18, ch); }
  }
  gsap.ticker.add(() => {
    const d = target - cur;
    cur = Math.abs(d) < .02 ? target : cur + d * .22;
    draw();
  });
  size(); addEventListener('resize', size);

  // ---- progress mapping with chapter holds ----
  const A = .06, B = .9, L = K.length - 1, seg = (B - A) / L, HOLD = .3;
  const toKF = p => { // p -> continuous keyframe position 0..L
    if (p <= A) return 0; if (p >= B) return L;
    const s = (p - A) / seg, i = Math.floor(s), f = s - i;
    return i + (f < HOLD ? 0 : gsap.parseEase('power1.inOut')((f - HOLD) / (1 - HOLD)));
  };
  const toFrame = kf => { const i = Math.min(L - 1, Math.floor(kf)); return lerp(K[i], K[i + 1], kf - i); };

  // ---- UI ----
  const CH = [
    ['Chapter I · Origin', 'The rough', 'Born a billion years ago and chosen by hand. Fewer than one in a thousand rough crystals meets the Solène standard.'],
    ['Chapter II · Precision', 'The cut', 'Mapped in 3D, then cleaved and bruted by our master cutter — a dance of laser and patience measured in microns.'],
    ['Chapter III · Light', 'Brilliance', '57 facets, each polished on a cast-iron scaife until white light returns as fire, sparkle and scintillation.'],
    ['Chapter IV · The setting', 'Held by six', 'Lowered into a hand-forged platinum crown, the stone is secured by six prongs — tightened by hand, one breath at a time.'],
    ['Chapter V · Forever', 'Made for her', 'Polished, certified and placed where it belongs. One diamond, one story — now yours to tell.']
  ];
  let chI = -1;
  const chK = $('#chK'), chT = $('#chT'), chP = $('#chP'), chN = $('#chN'), btns = $$('#rail button');
  function setCh(i) {
    if (i === chI) return; const dir = i > chI ? 1 : -1; chI = i;
    btns.forEach((b, j) => b.classList.toggle('on', j <= i));
    gsap.timeline({ overwrite: true })
      .to([chK, chT, chP], { opacity: 0, y: -14 * dir, duration: .25, stagger: .03, ease: 'power2.in' })
      .add(() => { chK.textContent = CH[i][0]; chT.textContent = CH[i][1]; chP.textContent = CH[i][2]; chN.textContent = String(i + 1).padStart(2, '0'); })
      .fromTo([chK, chT, chP], { opacity: 0, y: 18 * dir }, { opacity: 1, y: 0, duration: .7, stagger: .06, ease: 'power3.out' });
    gsap.fromTo(chN, { yPercent: 100 * dir }, { yPercent: 0, duration: .7, ease: 'power3.out' });
  }
  const gC = $('#gC'), gF = $('#gF'), gQ = $('#gQ'), fill = $('#railFill');
  const intro = $('#filmIntro'), chap = $('#chap'), rail = $('#rail'), top = $('.film__top'), end = $('#filmEnd');
  let st;
  function update(p) {
    const kf = toKF(p); target = toFrame(kf);
    // intro & end overlays
    const io = clamp(1 - p / A * 1.15); gsap.set(intro, { opacity: io, visibility: io > 0 ? 'visible' : 'hidden', scale: 1 + (1 - io) * .06 });
    const ui = clamp((p - A * .6) / (A * .5)) * clamp(1 - (p - B - .01) / .03);
    gsap.set([chap, top], { opacity: ui }); gsap.set(rail, { opacity: clamp((p - A * .6) / (A * .5)) });
    const eo = clamp((p - B - .025) / .035); gsap.set(end, { opacity: eo, visibility: eo > 0 ? 'visible' : 'hidden', y: (1 - eo) * 24 });
    setCh(Math.min(L - 1, Math.floor(kf + .4)));
    fill.style.transform = `scaleX(${clamp((p - A) / (B - A))})`;
    // live gauges
    gC.textContent = lerp(3.40, 2.01, clamp(kf / 1.8)).toFixed(2);
    gF.textContent = Math.round(57 * clamp((kf - .15) / 1.7));
    gQ.textContent = kf < .6 ? 'Rough' : kf < 1.8 ? 'Cutting' : 'VVS1';
  }
  st = ScrollTrigger.create({ trigger: sec, start: 'top top', end: 'bottom bottom', onToggle: s => document.body.classList.toggle('in-film', s.isActive), onUpdate: s => update(s.progress), onRefresh: s => update(s.progress) });
  update(0);
  btns.forEach((b, i) => b.addEventListener('click', () => {
    const p = A + seg * i + seg * HOLD * .5; lenis.scrollTo(st.start + (st.end - st.start) * p, { duration: 1.8 });
  }));
  return { st, start, firstReady: () => ok[0] };
})();

/* ======================================================
   HERO — scroll-driven rotating diamond (canvas sequence)
   ====================================================== */
const hero = (() => {
  const cv = $('#heroCv'), ctx = cv.getContext('2d', { alpha: false });
  const sec = $('#hero'), pin = $('.hx__pin'), ui = $('#hxUi'), loupe = $('#hxLoupe'), light = $('#hxLight'), flash = $('#hxFlash');
  const ticks = $('#hxTicks'), ticksW = $('#hxTicksW'), words = $('#hxWords'), degEl = $('#hxDeg'), la = $('.hx__l--a'), lb = $('.hx__l--b'), lh = $('h2', light);
  const set = innerWidth <= 860 ? 'm' : 'd';
  const NA = +cv.dataset.a, NB = +cv.dataset.b, N = NA + NB;
  const imgs = new Array(N), ok = new Uint8Array(N);
  const src = i => `assets/seq/hero-${set}/f_${String(i).padStart(4, '0')}.webp`;

  // loupe ticks
  let t = '';
  for (let i = 0; i < 120; i++) { const a = i * 3 * Math.PI / 180, mj = i % 10 === 0, r1 = 286, r2 = mj ? 270 : 278;
    t += `<line class="${mj ? 'mj' : ''}" x1="${300 + r1 * Math.cos(a)}" y1="${300 + r1 * Math.sin(a)}" x2="${300 + r2 * Math.cos(a)}" y2="${300 + r2 * Math.sin(a)}"/>`; }
  ticks.innerHTML = t;
  gsap.set(loupe, { xPercent: -50, yPercent: -50, x: 0, y: 0 });
  

  // loading: frame 0 first, then coarse→fine, rotation before push-in
  const order = [0], seen = new Uint8Array(N); seen[0] = 1;
  const push = i => { if (!seen[i]) { seen[i] = 1; order.push(i); } };
  for (const s of [8, 4, 2, 1]) { for (let i = 0; i < NA; i += s) push(i); for (let i = NA; i < N; i += s) push(i); }
  push(N - 1);
  let resolveReady; const ready = new Promise(r => resolveReady = r);
  (() => { let q = 0;
    const next = () => { if (q >= order.length) return; const i = order[q++], im = new Image(); im.decoding = 'async'; im.src = src(i);
      const done = () => { imgs[i] = im; ok[i] = 1; need = true; if (i === 0) resolveReady(); next(); };
      im.decode ? im.decode().then(done, () => { if (i === 0) resolveReady(); next(); }) : (im.onload = done); };
    for (let p = 0; p < 6; p++) next(); })();

  let dpr; function size() { dpr = Math.min(devicePixelRatio || 1, 1.5); cv.width = Math.round(cv.clientWidth * dpr); cv.height = Math.round(cv.clientHeight * dpr); need = true; }
  let lastRot = -1, need = true, base = 0, pa = 0, pb = 0, rotT = 0, rotC = 0, pushT = 0, pushC = 0, last = '';
  const near = (i, lo, hi) => { if (ok[i]) return i; for (let d = 1; d < hi - lo; d++) { if (i - d >= lo && ok[i - d]) return i - d; if (i + d < hi && ok[i + d]) return i + d; } return -1; };
  function place(im, pz) {
    const iw = im.naturalWidth, ih = im.naturalHeight, cw = cv.width, ch = cv.height;
    const k = gsap.parseEase('power2.out')(clamp(pz * 1.7)), cov = Math.max(cw / iw, ch / ih) * 1.06;
    const s = set === 'd' ? lerp(Math.min(cov * .84 / 1.06, cw / iw * .95), cov, k) : lerp(Math.min(cw * 1.05 / iw, ch * 1.25 / ih), cov, k);
    const dw = iw * s, dh = ih * s; return [(cw - dw) / 2, (ch - dh) / 2 - (set === 'm' ? ch * .045 * (1 - k) : 0), dw, dh];
  }
  function draw() {
    let a, b = -1, f = 0, pz = 0;
    if (pushC > .02) { const x = Math.min(NB - 1, pushC); a = near(NA + Math.floor(x), NA, N); b = near(NA + Math.min(NB - 1, Math.floor(x) + 1), NA, N); f = x % 1; pz = pushC / (NB - 1); }
    else { const r = ((rotC % NA) + NA) % NA, i = Math.floor(r); a = near(i, 0, NA); b = near((i + 1) % NA, 0, NA); f = r - i; }
    if (a < 0) return;
    const key = a + ':' + b + ':' + f.toFixed(2) + ':' + pz.toFixed(3);
    if (key === last && !need) return; last = key; need = false;
    ctx.globalAlpha = 1; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height);
    const r = place(imgs[a], pz); ctx.drawImage(imgs[a], ...r);
    if (b >= 0 && b !== a && f > .04 && fast < .35) { ctx.globalAlpha = f; ctx.drawImage(imgs[b], ...place(imgs[b], pz)); ctx.globalAlpha = 1; }
  }
  let prevT = performance.now(), fast = 0;
  gsap.ticker.add(() => {
    const now = performance.now(), dt = Math.min(64, now - prevT); prevT = now;
    if (pa <= 0 && !reduce) { base = (base + dt * NA / 14000) % NA; rotT = base; }
    const d = rotT - rotC; rotC = Math.abs(d) < .005 ? rotT : rotC + d * .2; fast = Math.abs(d * .2);
    const e = pushT - pushC; pushC = Math.abs(e) < .005 ? pushT : pushC + e * .2;
    draw();
    const deg = Math.round((((rotC % NA) + NA) % NA) / NA * 360);
    degEl.textContent = String(pushC > .02 ? 360 : deg).padStart(3, '0');
    if (rotC !== lastRot) { lastRot = rotC; ticksW.style.transform = `rotate(${rotC / NA * 90}deg)`; words.style.transform = `rotate(${-rotC / NA * 140}deg)`; }
  });
  size(); addEventListener('resize', size);

  function update(p) {
    pa = clamp(p / .5); pb = clamp((p - .5) / .4); const pf = clamp((p - .9) / .1);
    if (pa > 0) rotT = base + (2 * NA - base) * gsap.parseEase('power1.inOut')(pa);
    pushT = pb * (NB - 1) * .84;
    const vw = innerWidth / 100;
    gsap.set(la, { x: -pa * 10 * vw, opacity: 1 - pa * .35 }); gsap.set(lb, { x: pa * 10 * vw, opacity: 1 - pa * .35 });
    gsap.set(ui, { opacity: 1 - clamp(pb * 2.6), visibility: pb > .4 ? 'hidden' : 'visible' });
    gsap.set(loupe, { scale: 1 + pa * .08 + pb * 1.6, opacity: (1 - clamp(pb * 1.8)) });
    const lo = clamp((pb - .3) / .25);
    gsap.set(light, { opacity: lo, visibility: lo > 0 ? 'visible' : 'hidden' }); gsap.set(lh, { scale: .9 + pb * .22 });
    gsap.set(flash, { opacity: pf < .25 ? pf / .25 * .3 : .3 * (1 - clamp((pf - .25) / .45)) });
    pin.style.setProperty('--veil', gsap.parseEase('power1.inOut')(clamp((p - .84) / .13)).toFixed(3));
    gsap.set(cv, { opacity: 1 - clamp((p - .94) / .05) });
  }
  const st = ScrollTrigger.create({ trigger: sec, start: 'top top', end: 'bottom bottom', onUpdate: s => update(s.progress), onRefresh: s => update(s.progress) });
  update(0);

  // subtle pointer parallax (desktop)
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const tx = gsap.quickTo('.hx__t', 'x', { duration: 1.2, ease: 'power3' }), ty = gsap.quickTo('.hx__t', 'y', { duration: 1.2, ease: 'power3' });
    const gx = gsap.quickTo('.hx__glow', 'x', { duration: 1.6, ease: 'power3' }), gy = gsap.quickTo('.hx__glow', 'y', { duration: 1.6, ease: 'power3' });
    sec.addEventListener('mousemove', e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; tx(x * -18); ty(y * -12); gx(x * 60); gy(y * 40); });
  }
  return { ready, st };
})();

/* ======================================================
   SCROLL ANIMATIONS
   ====================================================== */
function animations() {
  // header
  const hdr = $('#hdr'); let lastY = 0;
  lenis.on('scroll', ({ scroll }) => {
    hdr.classList.toggle('scrolled', scroll > 30);
    const inFilm = document.body.classList.contains('in-film');
    hdr.classList.toggle('hide', !document.body.classList.contains('menu') && ((scroll > lastY + 2 && scroll > 400) || inFilm));
    if (scroll < lastY - 2 && !inFilm) hdr.classList.remove('hide');
    lastY = scroll;
  });


  // promises
  gsap.from('.promise', { y: 40, opacity: 0, duration: 1.1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.promises', start: 'top 88%' } });

  // manifesto words
  const mani = $('#mani'), gold = ['elegance,', 'crafted', 'last.', 'promise:', 'forever', 'loved.'];
  mani.innerHTML = mani.textContent.split(' ').map(w => `<span class="w${gold.includes(w) ? ' g' : ''}">${w}</span>`).join(' ');
  const ws = $$('.w', mani);
  ScrollTrigger.create({ trigger: mani, start: 'top 78%', end: 'bottom 45%', scrub: true, onUpdate: s => { const n = Math.round(s.progress * ws.length); ws.forEach((w, i) => w.classList.toggle('on', i < n)); } });
  gsap.to('.sig path', { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.mani__sig', start: 'top 92%', end: 'top 60%', scrub: true } });

  // section headings (split lines)
  $$('.split').forEach(el => { if (el.closest('.hero')) return;
    gsap.from($$('.ln>span', el), { yPercent: 110, duration: 1.3, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 86%' } });
  });
  $$('.eyebrow, .lead').forEach(el => { if (el.closest('.hx,.film')) return;
    gsap.from(el, { y: 24, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });

  // categories
  gsap.from('.cat', { y: 60, opacity: 0, scale: .9, duration: 1.2, stagger: .07, ease: 'expo.out', scrollTrigger: { trigger: '.cats__row', start: 'top 85%' } });
  gsap.to('.cats__row', { y: -30, ease: 'none', scrollTrigger: { trigger: '.cats', start: 'top bottom', end: 'bottom top', scrub: true } });

  // rings horizontal (sticky + translate)
  const rs = $('.rings'), pin = $('.rings__pin'), track = $('#ringsTrack');
  const dist = () => Math.max(0, track.scrollWidth - innerWidth);
  const setH = () => { rs.style.height = (dist() + innerHeight * 1.15) + 'px'; pin.style.position = 'sticky'; pin.style.top = '0'; };
  setH(); ScrollTrigger.addEventListener('refreshInit', setH);
  const hx = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: rs, start: 'top top', end: () => '+=' + dist(), scrub: true, invalidateOnRefresh: true,
    onUpdate: s => $('#ringsFill').style.transform = `scaleX(${s.progress})` } });
  $$('.rcard').forEach((c, i) => {
    gsap.fromTo($('img', c), { yPercent: -9 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: hx, start: 'left right', end: 'right left', scrub: true } });
    gsap.from(c, { y: 80 + i * 10, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: rs, start: 'top 70%' }, delay: i * .08 });
  });

  // necklace hero
  gsap.timeline({ scrollTrigger: { trigger: '.neck__hero', start: 'top 85%', end: 'center 50%', scrub: true } })
    .to('.neck__img', { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none' }, 0)
    .to('.neck__img img', { scale: 1, ease: 'none' }, 0);
  gsap.from('.specs li', { x: -30, opacity: 0, stagger: .1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.specs', start: 'top 88%' } });

  // cards reveal
  ScrollTrigger.batch('.card', { start: 'top 92%', once: true, onEnter: b => gsap.fromTo(b, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: .09, ease: 'expo.out' }) });
  gsap.set('.card', { opacity: 0 });

  // feature banners
  $$('.feat').forEach((f, i) => {
    gsap.fromTo($('.feat__img img', f), { yPercent: -6, scale: 1.1 }, { yPercent: 6, scale: 1, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from(f, { clipPath: 'inset(18% 10% 18% 10%)', duration: 1.6, ease: 'expo.out', delay: i * .12, scrollTrigger: { trigger: f, start: 'top 85%' } });
    gsap.from($$('.feat__c>*', f), { y: 30, opacity: 0, duration: 1, stagger: .08, ease: 'power3.out', delay: .3 + i * .12, scrollTrigger: { trigger: f, start: 'top 80%' } });
  });

  // marquee — drift with scroll velocity
  const mq = $('#marq'); let mx = 0, vel = 0;
  lenis.on('scroll', e => { vel = e.velocity; });
  gsap.ticker.add(() => { const w = mq.scrollWidth / 2; mx -= .6 + Math.abs(vel) * .25; if (mx <= -w) mx += w; mq.style.transform = `translate3d(${mx}px,0,0)`; });

  // stats
  $$('.stat b').forEach(b => { const n = +b.dataset.n, s = b.dataset.s || '', o = { v: n > 1900 && n < 2100 ? 1900 : 0 };
    gsap.to(o, { v: n, duration: 2.2, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 90%' }, onUpdate: () => b.textContent = Math.round(o.v).toLocaleString('en-US') + s });
  });

  // visit
  gsap.fromTo('.visit__img img', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.visit', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.form label, .form .btn', { y: 30, opacity: 0, stagger: .08, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.form', start: 'top 88%' } });

  // footer shine
  gsap.to('.foot__word', { backgroundPosition: '0% 0', ease: 'none', scrollTrigger: { trigger: '.foot', start: 'top 80%', end: 'bottom bottom', scrub: true } });
  gsap.from('.foot__word', { yPercent: 40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.foot__word', start: 'top bottom', end: 'bottom bottom', scrub: true } });

  ScrollTrigger.refresh();
}

/* ======================================================
   PRELOADER & INTRO
   ====================================================== */
const ready = Promise.all([
  document.fonts ? document.fonts.ready : Promise.resolve(),
  Promise.race([hero.ready, new Promise(r => setTimeout(r, 6000))]),
  new Promise(r => setTimeout(r, 1400))
]);
const ld = { v: 0 };
const ltl = gsap.timeline()
  .to('.ld-gem path', { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' }, 0)
  .to('.ld-word span', { y: 0, duration: 1.1, stagger: .06, ease: 'expo.out' }, .2)
  .to('.ld-sub', { opacity: 1, duration: .8 }, .8)
  .to(ld, { v: 86, duration: 1.6, ease: 'power2.out', onUpdate: () => { $('#ldN').textContent = Math.round(ld.v); $('.ld-line i').style.transform = `scaleX(${ld.v / 100})`; } }, 0);
ready.then(() => {
  ltl.then(() => {
    gsap.timeline()
      .to(ld, { v: 100, duration: .5, ease: 'power2.out', onUpdate: () => { $('#ldN').textContent = Math.round(ld.v); $('.ld-line i').style.transform = `scaleX(${ld.v / 100})`; } })
      .to('.ld-word span', { y: '-110%', duration: .8, stagger: .04, ease: 'expo.in' }, '+=.1')
      .to('.ld-gem, .ld-sub, .ld-count, .ld-line', { opacity: 0, duration: .5 }, '<')
      .to('#loader', { clipPath: 'inset(0 0 100% 0)', duration: 1.2, ease: 'expo.inOut' }, '-=.3')
      .add(() => { $('#loader').remove(); lenis.start(); })
      .from('.hx__cv', { scale: 1.25, opacity: 0, duration: 2.6, ease: 'expo.out' }, '-=1')
      .from('.hx__loupe .lp', { opacity: 0, duration: 2, stagger: .15, ease: 'power2.out' }, '-=2.2')
      .from('.hx__l .ln>span', { yPercent: 115, duration: 1.5, stagger: .1, ease: 'expo.out' }, '-=2.1')
      .from('.hx__eb, .hx__copy, .hx__spec, .hx__cue', { y: 24, opacity: 0, duration: 1.2, stagger: .1, ease: 'power3.out' }, '-=1.4')
      .from('#hdr, .topbar', { y: -30, opacity: 0, duration: 1.2, ease: 'power3.out', clearProps: 'transform,opacity' }, '-=1.6');
    animations();
  });
});
})();
