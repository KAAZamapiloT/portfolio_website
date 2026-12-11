import { useEffect, useRef, useState } from 'react';

const vertices = [
  [0, -50, 0], [-35, -10, -35], [35, -10, -35], [35, -10, 35], [-35, -10, 35], [0, 55, 0],
];
const faces = [
  [0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 1],
  [5, 2, 1], [5, 3, 2], [5, 4, 3], [5, 1, 4],
];
const colors = ['#9FE8CF', '#FFE98A', '#9FD8FF', '#FF8FC1', '#BFA8FF', '#FFF0F7', '#9FE8CF', '#FF8FC1'];

export function RasterizerDemo() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [spinning, setSpinning] = useState(!matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [wireframe, setWireframe] = useState(false);
  const [culling, setCulling] = useState(true);
  const [zoom, setZoom] = useState(300);
  const angle = useRef(0.7);

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d');
    if (!ctx) return;
    let id: number;
    let last = 0;
    function draw(time: number) {
      if (!ctx) return;
      if (last) angle.current += Math.min(time - last, 100) / 1000;
      last = time;
      const a = angle.current;
      const b = a * 0.65;
      const points = vertices.map(([x, y, z]) => {
        const u = x * Math.cos(a) + z * Math.sin(a);
        const v = z * Math.cos(a) - x * Math.sin(a);
        const depth = 190 + y * Math.sin(b) + v * Math.cos(b);
        const scale = zoom / depth;
        return { x: 160 + u * scale, y: 135 + (y * Math.cos(b) - v * Math.sin(b)) * scale, depth };
      });

      ctx.fillStyle = '#302440';
      ctx.fillRect(0, 0, 320, 270);
      ctx.fillStyle = '#57496a';
      for (let x = 8; x < 320; x += 16) {
        for (let y = 8; y < 270; y += 16) ctx.fillRect(x, y, 2, 2);
      }

      // Painter's algorithm for this convex shape. Positive depth grows away from the eye.
      const triangles = faces.map(([i,j,k], idx) => {
        const [p, q, r] = [points[i], points[j], points[k]];
        return { p, q, r, color: colors[idx], z: p.depth + q.depth + r.depth };
      }).sort((l, r) => r.z - l.z);

      for (const { p, q, r, color } of triangles) {
        const area = (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x);
        if (culling && area >= 0) continue;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        ctx.lineTo(r.x, r.y);
        ctx.closePath();
        ctx.fillStyle = color;
        if (!wireframe) ctx.fill();
        ctx.strokeStyle = wireframe ? '#ffe380' : '#302440';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
      if (spinning) id = requestAnimationFrame(draw);
    }
    draw(0);
    return () => cancelAnimationFrame(id);
  }, [spinning, wireframe, culling, zoom]);

  return <div className="demo-box">
    <div className="flex flex-col sm:flex-row gap-4 items-center">
      <canvas className="w-56" width="320" height="270" ref={canvas} aria-label="Perspective projection of a gem with eight triangular faces" />
      <div className="grid gap-3 w-full">
        <div className="demo-controls">
          <button onClick={() => setSpinning(!spinning)}>{spinning ? 'Pause' : 'Spin'}</button>
          <button aria-pressed={wireframe} onClick={() => setWireframe(!wireframe)}>Wireframe</button>
          <button aria-pressed={culling} onClick={() => setCulling(!culling)}>Back-face culling</button>
        </div>
        <label>Focal length · {zoom} px
          <input type="range" className="w-full block mt-2" min={180} max={400}
            value={zoom} onChange={e => setZoom(+e.target.value)} />
        </label>
      </div>
    </div>
    <p>Switch on wireframe, then toggle culling to see the hidden edges. This preview sorts faces by depth. Pixel uses a depth buffer.</p>
  </div>;
}
