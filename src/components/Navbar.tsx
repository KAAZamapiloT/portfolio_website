import { useEffect, useRef, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { RESUMES } from '../data/portfolioData';
import { LoFiPlayer } from './LoFiPlayer';
import { playCutePop } from '../utils/audio';

const pages = [
  ['hero', 'Home'], ['projects', 'Projects'], ['skills', 'Skills'],
  ['work', 'Experience'], ['contact', 'Contact'],
];

export function Navbar() {
  const [active, setActive] = useState('hero');
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = pages.map(([id]) => document.getElementById(id)!);
    const sync = () => {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const visible = sections.filter(el => el.getBoundingClientRect().top <= 140);
      setActive(bottom ? 'contact' : visible[visible.length - 1]?.id || 'hero');
    };
    const observer = new ResizeObserver(sync);
    observer.observe(document.body);
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    sync();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);

  function visit() {
    playCutePop();
    setOpen(false);
  }

  return (
    <header className="site-header" ref={header} onKeyDown={e => {
      if (open && e.key === 'Escape') { setOpen(false); menu.current?.focus(); }
    }}>
      <div className="shell nav-inner">
        <a className="brand" href="#hero" aria-label="Uday Singh, home" onClick={visit}>
          <img src="/computer.svg" width="42" height="39" alt="" />
          <span>uday<span className="brand-dot">.</span>dev</span>
        </a>
        <nav id="nav" className={open ? 'open' : ''} aria-label="Main">
          {pages.map(([id, title]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined} onClick={visit}>{title}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <LoFiPlayer />
          <a className="btn resume" href={RESUMES[0].file} download="Uday-Singh-Resume.pdf" onClick={visit}>
            <Download size={18} strokeWidth={2.5} /> Resume
          </a>
          <button type="button" ref={menu} className="square mobile-menu" aria-controls="nav"
            aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
            onClick={() => setOpen(!open)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
