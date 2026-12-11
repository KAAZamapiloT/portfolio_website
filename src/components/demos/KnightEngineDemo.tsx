import { useEffect, useState, useRef } from 'react';

export function KnightEngineDemo() {
  const [running, setRunning] = useState(!matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [count, setCount] = useState(3);
  const [position, setPosition] = useState(0);
  const [event, setEvent] = useState('Scene loaded');
  const lastFrame = useRef(0);

  useEffect(() => {
    if (!running) return;
    let id: number;
    function frame(time: number) {
      const elapsed = lastFrame.current ? Math.min(time - lastFrame.current, 100) : 0;
      lastFrame.current = time;
      setPosition(x => (x + elapsed * 0.002) % (2 * Math.PI));
      id = requestAnimationFrame(frame);
    }
    id = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(id); lastFrame.current = 0; };
  }, [running]);

  return <div className="demo-box">
    <svg viewBox="0 0 320 84" className="rounded-lg bg-ink" role="img" aria-label={count + ' objects moving through the scene'}>
      {Array.from({ length: count }, (_, i) => <rect key={i} x={12 + i * 27}
        y={34 + Math.sin(position + i * .8) * 22} width="16" height="16"
        fill={['#ff9abf', '#ffe380', '#a6edce'][i % 3]} />)}
    </svg>
    <div className="demo-controls">
      <button disabled={count >= 11} onClick={() => { setCount(count + 1); setEvent('Object added'); }}>Add object</button>
      <button onClick={() => { setEvent(running ? 'Paused' : 'Resumed'); setRunning(!running); }}>{running ? 'Pause' : 'Resume'}</button>
      <button onClick={() => { setCount(3); setPosition(0); setEvent('Scene reset'); }}>Reset</button>
    </div>
    <output>{event} · {count} objects</output>
    <p>The animation uses the time between browser frames to update each object’s position.</p>
  </div>;
}
