import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { links } from './data';
import s from './site.module.css';

const NAV = [['Home', '/'], ['Projects', '/projects'], ['Experience', '/experience'], ['Skills', '/skills'], ['Contact', '/contact']];

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  const home = pathname === '/';
  return (
    <div className={s.shell}>
      <header className={s.nav}>
        <Link to="/" className={s.logo}><b>WA</b><em>Waqas Ali</em></Link>
        <nav><ul>{NAV.map(([l, to]) => (
          <li key={to}><NavLink to={to} end={to === '/'} className={({ isActive }) => (isActive ? s.navOn : '')}>{l}</NavLink></li>
        ))}</ul></nav>
      </header>
      <div key={pathname} className={s.route}><Outlet /></div>
      {!home && (
        <footer className={s.foot}>
          <span>© 2026 Waqas Ali</span>
          <span><a href={links.github} target="_blank" rel="noreferrer noopener">GitHub</a> · <a href={links.linkedin} target="_blank" rel="noreferrer noopener">LinkedIn</a> · <a href={`mailto:${links.email}`}>Email</a></span>
        </footer>
      )}
    </div>
  );
}
