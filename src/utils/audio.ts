let context: AudioContext | undefined;
let enabled = false;

export function setSoundEnabled(next: boolean) {
  enabled = next;
  if (enabled) playCutePop();
  else void context?.suspend();
}

function tone(frequency: number, delay: number, length: number) {
  if (!enabled || !window.AudioContext) return;
  context ??= new AudioContext();
  if (context.state === 'suspended') void context.resume();
  const osc = context.createOscillator();
  const gain = context.createGain();
  const start = context.currentTime + delay;
  osc.type = 'sine';
  osc.frequency.setValueAtTime(frequency, start);
  osc.frequency.exponentialRampToValueAtTime(frequency * 1.25, start + length);
  gain.gain.setValueAtTime(0.045, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + length);
  osc.connect(gain).connect(context.destination);
  osc.start(start);
  osc.stop(start + length);
}

export function playCutePop(frequency = 790) {
  tone(frequency, 0, 0.08);
}

export function playCelebrationChime() {
  [523, 659, 784, 1047].forEach((freq, i) => tone(freq, i * 0.08, 0.25));
}
