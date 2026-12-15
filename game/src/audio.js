// audio.js — tiny WebAudio chimes, created lazily on first user gesture.

let context = null;
let muted = false;

function ensureContext() {
  if (!context) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    context = new Ctor();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(freq, start, length, type = 'sine', gain = 0.12) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  const t = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0, t);
  amp.gain.linearRampToValueAtTime(gain, t + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + length);
  osc.connect(amp).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + length + 0.05);
}

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

export function playFound(streak) {
  const base = 523 * Math.pow(1.059, Math.min(streak, 8));
  tone(base, 0, 0.22, 'sine', 0.14);
  tone(base * 1.5, 0.07, 0.28, 'sine', 0.12);
  tone(base * 2, 0.14, 0.34, 'triangle', 0.08);
}

export function playMiss() {
  tone(196, 0, 0.2, 'triangle', 0.1);
  tone(147, 0.09, 0.26, 'triangle', 0.09);
}

export function playHint() {
  tone(880, 0, 0.16, 'sine', 0.08);
  tone(1175, 0.1, 0.22, 'sine', 0.08);
}

export function playWin() {
  [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.42, 'triangle', 0.12));
}

export function playTick() {
  tone(1047, 0, 0.07, 'square', 0.035);
}
