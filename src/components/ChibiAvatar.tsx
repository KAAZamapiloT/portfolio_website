import { useState } from 'react';
import confetti from 'canvas-confetti';
import { playCelebrationChime } from '../utils/audio';

const notes = [
  'Hello, world!',
  'Pixel started with a triangle.',
  'Try rotating the gem in Pixel!',
  'The cat is on a break.',
];

export function ChibiAvatar() {
  const [index, setIndex] = useState(-1);
  function greet(event: React.MouseEvent<HTMLButtonElement>) {
    setIndex(current => current === notes.length - 1 ? -1 : current + 1);
    playCelebrationChime();
    const r = event.currentTarget.getBoundingClientRect();
    void confetti({
      particleCount: 22, spread: 70, startVelocity: 20, ticks: 75, disableForReducedMotion: true,
      origin: { x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight },
      colors: ['#ff90b9', '#aa88fb', '#4bd4ac', '#ffe169'],
    });
  }
  return (
    <button type="button" className="portrait" onClick={greet} title="Say hi!" aria-label="Say hi to Uday">
      <img src="/desk.webp" width="1536" height="1024" alt="Pixel art of Uday coding beside a sleeping cat" />
      <span role="status">{notes[index]}</span>
    </button>
  );
}
