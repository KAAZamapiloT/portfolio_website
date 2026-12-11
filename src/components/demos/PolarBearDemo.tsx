import { useState } from 'react';

export function PolarBearDemo() {
  const [state, setState] = useState('Patrol');
  const [hidden, setHidden] = useState(false);
  const [hp, setHp] = useState(100);
  return <div className="demo-box">
    <div className="flex flex-wrap gap-2">
      {['Patrol', 'Investigate', 'Chase', 'Attack'].map(s => (
        <span key={s} className={'rounded-md px-2 py-1 font-semibold text-sm ' + (s === state ? 'bg-yellow' : 'bg-white')}>{s}</span>
      ))}
    </div>
    <output>{hp === 0 ? 'Game over' : 'Enemy behavior · ' + state} / {hidden ? 'Hiding' : 'In the open'} / {hp} HP</output>
    <progress aria-label="Player health" max={100} value={hp} />
    <div className="demo-controls">
      <button disabled={!hp} onClick={() => setState('Investigate')}>Make noise</button>
      <button disabled={hidden || !hp} onClick={() => setState('Chase')}>Step into view</button>
      <button disabled={!hp} onClick={() => { setHidden(!hidden); setState('Patrol'); }}>{hidden ? 'Leave locker' : 'Hide'}</button>
      <button disabled={!['Chase', 'Attack'].includes(state) || !hp} onClick={() => { setState('Attack'); setHp(hp - 25); }}>Enemy catches you</button>
      <button onClick={() => { setHp(100); setHidden(false); setState('Patrol'); }}>Reset</button>
    </div>
  </div>;
}
