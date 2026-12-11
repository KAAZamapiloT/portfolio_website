import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Play, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { CATEGORIES, type Category, type Project } from '../types';
import { playCutePop } from '../utils/audio';
import { Folder, GitHubIcon } from './Icons';
import { PolarBearDemo } from './demos/PolarBearDemo';
import { CanvasDemo } from './demos/CanvasDemo';
import { KnightEngineDemo } from './demos/KnightEngineDemo';
import { RasterizerDemo } from './demos/RasterizerDemo';
import { AllocatorDemo } from './demos/AllocatorDemo';
import { SqlDemo } from './demos/SqlDemo';
import { ContainerDemo } from './demos/ContainerDemo';

const demos = {
  rasterizer: RasterizerDemo, sql: SqlDemo, engine: KnightEngineDemo,
  canvas: CanvasDemo, allocator: AllocatorDemo, polarbear: PolarBearDemo, container: ContainerDemo,
};
const featured = 3;

export function Cover({ index }: { index: number }) {
  // Read one cell of the two by four illustration sheet, with a small bleed at each seam.
  const x = index % 2 ? 99.5 : 0.5;
  const y = 0.25 + Math.floor(index / 2) * (99.5 / 3);
  return <div className="cover" aria-hidden="true" style={{ backgroundPosition: x + '% ' + y + '%' }} />;
}

export function Projects({ openProject }: { openProject: (p: Project) => void }) {
  const [category, setCategory] = useState<Category>('All');
  const [expanded, setExpanded] = useState(false);
  const firstExtra = useRef<HTMLButtonElement>(null);
  const projects = category === 'All'
    ? PROJECTS.slice(0, expanded ? PROJECTS.length : featured)
    : PROJECTS.filter(p => p.categories.includes(category));

  function toggle() {
    playCutePop();
    setExpanded(!expanded);
    requestAnimationFrame(() => {
      if (expanded) document.getElementById('projects')?.scrollIntoView();
      else {
        firstExtra.current?.closest('article')?.scrollIntoView({ block: 'start' });
        firstExtra.current?.focus({ preventScroll: true });
      }
    });
  }

  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="section-head">
        <h2 id="projects-title"><Folder />Projects</h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {CATEGORIES.map(c => <button type="button" key={c} aria-pressed={category === c}
            onClick={() => { playCutePop(); setCategory(c); setExpanded(c === 'All'); }}>{c}</button>)}
        </div>
      </div>
      <div className="project-grid" id="gallery">
        {projects.map((project, index) => (
          <article className="project window" key={project.repo}>
            <Cover index={project.cover} />
            <div className="card-body">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="tags">{project.stack.map(s => <li key={s}>{s}</li>)}</ul>
              <div className="card-links">
                <button type="button" aria-haspopup="dialog" ref={index === featured ? firstExtra : undefined}
                  aria-label={'Explore ' + project.title} onClick={() => { playCutePop(); openProject(project); }}>
                  <Play size={15} fill="currentColor" /> Explore
                </button>
                <a href={PROFILE.github + '/' + project.repo} target="_blank" rel="noreferrer" aria-label={project.title + ' source on GitHub'}>
                  <GitHubIcon />Source<ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="sr-only" role="status">Showing {projects.length} projects in {category}</p>
      {category === 'All' && <button type="button" className="btn more" aria-controls="gallery" aria-expanded={expanded} onClick={toggle}>
        {expanded ? <>Show fewer <ChevronUp /></> : <>View all {PROJECTS.length} projects <ChevronDown /></>}
      </button>}
    </section>
  );
}

export function ProjectDialog({ project, close }: { project: Project; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const Demo = demos[project.demo];
  const repo = PROFILE.github + '/' + project.repo;

  // Close the native dialog before React removes it so focus returns to the opener.
  useLayoutEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);

  return (
    <dialog className="window project-dialog" ref={dialog} aria-labelledby="detail-name"
      onCancel={close} onClick={event => { if (event.target === dialog.current) close(); }}>
      <div className="dialog-inner">
        <div className="title-bar">
          <span className="file"><Folder />project_details</span>
          <div className="window-controls">
            <button type="button" onClick={close} aria-label="Close project"><X /></button>
          </div>
        </div>
        <div className="details">
          <div className="detail-head">
            <h2 id="detail-name">{project.title}</h2>
            <a className="social" href={repo} target="_blank" rel="noreferrer"><GitHubIcon />Source<ArrowUpRight size={16}/></a>
          </div>
          <p>{project.detail}</p>
          {project.evidence && <p className="evidence">{project.evidence.text}{' '}
            <a href={repo + project.evidence.link} target="_blank" rel="noreferrer">{project.evidence.label} ↗</a>
          </p>}
          <div className="demo">
            <h3>Interactive preview</h3>
            <p className="demo-caption">This browser simulation illustrates the idea. The C++ project runs separately.</p>
            <Demo />
          </div>
        </div>
      </div>
    </dialog>
  );
}
