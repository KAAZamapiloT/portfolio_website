import { useState } from 'react';

const presets = [
  { name: 'Neon night', prompt: 'Light the city with purple neon and add blue fog.', plan: { sky: '#302440', fog: '#7974f5', light: '#ff9abf', actor: 'tower' } },
  { name: 'Sunset ruins', prompt: 'Place stone pillars in warm sunset light.', plan: { sky: '#ff9792', fog: '#f5c9ba', light: '#ffe380', actor: 'pillar' } },
];

export function CanvasDemo() {
  const [preset, setPreset] = useState(presets[0]);
  const { sky, light, fog, actor } = preset.plan;
  return <div className="demo-box">
    <div className="demo-controls">
      {presets.map(p => <button key={p.name} aria-pressed={p === preset} onClick={() => setPreset(p)}>{p.name}</button>)}
    </div>
    <p>“{preset.prompt}”</p>
    <svg viewBox="0 0 360 110" role="img" aria-label={preset.name} className="rounded-lg">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={sky} /><stop offset="1" stopColor={fog} />
        </linearGradient>
      </defs>
      <rect width="360" height="110" fill="url(#sky)" />
      <circle cx="166" cy="54" r="30" fill={light} />
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} x={i * 27} y={56 - 10 * Math.sin(i * 1.5)} width="28" height="70" fill={fog} opacity=".6" />
      ))}
      {[0, 37, 75, 250, 310].map((x, i) => {
        const y = 14 + (i * 19) % 54;
        return <g key={x} fill="#302440">
          <rect x={x} y={y} width="25" height="102" />
          {actor === 'tower' ? <path stroke={light} strokeWidth="3" d={'M' + (x + 1) + ' ' + y + 'v60m9 -50h9m-9 8h9m-9 8h9'} /> :
            <rect x={x - 4} y={y - 6} width="33" height="8" />}
        </g>;
      })}
      <rect y="98" width="360" height="12" fill="#302440" />
    </svg>
    <details>
      <summary className="cursor-pointer text-sm font-bold mb-2">Example JSON plan</summary>
      <pre>{JSON.stringify(preset.plan, null, 2)}</pre>
    </details>
    <p>These two presets use sample plans stored in the browser. They make no AI or Unreal Engine calls.</p>
  </div>;
}
