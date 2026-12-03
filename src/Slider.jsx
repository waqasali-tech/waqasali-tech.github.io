import { useEffect, useRef, useState } from 'react';
import Spatial from './Spatial';
import s from './site.module.css';

// Sliding carousel: eased track, staggered slide content, autoplay with progress bar, drag/swipe, dots, arrows.
export default function Slider({ slides, auto = 5500, label }) {
  const [i, setI] = useState(0), [hover, setHover] = useState(false), x0 = useRef(null);
  const n = slides.length, go = (k) => setI(((k % n) + n) % n);

  useEffect(() => {
    if (hover || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(i + 1), auto);
    return () => clearTimeout(t);
  }, [i, hover]);

  const up = (e) => {
    if (x0.current == null) return;
    const d = e.clientX - x0.current; x0.current = null;
    if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1));
  };

  return (
    <div className={s.slider} role="group" aria-roledescription="carousel" aria-label={label}
      onPointerEnter={() => setHover(true)} onPointerLeave={() => { setHover(false); x0.current = null; }}
      onPointerDown={(e) => { x0.current = e.clientX; }} onPointerUp={up}>
      <div className={s.track} style={{ transform: `translateX(-${i * 100}%)` }}>
        {slides.map((sl, k) => <div key={k} className={`${s.slide} ${k === i ? s.on : ''}`} aria-hidden={k !== i}>{sl}</div>)}
      </div>
      <div className={s.sliderBar}>
        <div className={s.dots}>{slides.map((_, k) => <button key={k} className={k === i ? s.dotOn : s.dot} onClick={() => go(k)} aria-label={`Slide ${k + 1}`} />)}</div>
        <div className={s.arrows}>
          <Spatial variant="ghost" onClick={() => go(i - 1)} aria-label="Previous slide">←</Spatial>
          <Spatial variant="ghost" onClick={() => go(i + 1)} aria-label="Next slide">→</Spatial>
        </div>
      </div>
      <div className={s.progress}><i key={`${i}${hover}`} style={{ animationDuration: `${auto}ms`, animationPlayState: hover ? 'paused' : 'running' }} /></div>
    </div>
  );
}
