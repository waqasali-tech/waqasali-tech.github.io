'use client';
import s from './Hero.module.css';

const ROLES = ['Machine Learning', 'Computer Vision', 'Generative AI', 'Deep Learning'];
const NAME = ['Waqas', 'Ali'];

// Reveals start when `go` flips true (the intro wipe opening).
export default function Hero({ go }) {
  return (
    <section id="top" className={`${s.hero} ${go ? s.go : ''}`}>
      <div className={s.top}>
        <h2 className={s.roles}>
          {ROLES.map((r, i) => (
            <span key={r} className={s.line}><span className={s.word} style={{ '--i': i }}>{r}</span></span>
          ))}
        </h2>
        <p className={s.desc}>
          I build intelligent systems that see, learn and ship, from YOLOv8 detection to cloud-deployed AI.
          AI undergraduate at UMT Lahore.
        </p>
      </div>

      <div className={s.portrait}><img src="/portrait.jpg" alt="Waqas Ali" /></div>
      <div className={s.fade} />

      <h1 className={s.name} aria-label="Waqas Ali">
        {NAME.map((line, li) => (
          <span key={line} className={s.nameLine} aria-hidden="true">
            {line.split('').map((ch, i) => (
              <span key={i} className={s.letter} style={{ '--i': i, '--d': `${li * 240}ms` }}>{ch}</span>
            ))}
          </span>
        ))}
      </h1>

      <div className={s.cue}>Scroll to enter</div>
    </section>
  );
}
