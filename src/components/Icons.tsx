import { PROFILE } from '../data/portfolioData';

export function GitHubIcon() {
  return <svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor" aria-hidden="true">
    <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.61c.58.11.8-.25.8-.56v-2.16c-3.24.7-3.92-1.37-3.92-1.37-.53-1.35-1.29-1.71-1.29-1.71-1.05-.73.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.41-1.27.74-1.56-2.58-.29-5.29-1.29-5.29-5.74 0-1.27.45-2.3 1.2-3.11-.12-.29-.52-1.48.11-3.07 0 0 .97-.31 3.2 1.19a11.2 11.2 0 0 1 5.82 0c2.22-1.5 3.19-1.19 3.19-1.19.64 1.59.24 2.78.12 3.07.74.81 1.19 1.84 1.19 3.11 0 4.46-2.72 5.44-5.3 5.73.42.36.79 1.07.79 2.16v3.2c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/>
  </svg>;
}

export function SocialLinks() {
  return <>
    <a className="social" href={PROFILE.github} target="_blank" rel="noreferrer"><GitHubIcon />GitHub</a>
    <a className="social" href={PROFILE.linkedin} target="_blank" rel="noreferrer">
      <svg width="19" height="19" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d="M2 0h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2Zm2.6 3a1.6 1.6 0 1 0 .01 3.2A1.6 1.6 0 0 0 4.6 3ZM3.2 7.5H6V17H3.2zm4.7 0h2.8v1.3a3.4 3.4 0 0 1 3-1.6c2.8 0 3.4 1.9 3.4 4.4V17h-2.9v-4.8c0-1.3-.1-2.4-1.6-2.4s-1.8 1.1-1.8 2.3V17H7.9z"/>
      </svg>LinkedIn
    </a>
  </>;
}

export function Heart() {
  return <svg className="pixel-heart" aria-hidden="true" viewBox="0 0 15 13" shapeRendering="crispEdges">
    <path fill="currentColor" d="M2 0h4v1h1v1h1V1h1V0h4v1h1v1h1v4h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H8v1H7v-1H6v-1H5v-1H4V9H3V8H2V7H1V6H0V2h1V1h1z"/>
    <path fill="#fb548a" d="M2 1h4v1h1v1h1V2h1V1h4v1h1v4h-1v1h-1v1h-1v1h-1v1H9v1H8v1H7v-1H6v-1H5V9H4V8H3V7H2V6H1V2h1z"/>
    <path fill="#ff96b7" d="M2 1h4v1h1v1h1V2h1V1h3v1h1v3h-1v1h-1v1h-1v1H9v1H8v1H6V9H4V8H3V7H2V6H1V2h1z"/>
    <path fill="#fff" d="M3 2h2v1H4v1H3v1H2V3h1z"/>
  </svg>;
}

export function Folder() {
  return <svg className="section-icon" viewBox="0 0 24 21" shapeRendering="crispEdges" aria-hidden="true">
    <path fill="currentColor" d="M1 1h8v1h2v1h11v1h1v3h1v12h-1v1H1v-1H0V2h1z"/>
    <path fill="#f6b34b" d="M1 2h8v1h2v1h11v3H1z"/>
    <path fill="#fff0cd" d="M3 5h17v2H3z"/>
    <path fill="currentColor" d="M0 8h9V7h2V6h12v13H0z"/>
    <path fill="#ffd66c" d="M1 9h8V8h2V7h12v12H1z"/>
    <path fill="#fff4ad" d="M1 9h8V8h2V7h12v1H11v1H9v1H2v7H1z"/>
    <path fill="#ffab66" d="M1 18h21V9h1v10H1z"/>
    <path fill="#f46588" d="M9 11h2v1h2v-1h2v1h1v2h-1v1h-1v1h-1v1h-2v-1h-1v-1H9v-1H8v-2h1z"/>
  </svg>;
}
