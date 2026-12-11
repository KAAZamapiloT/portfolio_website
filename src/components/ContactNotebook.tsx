import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE, RESUMES } from '../data/portfolioData';
import { Cover } from './Projects';
import { SocialLinks } from './Icons';
import { playCutePop } from '../utils/audio';

export function ContactNotebook() {
  const [copy, setCopy] = useState<'idle' | 'success' | 'failed'>('idle');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      playCutePop();
      setCopy('success');
    } catch {
      setCopy('failed');
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title">
      <div className="window contact-window">
        <div className="title-bar"><span className="file"><Mail size={20} /> contact.txt</span></div>
        <div className="contact-body">
          <div>
            <h2 id="contact-title">Get in touch</h2>
            <p>I’m looking for C++ roles in systems, graphics, and game development.</p>
            <div className="email-row">
              <a href={'mailto:' + PROFILE.email}>{PROFILE.email}</a>
              <button type="button" className="square" aria-label="Copy email address" title="Copy email address" onClick={copyEmail}>
                {copy === 'success' ? <Check size={17} /> : <Copy size={17} />}
              </button>
              <span role="status">{copy === 'success' ? 'Copied!' : copy === 'failed' ? 'Select the email address to copy it.' : ''}</span>
            </div>
            <div className="links"><SocialLinks /></div>
          </div>
          <Cover index={7} />
        </div>
        <div className="resume-list">
          <strong>Resumes</strong>
          {RESUMES.map(res => <a key={res.file} href={res.file} target="_blank" rel="noreferrer">{res.name} <ArrowUpRight size={15} /></a>)}
        </div>
      </div>
    </section>
  );
}
