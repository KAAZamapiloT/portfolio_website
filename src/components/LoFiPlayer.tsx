import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { setSoundEnabled } from '../utils/audio';

const melody = [262, 330, 440, 330, 294, 392, 523, 392, 330, 440, 587, 440, 262, 392, 523, 392];

export function LoFiPlayer() {
  const [playing, setPlaying] = useState(false);
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (!playing) return;
    let step = 0;
    const timer = window.setInterval(() => {
      const ctx = audio.current;
      if (!ctx || document.hidden) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = melody[step++ % melody.length];
      gain.gain.setValueAtTime(0.032, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.58);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    }, 350);
    return () => clearInterval(timer);
  }, [playing]);

  useEffect(() => () => { void audio.current?.close(); }, []);

  function toggle() {
    if (!window.AudioContext) return;
    audio.current ??= new AudioContext();
    if (playing) void audio.current.suspend();
    else void audio.current.resume();
    setPlaying(!playing);
    setSoundEnabled(!playing);
  }

  const label = playing ? 'Mute music and sounds' : 'Play chiptune and enable sounds';
  return (
    <button className="square audio" onClick={toggle} type="button" aria-label={label} title={label} aria-pressed={playing}>
      {playing ? <Volume2 size={20} /> : <VolumeX size={20} />}
    </button>
  );
}
