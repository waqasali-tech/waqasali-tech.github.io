'use client';
import { useEffect, useRef, useState } from 'react';
import s from './AgentsAtWork.module.css';
import { createEngine } from './engine';
import Intro from './Intro';
import Hero from './Hero';
import Coverflow from './Coverflow';
import { Link } from 'react-router-dom';
import Spatial from './Spatial';
import { projects as ALL, links, stack, experience, certs } from './data';

// Every block is real, server-rendered HTML: data-block + exactly one .fill child.
function B({ as: T = 'div', agent, log, code, className, plain, fillClass, children }) {
  return (
    <T data-block="" data-agent={agent} data-log={log} data-code={code} className={className}>
      <div className={fillClass ? `${s.fill} ${s.plain} ${fillClass}` : plain ? `${s.fill} ${s.plain}` : s.fill}>{children}</div>
    </T>
  );
}

function CertBody({ c }) {
  const body = (
    <>
      {c.slug ? <img src={`https://cdn.simpleicons.org/${c.slug}`} alt="" loading="lazy"
        onError={(e) => { e.currentTarget.replaceWith(Object.assign(document.createElement('b'), { textContent: c.name[0] })); }} /> : <b>{c.name[0]}</b>}
      <h3 className={s.h3}>{c.name}</h3><p>{c.issuer}</p>
      {c.link && <span className={s.more}>View credential ↗</span>}
    </>
  );
  return c.link ? <a className={s.cardLink} href={c.link} target="_blank" rel="noreferrer noopener">{body}</a> : <div>{body}</div>;
}
const CONTACTS = [
  { label: 'Email', sub: links.email, slug: 'gmail', href: `mailto:${links.email}` },
  { label: 'LinkedIn', sub: 'waqasali-tech', slug: 'linkedin', href: links.linkedin },
  { label: 'GitHub', sub: 'waqasali-tech', slug: 'github', color: 'ffffff', href: links.github },
  { label: 'Contact page', sub: 'Send a message', slug: null, to: '/contact' },
];
function ContactBody({ c }) {
  const body = (
    <>
      {c.slug ? <img src={`https://cdn.simpleicons.org/${c.slug}${c.color ? '/' + c.color : ''}`} alt="" loading="lazy"
        onError={(e) => { e.currentTarget.replaceWith(Object.assign(document.createElement('b'), { textContent: c.label[0] })); }} /> : <b>→</b>}
      <h3 className={s.h3}>{c.label}</h3><p>{c.sub}</p><span className={s.more}>Open ↗</span>
    </>
  );
  return c.to
    ? <Link to={c.to} className={s.cardLink}>{body}</Link>
    : <a className={s.cardLink} href={c.href} {...(!c.href.startsWith('mailto:') && { target: '_blank', rel: 'noreferrer noopener' })}>{body}</a>;
}
const TILE_ROWS = [7, 6, 5, 4].map((n, i, all) => stack.slice(all.slice(0, i).reduce((x, y) => x + y, 0), all.slice(0, i + 1).reduce((x, y) => x + y, 0)));
const HOME = ['yolov8-object-detection', 'smart-helmet-detection', 'diabetes-prediction', 'gcp-serverless'].map((x) => ALL.find((p) => p.slug === x));

export default function AgentsAtWork() {
  const root = useRef(null), layer = useRef(null), logEl = useRef(null), api = useRef(null);
  const fast = useRef(typeof sessionStorage !== 'undefined' && !!sessionStorage.getItem('introSeen')); // returning visitor
  const [ready, setReady] = useState(false); // flips when the intro's wipe opens

  useEffect(() => {
    if (!ready) return; // the swarm waits for the intro
    const t = setTimeout(() => { // let the hero reveal play, then the swarm takes over
      api.current = createEngine({
        root: root.current, layer: layer.current, logEl: logEl.current, styles: s,
        forcePlay: new URLSearchParams(location.search).has('play'), // ?play = never hand over
      });
    }, fast.current ? 900 : 3800);
    return () => { clearTimeout(t); api.current?.destroy(); api.current = null; }; // cancels everything
  }, [ready]);

  return (
    <main className={s.page} ref={root}>
      <Intro onStart={() => setReady(true)} />
      <Hero go={ready} />
      <div className={s.inner}>
        <section data-section="" id="stats" className={s.sec}>
          <div className={s.stats}>
            <B log="placed the GPA" code={'<Stat value="3.5 / 4.0" />'}><b className={s.num}>3.5 / 4.0</b><span>GPA</span></B>
            <B log="placed the internship" code={'<Stat value="8 weeks" />'}><b className={s.num}>8 weeks</b><span>ML internship</span></B>
            <B agent="Data" log="placed the dataset size" code={'<Stat value="79,000" />'}><b className={s.num}>79,000</b><span>records cleaned</span></B>
          </div>
        </section>

        <section data-section="" id="projects" className={s.sec}>
          <B plain log="typed the projects title" code={'<H2>Selected projects</H2>'}><h2 data-type="" className={s.h2}>Selected projects</h2></B>
          <B plain log="built the project slider" code={'<Coverflow />'}><Coverflow /></B>
          <div className={s.grid}>
            {HOME.map((p) => (
              <B key={p.slug} agent={p.slug === 'yolov8-object-detection' ? 'Codex' : undefined} log={`built the ${p.title} card`} code={`<Project slug="${p.slug}" />`}>
                <Link to={`/projects/${p.slug}`} className={s.cardLink}>
                  <h3 className={s.h3}>{p.title}</h3><p>{p.summary}</p>
                  <small className={s.tags}>{p.stack.join(' · ')}</small>
                  <span className={s.more}>View details →</span>
                </Link>
              </B>
            ))}
          </div>
          <div className={s.moreRow}><Spatial to="/projects">All projects →</Spatial></div>
        </section>

        <section data-section="" id="experience" className={s.sec}>
          <B plain log="typed the experience title" code={'<H2>Experience</H2>'}><h2 data-type="" className={s.h2}>Experience</h2></B>
          <div className={s.expRow}>
            {experience.map((e) => (
              <B key={e.role} className={s.glassBlock} fillClass={s.glassFill} log={`built the ${e.role} card`} code={`<Role org="${e.org}" />`}>
                <Link to="/experience" className={s.cardLink}>
                  <span className={s.mono}>{e.mono}</span>
                  <h3 className={s.h3}>{e.role}</h3><p className={s.org}>{e.org} · {e.meta}</p>
                  <p>{e.summary}</p><span className={s.more}>View details →</span>
                </Link>
              </B>
            ))}
          </div>
        </section>

        <section data-section="" id="skills" className={`${s.sec} ${s.skillsSec}`}>
          <B plain log="typed the skills title" code={'<H2>Skills & certifications</H2>'}><h2 data-type="" className={s.h2}>Skills &amp; certifications</h2></B>
          <div className={s.tileRows}>
            {TILE_ROWS.map((row, ri) => (
              <div key={ri} className={s.tileRow}>
                {row.map(([name, slug, color]) => (
                  <B key={name} className={s.tileBlock} fillClass={s.tileFill} log={`built the ${name} tile`} code={`<Tile name="${name}" />`}>
                    {slug
                      ? <img src={`https://cdn.simpleicons.org/${slug}${color ? '/' + color : ''}`} alt="" loading="lazy"
                          onError={(e) => { e.currentTarget.replaceWith(Object.assign(document.createElement('b'), { textContent: name[0] })); }} />
                      : <b>{'{ }'}</b>}
                    <span>{name}</span>
                  </B>
                ))}
              </div>
            ))}
          </div>
          <div className={s.certRow}>
            {certs.map((c) => (
              <B key={c.name} className={s.glassBlock} fillClass={s.glassFill} log={`built the ${c.name} certificate`} code={`<Cert name="${c.name}" />`}>
                <CertBody c={c} />
              </B>
            ))}
          </div>
        </section>

        <section data-section="" id="contact" className={s.sec}>
          <B plain log="typed the contact title" code={'<H2>Get in touch</H2>'}><h2 data-type="" className={s.h2}>Get in touch</h2></B>
          <div className={s.linkRow}>
            {CONTACTS.map((c) => (
              <B key={c.label} className={s.glassBlock} fillClass={s.glassFill} log={`built the ${c.label} link`} code={`<ContactLink to="${c.label}" />`}>
                <ContactBody c={c} />
              </B>
            ))}
          </div>
        </section>
      </div>

      <div className={s.layer} ref={layer} aria-hidden="true" />
      <ol className={s.log} ref={logEl} aria-hidden="true" />
      <div className={s.ctl}>
        <button onClick={() => api.current?.skip()}>Skip</button>
        <button onClick={() => api.current?.rebuild()}>Rebuild</button>
      </div>
    </main>
  );
}
