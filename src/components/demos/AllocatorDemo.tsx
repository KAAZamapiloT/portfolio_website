import { useState } from 'react';

const capacity = 384;
const size = 48;

export function AllocatorDemo() {
  const [mode, setMode] = useState<'Linear' | 'Pool'>('Linear');
  const [used, setUsed] = useState(128);
  const [slots, setSlots] = useState([true, true, false, false, false, false, false, false]);
  const linear = mode === 'Linear';
  const bytes = linear ? used : slots.filter(Boolean).length * size;

  function allocate() {
    if (linear) setUsed(used + 32);
    else {
      const free = slots.indexOf(false);
      setSlots(slots.map((occupied, i) => i === free || occupied));
    }
  }

  return <div className="demo-box">
    <div className="demo-controls">
      {(['Linear', 'Pool'] as const).map(m => (
        <button key={m} aria-pressed={mode === m} onClick={() => setMode(m)}>{m} allocator</button>
      ))}
    </div>
    <output>{bytes} / {capacity} bytes used</output>
    {linear ? <progress aria-label="Bytes in use" max={capacity} value={bytes} /> :
      <div className="grid grid-cols-4 gap-2">
        {slots.map((taken, i) => (
          <button key={i} onClick={() => setSlots(slots.map((s, j) => j === i ? false : s))}
            aria-label={(taken ? 'Free slot ' : 'Empty slot ') + i} disabled={!taken} aria-pressed={taken}>
            {taken ? '48 B' : 'Free'}
          </button>
        ))}
      </div>}
    <div className="demo-controls">
      <button onClick={allocate} disabled={bytes + (linear ? 32 : size) > capacity}>Allocate {linear ? 32 : size} B</button>
      <button onClick={() => linear ? setUsed(0) : setSlots(slots.map(() => false))}>Reset</button>
    </div>
    <p>{linear ? 'Each allocation moves the pointer forward. Reset returns it to the start of the buffer.'
      : 'Click an occupied slot to free it. The next allocation can reuse that space.'}</p>
  </div>;
}
