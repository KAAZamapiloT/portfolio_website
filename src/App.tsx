import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Projects, ProjectDialog } from './components/Projects';
import { SkillsSection } from './components/SkillsSection';
import { WorkTimeline } from './components/WorkTimeline';
import { ContactNotebook } from './components/ContactNotebook';
import { Heart } from './components/Icons';
import type { Project } from './types';

export default function App() {
  const [project, setProject] = useState<Project | null>(null);

  return (
    <>
      <a className="skip" href="#main">Skip to portfolio</a>
      <Navbar />
      <main id="main" className="shell">
        <Hero />
        <Projects openProject={setProject} />
        <SkillsSection openProject={setProject} />
        <WorkTimeline />
        <ContactNotebook />
      </main>
      <footer className="shell">
        <span>Made with <Heart /> by Uday Singh</span>
        <a href="#hero">Back to top <ArrowUp size={17} /></a>
      </footer>
      {project && <ProjectDialog project={project} close={() => setProject(null)} />}
    </>
  );
}
