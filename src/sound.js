// Efek suara pendek, dibuat langsung oleh browser (tanpa file audio).
import { mem } from './storage.js';

let muted = mem.get('mute', false);
export const isMuted = () => muted;
export const toggleMute = () => { muted = !muted; mem.set('mute', muted); };

let ac;
function beep(f, d = .09, type = 'triangle', to = f, v = .12, at = 0) {
  if (muted) return;
  try {
    ac ||= new AudioContext(); if (ac.state === 'suspended') ac.resume().catch(() => {});
    const t = ac.currentTime + at, o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d);
  } catch {}
}
export const snd = { pop: () => beep(340, .1, 'triangle', 620), off: () => beep(420, .1, 'triangle', 240), no: () => beep(170, .16, 'square', 130, .05), go: () => beep(200, .35, 'sawtooth', 90, .05), win: () => [523, 659, 784, 1047].forEach((f, i) => beep(f, .16, 'triangle', f, .12, i * .09)), meh: () => [392, 330].forEach((f, i) => beep(f, .2, 'triangle', f, .1, i * .14)) };
