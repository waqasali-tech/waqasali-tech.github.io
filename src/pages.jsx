import { Link, useParams } from 'react-router-dom';
import Coverflow from './Coverflow';
import Spatial from './Spatial';
import { projects, experience, skills, certs, links, stack } from './data';
import s from './site.module.css';

const R = ({ i = 0, as: T = 'div', className = '', children, ...p }) => (
  <T className={`${s.rise} ${className}`} style={{ '--i': i }} {...p}>{children}</T>
);
const Head = ({ kicker, title, small, children }) => (
  <header>
    <R className={s.kick}>{kicker}</R>
    <R i={1} as="h1" className={`${s.title} ${small ? s.titleSm : ''}`}>{title}</R>
    {children && <R i={2} as="p" className={s.lead}>{children}</R>}
  </header>
);
const Chips = ({ items }) => <div className={s.chips}>{items.map((t) => <span key={t}>{t}</span>)}</div>;
const sl = (i) => ({ className: s.sl, style: { '--i': i } });

export function Projects() {
  return (
    <main className={s.pg}>
      <Head kicker="Projects" title="Selected work">Computer vision, machine learning, mobile and cloud. Open any project for the full story and its GitHub repository.</Head>
      <R i={3}><Coverflow /></R>
      <ul className={s.grid}>
        {projects.map((p, k) => (
          <R as="li" i={4 + (k % 3)} key={p.slug} style={{ '--i': 4 + (k % 3), listStyle: 'none' }}>
            <Link to={`/projects/${p.slug}`} className={s.card}>
              <span className={s.cNum}>{String(k + 1).padStart(2, '0')}</span>
              <h3 className={s.cTitle}>{p.title}</h3>
              <p className={s.cText}>{p.summary}</p>
              <Chips items={p.stack} />
              <span className={s.go}>View details →</span>
            </Link>
          </R>
        ))}
      </ul>
    </main>
  );
}

export function ProjectDetail() {
  const { slug } = useParams();
  const k = projects.findIndex((p) => p.slug === slug);
  if (k < 0) return <NotFound />;
  const p = projects[k], prev = projects[(k + projects.length - 1) % projects.length], next = projects[(k + 1) % projects.length];
  return (
    <main className={s.pg}>
      <R><Link to="/projects" className={s.back}>← All projects</Link></R>
      <div style={{ marginTop: 28 }}><Head kicker={p.kind} title={p.title} small>{p.summary}</Head></div>
      <div className={s.cols}>
        <R i={3}><h2 className={s.h3s}>What I built</h2>
          <ul className={s.pts}>{p.points.map((t) => <li key={t}>{t}</li>)}</ul></R>
        <R i={4}><h2 className={s.h3s}>Tech stack</h2><Chips items={p.stack} />
          <div className={s.actions}>
            {p.github
              ? <Spatial href={p.github}>View on GitHub ↗</Spatial>
              : <span className={s.note}>Repository link coming soon</span>}
            <Spatial to="/contact" variant="ghost">Discuss this project</Spatial>
          </div></R>
      </div>
      <R i={5} className={s.pn}>
        <Spatial to={`/projects/${prev.slug}`} variant="ghost">← {prev.title}</Spatial>
        <Spatial to={`/projects/${next.slug}`} variant="ghost">{next.title} →</Spatial>
      </R>
    </main>
  );
}

export function Experience() {
  return (
    <main className={s.pg}>
      <Head kicker="Experience" title="Where I've worked">Hands-on machine learning and a background in organised, client-facing support.</Head>
      <div className={s.expGrid}>
        {experience.map((e, k) => (
          <R i={3 + k} key={e.role}>
            <div className={s.glassExp}>
              <span className={s.mono}>{e.mono}</span>
              <h2>{e.role}</h2><p className={s.org}>{e.org}</p><p className={s.meta}>{e.meta}</p>
              <ul className={s.pts}>{e.points.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </R>
        ))}
      </div>
    </main>
  );
}

const CertTile = ({ c }) => {
  const body = (
    <>
      {c.slug ? <img src={`https://cdn.simpleicons.org/${c.slug}`} alt="" loading="lazy"
        onError={(e) => { e.currentTarget.replaceWith(Object.assign(document.createElement('b'), { textContent: c.name[0] })); }} /> : <b>{c.name[0]}</b>}
      <h3>{c.name}</h3><p>{c.issuer}</p>
      {c.link && <span className={s.go}>View credential ↗</span>}
    </>
  );
  return c.link
    ? <a className={s.glassCert} href={c.link} target="_blank" rel="noreferrer noopener">{body}</a>
    : <div className={s.glassCert}>{body}</div>;
};

const ROWS = [7, 6, 5, 4]; // pyramid of tiles, like a staggered honeycomb

export function Skills() {
  let at = 0;
  const rows = ROWS.map((c) => stack.slice(at, (at += c)));
  return (
    <main className={`${s.pg} ${s.stackPg}`}>
      <div className={s.glow} aria-hidden="true" />
      <R className={s.kick}>Skills</R>
      <R i={1} as="h1" className={s.stackTitle}>Tech stack</R>
      <div className={s.tiles}>
        {rows.map((row, ri) => (
          <div key={ri} className={s.trow}>
            {row.map(([name, slug, color], k) => (
              <R i={2 + (ri * 7 + k) * 0.3} key={name} className={s.tileWrap}>
                <div className={s.tile} style={{ '--b': `${(ri * 7 + k) * 0.37}s` }}>
                  {slug
                    ? <img src={`https://cdn.simpleicons.org/${slug}${color ? '/' + color : ''}`} alt="" loading="lazy"
                        onError={(e) => { e.currentTarget.replaceWith(Object.assign(document.createElement('b'), { textContent: name[0] })); }} />
                    : <b>{'{ }'}</b>}
                  <span>{name}</span>
                </div>
              </R>
            ))}
          </div>
        ))}
      </div>
      <R i={6}><h2 className={s.h3s} style={{ marginTop: 56 }}>Soft skills</h2><Chips items={skills[2][1]} /></R>
      <h2 className={s.h3s} style={{ marginTop: 64 }}>Certifications</h2>
      <div className={s.certGrid}>
        {certs.map((c, k) => <R i={7 + k} key={c.name}><CertTile c={c} /></R>)}
      </div>
    </main>
  );
}

export function Contact() {
  return (
    <main className={s.pg}>
      <Head kicker="Contact" title="Let's talk">Open to machine learning, computer vision and generative AI work. Pick whichever channel suits you.</Head>
      <div className={s.clist}>
        <R i={3}><Spatial href={`mailto:${links.email}`} className={s.wide}>Email · {links.email}</Spatial></R>
        <R i={4}><Spatial href={links.linkedin} variant="ghost" className={s.wide}>LinkedIn ↗</Spatial></R>
        <R i={5}><Spatial href={links.github} variant="ghost" className={s.wide}>GitHub ↗</Spatial></R>
        <R i={6}><Spatial href={links.site} variant="ghost" className={s.wide}>Live portfolio ↗</Spatial></R>
      </div>
    </main>
  );
}

export function NotFound() {
  return (
    <main className={s.pg}>
      <Head kicker="404" title="Page not found" />
      <R i={3} style={{ marginTop: 32 }}><Spatial to="/">Back home</Spatial></R>
    </main>
  );
}
