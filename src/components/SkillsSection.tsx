import { useState } from 'react';
import { ArrowUpRight, Cpu } from 'lucide-react';
import { PROJECTS, SKILLS } from '../data/portfolioData';
import { playCutePop } from '../utils/audio';
import type { Project } from '../types';

export function SkillsSection({ openProject }: { openProject: (p: Project) => void }) {
  const [skill, setSkill] = useState(SKILLS[0]);
  return (
    <section id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title"><Cpu className="section-icon" />Skills</h2>
      <div className="window skill-panel">
        <div className="skill-options" role="group" aria-label="Skill areas">
          {SKILLS.map(s => <button key={s.name} type="button" aria-pressed={skill === s}
            onClick={() => { playCutePop(); setSkill(s); }}>{s.name}</button>)}
        </div>
        <div className="skill-info" aria-live="polite">
          <ul className="tags">{skill.tools.map(t => <li key={t}>{t}</li>)}</ul>
          <p>{skill.text}</p>
          <div className="skill-links">
            {PROJECTS.filter(p => skill.projects.includes(p.title)).map(p => (
              <button key={p.title} type="button" aria-haspopup="dialog" onClick={() => openProject(p)}>
                {p.title} <ArrowUpRight size={18} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
