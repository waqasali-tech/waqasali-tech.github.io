import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Spatial from './Spatial';
import { projects } from './data';
import s from './Coverflow.module.css';

const pad = (n) => String(n).padStart(2, '0');

// 3D glass-card carousel: cards slide through depth, tilt, fade, and burst into particles on every change.
export default function Coverflow({ auto = 6000 }) {
  const n = projects.length, nav = useNavigate();
  const [i, setI] = useState(0), [hover, setHover] = useState(false);
  const drag = useRef({ x: null, moved: false }), canvas = useRef(null), burst = useRef(() => {});
  const go = (k) => setI(((k % n) + n) % n);

  useEffect(() => { // autoplay
    if (hover || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(i + 1), auto);
    return () => clearTimeout(t);
  }, [i, hover]);

  useEffect(() => { // ambient + burst particles on a canvas behind the cards
    const cv = canvas.current, ctx = cv.getContext('2d');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2), ps = [];
    let w = 0, h = 0, raf = 0, seeded = false;
    const size = () => { const r = cv.getBoundingClientRect(); w = r.width; h = r.height; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size(); const ro = new ResizeObserver(size); ro.observe(cv);
    const add = (x, y, vx, vy, life, r) => ps.push({ x, y, vx, vy, life, max: life, r, c: Math.random() < 0.65 ? '212,21,20' : '205,203,202' });
    burst.current = () => {
      for (let k = 0; k < 70; k++) {
        const a = Math.random() * Math.PI * 2, sp = Math.random() * 5 + 1.5;
        add((w || 400) / 2, (h || 300) / 2, Math.cos(a) * sp, Math.sin(a) * sp * 0.7, 50 + Math.random() * 40, Math.random() * 2.4 + 0.6);
      }
    };
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!seeded && w) { seeded = true; for (let k = 0; k < 50; k++) add(Math.random() * w, Math.random() * h, (Math.random() - 0.5) * 0.2, -Math.random() * 0.25 - 0.05, Infinity, Math.random() * 1.6 + 0.4); }
      ctx.clearRect(0, 0, w, h);
      for (let k = ps.length - 1; k >= 0; k--) {
        const p = ps[k]; p.x += p.vx; p.y += p.vy;
        let a = 0.45;
        if (p.life !== Infinity) { p.vx *= 0.96; p.vy *= 0.96; p.life -= 1; a = Math.min(1, (p.life / p.max) * 1.5); if (p.life <= 0) { ps.splice(k, 1); continue; } }
        else { if (p.y < -4) p.y = h + 4; if (p.x < -4) p.x = w + 4; if (p.x > w + 4) p.x = -4; }
        ctx.fillStyle = `rgba(${p.c},${a})`; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
    };
    frame();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); burst.current = () => {}; };
  }, []);
  useEffect(() => { burst.current(); }, [i]);

  const down = (e) => { drag.current = { x: e.clientX, moved: false }; };
  const move = (e) => { if (drag.current.x != null && Math.abs(e.clientX - drag.current.x) > 8) drag.current.moved = true; };
  const up = (e) => {
    const x0 = drag.current.x; if (x0 == null) return;
    const d = e.clientX - x0; drag.current.x = null;
    if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1));
  };

  return (
    <div className={s.wrap} tabIndex={0} role="group" aria-roledescription="carousel" aria-label="Featured projects"
      onKeyDown={(e) => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); }}
      onPointerEnter={() => setHover(true)} onPointerLeave={() => { setHover(false); drag.current.x = null; }}>
      <canvas ref={canvas} className={s.fx} aria-hidden="true" />
      <div className={s.stage} onPointerDown={down} onPointerMove={move} onPointerUp={up}>
        {projects.map((p, k) => {
          let d = k - i; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
          const ad = Math.abs(d);
          return (
            <article key={p.slug} className={`${s.card} ${d === 0 ? s.active : ''}`} aria-hidden={d !== 0}
              style={{ '--d': d, '--ad': ad, zIndex: 10 - ad, pointerEvents: ad > 2 ? 'none' : 'auto' }}
              onClick={() => {
                if (drag.current.moved) { drag.current.moved = false; return; }
                if (d === 0) nav(`/projects/${p.slug}`); else go(k);
              }}>
              <span className={s.num}>{pad(k + 1)}</span>
              <h3 className={s.name}>{p.title}</h3>
              <p className={s.sum}>{p.summary}</p>
              <div className={s.chips}>{p.stack.slice(0, 3).map((t) => <span key={t}>{t}</span>)}</div>
              <span className={s.open}>View details →</span>
            </article>
          );
        })}
      </div>
      <div className={s.bar}>
        <span className={s.count}>{pad(i + 1)}<i />{pad(n)}</span>
        <h3 key={i} className={s.title}>{projects[i].title}</h3>
        <div className={s.arrows}>
          <Spatial variant="ghost" onClick={() => go(i - 1)} aria-label="Previous project">←</Spatial>
          <Spatial variant="ghost" onClick={() => go(i + 1)} aria-label="Next project">→</Spatial>
        </div>
      </div>
    </div>
  );
}
