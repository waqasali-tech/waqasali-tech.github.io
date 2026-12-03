import { Link } from 'react-router-dom';
import s from './site.module.css';

// Button with 3D tilt, magnetic pull, a glare that follows the pointer and a press-in.
export default function Spatial({ to, href, children, className = '', variant = 'solid', ...rest }) {
  const move = (e) => {
    if (e.pointerType === 'touch') return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${-py * 16}deg`); el.style.setProperty('--ry', `${px * 20}deg`);
    el.style.setProperty('--tx', `${px * 12}px`); el.style.setProperty('--ty', `${py * 9}px`);
    el.style.setProperty('--gx', `${(px + 0.5) * 100}%`); el.style.setProperty('--gy', `${(py + 0.5) * 100}%`);
  };
  const leave = (e) => ['--rx', '--ry', '--tx', '--ty'].forEach((p) => e.currentTarget.style.removeProperty(p));
  const p = { className: `${s.spatial} ${variant === 'ghost' ? s.ghost : ''} ${className}`, onPointerMove: move, onPointerLeave: leave, ...rest };
  const label = <span className={s.sLabel}>{children}</span>;
  if (to) return <Link to={to} {...p}>{label}</Link>;
  if (href) {
    const ext = !href.startsWith('mailto:');
    return <a href={href} {...(ext && { target: '_blank', rel: 'noreferrer noopener' })} {...p}>{label}</a>;
  }
  return <button type="button" {...p}>{label}</button>;
}
