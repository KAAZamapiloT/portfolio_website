import { useEffect, useState } from 'react';
import { ArrowDown, Mail, MapPin, Minus, Square, Terminal, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { Heart, SocialLinks } from './Icons';
import { ChibiAvatar } from './ChibiAvatar';
import { playCutePop } from '../utils/audio';

type View = 'normal' | 'wide' | 'minimized' | 'closed';

export function Hero() {
  const [view, setView] = useState<View>('normal');

  useEffect(() => {
    const restore = (event: MouseEvent) => {
      if ((event.target as Element).closest('a[href="#hero"]')) setView('normal');
    };
    document.addEventListener('click', restore);
    return () => document.removeEventListener('click', restore);
  }, []);

  function change(next: View) {
    setView(next);
    playCutePop(720);
  }

  const minimized = view === 'minimized';
  const wide = view === 'wide';

  return (
    <section aria-label="About Uday" id="hero" className={'profile ' + view}>
      {view === 'closed' ? (
        <button type="button" className="btn" onClick={() => change('normal')}>
          <img src="/computer.svg" alt="" width="24" /> Reopen profile
        </button>
      ) : (
        <div className="window">
          <div className="title-bar">
            <span className="file"><Terminal size={21} strokeWidth={3} />about_me.exe</span>
            <div className="window-controls">
              <button type="button" aria-label={minimized ? 'Restore profile' : 'Minimize profile'}
                onClick={() => change(minimized ? 'normal' : 'minimized')}><Minus /></button>
              <button type="button" aria-label={wide ? 'Restore profile size' : 'Enlarge profile'}
                onClick={() => change(wide ? 'normal' : 'wide')}><Square /></button>
              <button type="button" aria-label="Close profile" onClick={() => change('closed')}><X /></button>
            </div>
          </div>
          {!minimized && <div className="intro">
            <div className="bio">
              <p className="greeting">Hi, I’m <Heart /></p>
              <h1>{PROFILE.name}</h1>
              <p className="role">C++ Systems &amp; Graphics Programmer</p>
              <p className="intro-text">I’m a final-year CS student at IIIT Vadodara. I build game engines, software renderers, and low-level tools in C++.</p>
              <div className="actions">
                <a className="btn primary" href="#projects" onClick={() => playCutePop()}>View projects <ArrowDown /></a>
                <a className="btn" href="#contact" onClick={() => playCutePop()}><Mail /> Contact me</a>
              </div>
              <div className="links"><SocialLinks /><span className="location"><MapPin size={18} /> India</span></div>
            </div>
            <ChibiAvatar />
          </div>}
        </div>
      )}
    </section>
  );
}
