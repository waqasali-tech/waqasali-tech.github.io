'use client';
import { useEffect, useState } from 'react';
import s from './Intro.module.css';

const WORD = 'PORTFOLIO'.split('');
const SUMMARY = "I'm an AI undergraduate at UMT Lahore with hands-on experience in Machine Learning, Deep Learning and Computer Vision. Top performer in Generative AI development.";
const TAGS = [['Machine Learning', '#D41514'], ['Computer Vision', '#CDCBCA'], ['Generative AI', '#D41514'], ['Cloud & Docker', '#CDCBCA'], ['Flutter Apps', '#D41514']];
const PLAY_MS = 10200; // length of the intro before the circular wipe

// types text out after `delay` ms
function Typed({ text, delay, speed = 22 }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let i = 0, t;
    const start = setTimeout(function tick() { i += 1; setN(i); if (i < text.length) t = setTimeout(tick, speed); }, delay);
    return () => { clearTimeout(start); clearTimeout(t); };
  }, []);
  return <>{text.slice(0, n)}</>;
}

// Plays once, then calls onStart() as the wipe opens so the hero can begin.
export default function Intro({ onStart }) {
  const [phase, setPhase] = useState('play'); // play -> in -> out -> gone

  useEffect(() => {
    const skip = matchMedia('(prefers-reduced-motion: reduce)').matches ||
      new URLSearchParams(location.search).has('nointro') ||
      !!sessionStorage.getItem('introSeen'); // only the first visit of a session
    if (skip) { setPhase('gone'); onStart(); return; }
    const html = document.documentElement, prev = html.style.overflow;
    html.style.overflow = 'hidden'; // no scrolling while the intro plays
    html.dataset.intro = '';       // hides the site nav
    const t = setTimeout(() => setPhase((p) => (p === 'play' ? 'in' : p)), PLAY_MS);
    const esc = (e) => { if (e.key === 'Escape') setPhase((p) => (p === 'play' ? 'in' : p)); };
    addEventListener('keydown', esc);
    return () => { clearTimeout(t); removeEventListener('keydown', esc); html.style.overflow = prev; delete html.dataset.intro; };
  }, []);

  useEffect(() => {
    if (phase === 'out') {
      document.documentElement.style.overflow = ''; delete document.documentElement.dataset.intro;
      sessionStorage.setItem('introSeen', '1'); onStart();
    }
  }, [phase]);

  if (phase === 'gone') return null;
  const wipeEnd = () => setPhase((p) => (p === 'in' ? 'out' : p === 'out' ? 'gone' : p));

  return (
    <div className={`${s.intro} ${phase === 'out' ? s.out : ''}`}>
      {phase !== 'out' && (
        <>
          <div className={s.stage} aria-hidden="true">
            <div className={s.glow} />
            <div className={s.labels}><span>AI Undergraduate</span><span>&amp;</span><span>Generative AI Developer</span></div>
            <div className={s.word}>
              {WORD.map((ch, i) => <span key={i} className={s.ch} data-ch={ch} style={{ '--i': i }}>{ch}</span>)}
            </div>
            <div className={s.portrait}><img src="/portrait.jpg" alt="" /></div>
            <div className={s.hi}>Hi I am</div>
            <div className={s.who}>Waqas Ali</div>
            <div className={s.panel}>
              <h3>Professional Summary</h3>
              <p><Typed text={SUMMARY} delay={5500} /></p>
            </div>
            <ul className={s.tags}>
              {TAGS.map(([t, c], i) => <li key={t} style={{ '--i': i, '--c': c, '--n': t.length }}><span>{t}</span></li>)}
            </ul>
          </div>
          <div className={s.flash} />
          <button className={s.skip} onClick={() => setPhase((p) => (p === 'play' ? 'in' : p))}>Skip intro →</button>
        </>
      )}
      <div className={`${s.wipe} ${phase === 'in' ? s.wipeIn : phase === 'out' ? s.wipeOut : ''}`} onAnimationEnd={wipeEnd} />
    </div>
  );
}
