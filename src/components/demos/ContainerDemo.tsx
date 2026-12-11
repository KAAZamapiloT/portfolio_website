import { useState } from 'react';

export function ContainerDemo() {
  const [running, setRunning] = useState(true);
  const [used, setUsed] = useState(16);
  const full = used === 64;
  return <div className="demo-box">
    <code>memory.max = 64 MiB</code>
    <progress aria-label="Simulated memory use" value={used} max={64} />
    <output>{running ? (full ? 'At the example limit' : 'Running') : 'Stopped'} · {used} / 64 MiB</output>
    <div className="demo-controls">
      <button disabled={!running || full} onClick={() => setUsed(used + 16)}>Use 16 MiB</button>
      <button onClick={() => { setRunning(!running); setUsed(running ? 0 : 16); }}>
        {running ? 'Stop' : 'Start'} container
      </button>
    </div>
    <p>This example stops allocating at the limit. On Linux, memory pressure can trigger reclaim or an out-of-memory kill.</p>
  </div>;
}
