import { BriefcaseBusiness } from 'lucide-react';
import { TIMELINE } from '../data/portfolioData';

export function WorkTimeline() {
  return (
    <section id="work" aria-labelledby="work-title">
      <h2 id="work-title"><BriefcaseBusiness className="section-icon" />Experience</h2>
      <ol className="window history">
        {TIMELINE.map(entry => (
          <li key={entry.title}>
            <div className="when">{entry.time}</div>
            <div>
              <h3>{entry.title}</h3>
              <strong>{entry.organization}</strong>
              {entry.link && <a className="history-link" href={entry.link.url} target="_blank" rel="noreferrer">
                {entry.link.label} ↗
              </a>}
              <p>{entry.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
