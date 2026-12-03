// Imperative build engine: cursors, jobs, camera, hand-over. No React inside.
const CANCEL = Symbol('cancel');
const NAMES = ['Claude','Codex','Layout','Copy','Type','Color','Grid','Motion','Assets','Icons','Data','Polish'];
const COLORS = ['#D41514', '#CDCBCA', '#8d8b8a']; // crimson, silver, dark silver
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const NOOP = { skip() {}, rebuild() {}, destroy() {} };

export function createEngine({ root, layer, logEl, styles: s, forcePlay }) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return NOOP; // page is already complete

  const blocks = [...root.querySelectorAll('[data-block]')];
  const secs = [...root.querySelectorAll('[data-section]')];
  const secBlocks = new Map(secs.map((x) => [x, [...x.querySelectorAll('[data-block]')]]));
  const pend = new Set(), working = new Set(), visible = new Set(), marquees = new Set();
  let gen = 0, mode = 'auto', noHand = !!forcePlay, t0 = performance.now(), raf = 0;
  let active = null, autoRunning = false, pumping = false;

  const done = (b) => b.dataset.state === 'done';
  const origin = () => root.getBoundingClientRect();
  const box = (el) => { const r = el.getBoundingClientRect(), o = origin(); return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height }; };

  // ---- abortable waiting: every await goes through hold(), so cancel() can reject them all
  function hold(setup) {
    return new Promise((res, rej) => {
      const o = { rej }; pend.add(o);
      o.t = setup(() => { pend.delete(o); res(); });
    });
  }
  const sleep = (ms) => hold((fin) => setTimeout(fin, ms));

  // ---- cursors
  const cursors = NAMES.map((name, i) => {
    const color = COLORS[i % 3], el = document.createElement('div');
    el.className = s.cursor;
    el.innerHTML = `<svg width="18" height="18" viewBox="0 0 18 18"><path d="M2 1l13 6-5.5 2L7 15z" fill="${color}" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></svg><span style="background:${color};color:${i % 3 === 1 ? '#080808' : '#fff'}">${name}</span>`;
    layer.appendChild(el);
    return { name, color, el, i, x: Math.random() * innerWidth * 0.8, y: -origin().top + Math.random() * innerHeight * 0.6, tw: null, busy: false };
  });

  function tween(c, x, y, dur, tick, fin) {
    const dx = x - c.x, dy = y - c.y, len = Math.hypot(dx, dy) || 1;
    c.tw = { fx: c.x, fy: c.y, dx, dy, len, t: performance.now(), tick, fin,
      dur: dur ?? Math.min(1500, 380 + len * 0.7),
      bow: len * 0.06 * (Math.random() < 0.5 ? -1 : 1) };
  }
  const move = (c, x, y, dur, tick) => hold((fin) => tween(c, x, y, dur, tick, fin));

  function frame(now) {
    raf = requestAnimationFrame(frame);
    const ac = active ? box(active) : null;
    for (const c of cursors) {
      const tw = c.tw;
      if (tw) {
        const k = Math.min(1, (now - tw.t) / tw.dur), e = ease(k), b = Math.sin(Math.PI * e) * tw.bow;
        c.x = tw.fx + tw.dx * e - (tw.dy / tw.len) * b;
        c.y = tw.fy + tw.dy * e + (tw.dx / tw.len) * b;
        tw.tick && tw.tick(c);
        if (k >= 1) { c.tw = null; tw.fin && tw.fin(); }
      } else if (!c.busy) { // idle: loose flock around the active section
        const a = now / 1000, ang = a * 0.35 + c.i * 2.4, r = 140 + (c.i % 4) * 50;
        const cx = ac ? ac.x + ac.w / 2 : innerWidth / 2;
        const cy = ac ? ac.y + Math.min(ac.h, innerHeight * 0.8) / 2 : -origin().top + innerHeight / 2;
        c.x += (cx + Math.cos(ang) * r * 1.8 - c.x) * 0.02;
        c.y += (cy + Math.sin(ang * 1.3) * r * 0.6 - c.y) * 0.02;
      }
      c.el.style.transform = `translate3d(${c.x}px,${c.y}px,0)`;
    }
  }

  // ---- log
  function log(c, msg) {
    const t = (performance.now() - t0) / 1000, li = document.createElement('li');
    const tm = document.createElement('time'), nm = document.createElement('b'), tx = document.createElement('span');
    tm.textContent = `${String(Math.floor(t / 60)).padStart(2, '0')}:${(t % 60).toFixed(1).padStart(4, '0')}`;
    nm.textContent = c.name; nm.style.color = c.color; tx.textContent = msg;
    li.append(tm, nm, tx); logEl.appendChild(li);
    while (logEl.children.length > 8) logEl.firstChild.remove();
  }

  // ---- camera: lowest working block in view, highest never leaves
  function follow() {
    if (mode !== 'auto' || !working.size) return;
    let lo = -Infinity, hi = Infinity;
    working.forEach((el) => { const r = el.getBoundingClientRect(); lo = Math.max(lo, r.bottom); hi = Math.min(hi, r.top); });
    const m = 24, d = Math.min(lo - (innerHeight - m), hi - m);
    if (d > 8) scrollTo({ top: scrollY + d, behavior: 'smooth' });
  }
  function scrollToSec(sec) {
    if (mode !== 'auto') return;
    const top = Math.max(0, sec.getBoundingClientRect().top + scrollY - 24);
    if (Math.abs(top - scrollY) > 4) scrollTo({ top, behavior: 'smooth' });
  }

  // ---- typing into an overlay; the real text stays (transparent) so nothing reflows
  async function type(h, c, g) {
    const text = h.textContent; if (!text) return;
    const ov = document.createElement('span'), tn = document.createTextNode(''), caret = document.createElement('i');
    ov.className = s.typing; ov.setAttribute('aria-hidden', 'true');
    caret.className = s.caret; caret.style.background = c.color;
    ov.append(tn, caret); h.dataset.typing = ''; h.append(ov);
    try {
      for (let i = 1; i <= text.length; i++) {
        tn.data = text.slice(0, i);
        if (i % 4 === 0 || i === text.length) { const cr = box(caret); tween(c, cr.x + 6, cr.y + cr.h / 2, 140); }
        await sleep(20 + Math.random() * 28);
      }
    } finally { ov.remove(); if (g === gen) delete h.dataset.typing; }
  }

  // ---- one job: fly, drag marquee, rough, done
  async function build(el, c) {
    const g = gen, r = box(el); let m;
    c.busy = true; working.add(el); follow();
    try {
      await move(c, r.x + 3, r.y + 3);
      m = document.createElement('div'); m.className = s.marquee;
      m.style.cssText = `left:${r.x}px;top:${r.y}px`;
      const lab = document.createElement('i'); m.append(lab); layer.appendChild(m); marquees.add(m);
      el.dataset.state = 'mark';
      await move(c, r.x + r.w - 3, r.y + r.h - 3, undefined, (k) => {
        const w = Math.max(0, k.x - r.x), h = Math.max(0, k.y - r.y);
        m.style.width = w + 'px'; m.style.height = h + 'px';
        lab.textContent = `${Math.round(w)} x ${Math.round(h)}`;
      });
      m.remove(); marquees.delete(m);
      el.dataset.state = 'rough'; follow();
      await move(c, r.x + r.w / 2, r.y + r.h / 2, 420);
      await sleep(350);
      el.dataset.state = 'done';
      log(c, el.dataset.log || 'built a block');
      for (const h of el.querySelectorAll('[data-type]')) await type(h, c, g);
      await sleep(120);
    } finally {
      if (g === gen) { working.delete(el); c.busy = false; m?.remove(); if (!done(el)) delete el.dataset.state; follow(); }
    }
  }

  // ---- a section: blocks shared round-robin by up to four cursors; data-agent asks by name
  async function buildSection(sec) {
    active = sec;
    const todo = secBlocks.get(sec).filter((b) => !b.dataset.state);
    if (!todo.length) return 0;
    const base = (secs.indexOf(sec) * 4) % cursors.length;
    const team = [0, 1, 2, 3].map((i) => cursors[(base + i) % cursors.length]);
    const q = new Map(team.map((c) => [c, []]));
    let n = 0;
    for (const b of todo) {
      const want = (b.dataset.agent || '').toLowerCase();
      const c = cursors.find((x) => x.name.toLowerCase() === want) || team[n++ % team.length];
      if (!q.has(c)) q.set(c, []);
      q.get(c).push(b);
    }
    await Promise.all([...q].map(async ([c, list]) => {
      for (const b of list) {
        if (mode === 'hand' && !visible.has(sec)) return;
        if (!b.dataset.state) await build(b, c);
      }
    }));
    return todo.length;
  }

  const finish = () => { active = null; log({ name: 'Page', color: '#9aa' }, `all ${blocks.length} blocks built in ${((performance.now() - t0) / 1000).toFixed(1)}s`); };
  const allDone = () => blocks.every(done);

  async function play() {
    const g = gen; autoRunning = true; mode = 'auto'; t0 = performance.now();
    try {
      for (const sec of secs) {
        if (mode !== 'auto') break;
        scrollToSec(sec);            // not awaited: cursors set off while the page is still scrolling
        await buildSection(sec);
        if (g !== gen) return;
      }
    } catch (e) { if (e === CANCEL) return; throw e; }
    autoRunning = false;
    if (mode === 'hand') pump(); else if (allDone()) finish();
  }

  async function pump() {
    if (pumping || autoRunning || mode !== 'hand') return;
    pumping = true; const g = gen;
    try {
      for (;;) {
        const sec = secs.find((x) => visible.has(x) && secBlocks.get(x).some((b) => !done(b) && !b.dataset.state));
        if (!sec || mode !== 'hand') break;
        if (!(await buildSection(sec))) break;
        if (g !== gen) return;
      }
    } catch (e) { if (e === CANCEL) return; throw e; }
    pumping = false;
    if (allDone()) finish();
  }

  // ---- hand-over: a deliberate scroll switches to IntersectionObserver-driven building
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
    pump();
  }, { threshold: 0.08 });
  secs.forEach((x) => io.observe(x));

  const hand = () => { if (noHand || mode === 'hand') return; mode = 'hand'; pump(); };
  let wheels = [], ty = null;
  const onWheel = (e) => {
    if (Math.abs(e.deltaY) < 40) return; // trackpad brushes don't count
    const n = performance.now(); wheels = wheels.filter((t) => n - t < 500); wheels.push(n);
    if (wheels.length >= 2) hand();
  };
  const onTS = (e) => { ty = e.touches[0].clientY; };
  const onTM = (e) => { if (ty != null && Math.abs(e.touches[0].clientY - ty) >= 60) hand(); };
  const KEYS = ['PageDown', 'PageUp', 'ArrowDown', 'ArrowUp', 'Home', 'End', ' '];
  const onKey = (e) => { if (KEYS.includes(e.key) && !e.target.closest?.('button')) hand(); };
  addEventListener('wheel', onWheel, { passive: true });
  addEventListener('touchstart', onTS, { passive: true });
  addEventListener('touchmove', onTM, { passive: true });
  addEventListener('keydown', onKey);

  // ---- cancel / skip / rebuild / destroy
  function cancel() {
    gen++; autoRunning = pumping = false;
    pend.forEach((o) => { clearTimeout(o.t); o.rej(CANCEL); }); pend.clear();
    marquees.forEach((m) => m.remove()); marquees.clear();
    working.clear(); active = null;
    cursors.forEach((c) => { c.tw = null; c.busy = false; });
    blocks.forEach((b) => { if (b.dataset.state === 'mark' || b.dataset.state === 'rough') delete b.dataset.state; });
    root.querySelectorAll('[data-typing]').forEach((h) => { delete h.dataset.typing; h.querySelector('.' + s.typing)?.remove(); });
  }

  function skip() {
    cancel(); mode = 'hand'; root.dataset.instant = '';
    blocks.forEach((b) => { b.dataset.state = 'done'; });
    finish();
  }

  async function rebuild() {
    cancel(); const g = gen;
    noHand = true; mode = 'auto'; delete root.dataset.instant; root.dataset.dropping = '';
    try {
      const rev = [...blocks].reverse();
      for (const b of rev) { b.dataset.state = 'rough'; await sleep(26); }  // back to skeleton, bottom up
      for (const b of rev) { delete b.dataset.state; await sleep(26); }     // then to empty, bottom up
      scrollTo({ top: 0, behavior: 'smooth' });
      for (let i = 0; i < 30 && scrollY > 2; i++) await sleep(60);
      if (g !== gen) return;
      delete root.dataset.dropping;
      play();
    } catch (e) { if (e !== CANCEL) throw e; }
  }

  function destroy() {
    cancel(); cancelAnimationFrame(raf); io.disconnect();
    removeEventListener('wheel', onWheel); removeEventListener('touchstart', onTS);
    removeEventListener('touchmove', onTM); removeEventListener('keydown', onKey);
    cursors.forEach((c) => c.el.remove()); logEl.replaceChildren();
    blocks.forEach((b) => delete b.dataset.state);
    delete root.dataset.instant; delete root.dataset.dropping;
  }

  raf = requestAnimationFrame(frame);
  play();
  return { skip, rebuild, destroy };
}
