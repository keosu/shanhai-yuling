import type { El } from '../core/data';
/** 全部实时合成：五行对应五音(角徵宫商羽),另有风、鼓、金石、水火之声。 */
const TONE = [329.63, 392, 261.63, 293.66, 440]; // 木角 火徵 土宫 金商 水羽
let ac: AudioContext | null = null, meter: AnalyserNode, out: GainNode, wet: ConvolverNode, noise: AudioBuffer, muted = false, mood: 'calm' | 'battle' | 'off' = 'calm', beat = 0, nextAt = 0;

function boot() {
  if (ac) return; ac = new AudioContext(); const c = ac, lim = c.createDynamicsCompressor(); out = c.createGain(); out.gain.value = muted ? 0 : 0.5; out.connect(lim); lim.connect(c.destination); meter = c.createAnalyser(); meter.fftSize = 2048; lim.connect(meter);
  noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const ir = c.createBuffer(2, c.sampleRate * 2.4, c.sampleRate); for (let k = 0; k < 2; k++) { const b = ir.getChannelData(k); for (let i = 0; i < b.length; i++) b[i] = (Math.random() * 2 - 1) * (1 - i / b.length) ** 3.2; }
  wet = c.createConvolver(); wet.buffer = ir; const g = c.createGain(); g.gain.value = 0.32; wet.connect(g); g.connect(out);
  setInterval(music, 220); const w = src(0, 9e6, 'bandpass', 420, 420, 0.5), lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 0.09; lg.gain.value = 0.012; w.gain.value = 0.022; lfo.connect(lg); lg.connect(w.gain); lfo.start(); // 山风
}
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => { boot(); void ac?.resume(); }, { capture: true });
const env = (t: number, a: number, d: number, v: number) => { const g = ac!.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); g.connect(out); return g; };
function src(at: number, d: number, type: BiquadFilterType, f0: number, f1: number, q = 1) { const c = ac!, t = c.currentTime + at, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = noise; s.loop = true; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + Math.min(d, 60)); s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random()); if (d < 1e6) s.stop(t + d + 0.1); return g; }
const sweep = (at: number, d: number, type: BiquadFilterType, f0: number, f1: number, v: number, q = 1, a = 0.02) => { const t = ac!.currentTime + at, g = src(at, d, type, f0, f1, q); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + d); };
const osc = (at: number, f0: number, f1: number, d: number, v: number, type: OscillatorType = 'sine', rev = false, a = 0.004) => { const c = ac!, t = c.currentTime + at, o = c.createOscillator(), g = env(t, a, d, v); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + d * 0.6); o.connect(g); if (rev) g.connect(wet); o.start(t); o.stop(t + d + 0.1); };
/** 拨弦：基音加两个泛音，略带滑音 */
const pluck = (f: number, at = 0, v = 0.16) => { osc(at, f * 1.006, f, 1.5, v, 'triangle', true); osc(at, f * 2.003, f * 2, 0.7, v * 0.35, 'sine', true); osc(at, f * 3.01, f * 3, 0.32, v * 0.16, 'sine'); };
const bell = (f: number, at = 0, v = 0.12) => { for (const [m, a, d] of [[1, 1, 2.8], [2.4, 0.5, 1.8], [3.9, 0.3, 1.1], [5.4, 0.18, 0.7]]) osc(at, f * m, f * m, d, v * a, 'sine', true); };
const drum = (at = 0, v = 0.5, f = 92) => { osc(at, f, f * 0.42, 0.42, v, 'sine', true); sweep(at, 0.09, 'lowpass', 900, 200, v * 0.5); };

function music() {
  if (!ac || mood === 'off' || muted || document.hidden) return; const now = ac.currentTime; if (now < nextAt) return;
  const S = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33], r = () => S[Math.floor(Math.random() * S.length)];
  if (mood === 'calm') { pluck(r() * (Math.random() < 0.3 ? 0.5 : 1), 0, 0.055); if (Math.random() < 0.45) pluck(r(), 0.28, 0.04); nextAt = now + 1.4 + Math.random() * 2.2; }
  else { const b = beat++ % 8; if (b === 0 || b === 3) drum(0, 0.26, 70); if (b === 6) drum(0, 0.16, 110); if (b % 2 === 0) pluck(S[[0, 3, 4, 3, 1, 3, 5, 4][(beat >> 1) % 8]] * 0.5, 0, 0.06); nextAt = now + 0.3; }
}
const S = {
  note: (el: El, o = 1) => pluck(TONE[el] * o, 0, 0.2),
  /** 相生：两音相续；相克：两音并击 */
  sheng: (el: El) => { pluck(TONE[(el + 4) % 5], 0, 0.2); pluck(TONE[el], 0.12, 0.2); pluck(TONE[el] * 2, 0.24, 0.16); }, ke: (el: El) => { bell(TONE[el] * 1.5, 0, 0.16); },
  whoosh: (k = 1) => sweep(0, 0.32 / k, 'bandpass', 380, 2200 * k, 0.6, 1.2, 0.08), hit: (k = 1) => { drum(0, 0.6 * k, 120); sweep(0, 0.16, 'highpass', 1400, 500, 0.3 * k); },
  boom: () => { drum(0, 0.95, 74); osc(0, 52, 28, 1.1, 0.55, 'sine', true); sweep(0, 0.8, 'lowpass', 1500, 90, 0.6); }, metal: () => { for (const f of [1180, 1730, 2640, 3510]) osc(0, f, f * 0.995, 0.5, 0.05, 'triangle', true); sweep(0, 0.08, 'highpass', 5000, 3000, 0.18); },
  water: () => { sweep(0, 0.5, 'bandpass', 1500, 420, 0.4, 0.8); for (let i = 0; i < 5; i++) osc(i * 0.05, 420 + Math.random() * 500, 900 + Math.random() * 700, 0.1, 0.05); }, fire: () => { sweep(0, 0.85, 'lowpass', 1900, 260, 0.5, 0.7, 0.05); for (let i = 0; i < 8; i++) sweep(0.05 + Math.random() * 0.6, 0.03, 'highpass', 2600, 1800, 0.16); },
  vine: () => { sweep(0, 0.5, 'bandpass', 260, 900, 0.95, 3, 0.05); for (let i = 0; i < 6; i++) sweep(i * 0.05, 0.03, 'bandpass', 1400, 900, 0.2, 5); }, rock: () => { sweep(0, 0.4, 'lowpass', 700, 120, 0.6); drum(0, 0.4, 60); },
  roar: () => { for (const f of [62, 78, 95]) osc(0, f * 1.6, f, 1.2, 0.2, 'sawtooth', true, 0.12); sweep(0, 1.2, 'bandpass', 240, 420, 0.4, 1.6, 0.15); }, squeal: () => osc(0, 520, 820, 0.22, 0.13, 'sawtooth', true, 0.03),
  suck: () => sweep(0, 1.3, 'bandpass', 160, 1500, 0.95, 2.4, 0.9), sword: () => { sweep(0, 0.22, 'highpass', 3200, 6800, 0.16, 2); osc(0, 2300, 2900, 0.4, 0.035, 'triangle', true); }, shatter: () => { for (let i = 0; i < 10; i++) osc(Math.random() * 0.2, 1500 + Math.random() * 3000, 1200 + Math.random() * 2000, 0.25, 0.045, 'triangle', true); sweep(0, 0.4, 'highpass', 2600, 1500, 0.34); },
  bell: (el: El = 2) => bell(TONE[el] * 0.5, 0, 0.2), heal: () => { [0, 1, 2, 3].forEach((i) => pluck([523, 659, 784, 1047][i], i * 0.08, 0.1)); }, win: () => { [392, 440, 523.25, 587.33, 783.99].forEach((f, i) => pluck(f, i * 0.14, 0.2)); bell(196, 0.7, 0.2); drum(0.7, 0.6); }, lose: () => { [440, 392, 293.66, 220].forEach((f, i) => pluck(f, i * 0.32, 0.16)); },
  /** 连携：层数越高，音越高越密 */
  link: (el: El, n: number) => { const f = [261.63, 293.66, 329.63, 392, 440]; for (let i = 0; i <= Math.min(n, 4); i++) pluck(f[(el + i) % 5] * (1 + (n > 2 ? 1 : 0)), i * 0.07, 0.17); if (n > 1) bell(TONE[el] * 2, 0.1, 0.06 + n * 0.015); },
  dash: () => { sweep(0, 0.2, 'bandpass', 700, 3000, 0.45, 1.4, 0.02); osc(0, 660, 1320, 0.16, 0.05); }, evade: () => { bell(880, 0, 0.12); bell(1320, 0.07, 0.09); sweep(0, 0.9, 'bandpass', 2400, 300, 0.25, 2, 0.05); }, thud: (k = 1) => { drum(0, 0.5 * k, 84); sweep(0, 0.12, 'lowpass', 1200, 200, 0.25 * k); },
  wheel: () => { [261.63, 293.66, 329.63, 392, 440, 523.25].forEach((f, i) => { pluck(f, i * 0.12, 0.22); bell(f * 2, i * 0.12, 0.05); }); osc(0, 60, 120, 1.4, 0.3, 'sine', true, 0.8); }, break: () => { drum(0, 0.8, 100); for (const f of [900, 1400, 2100, 3300, 4700]) osc(Math.random() * 0.05, f, f * 0.7, 0.6, 0.05, 'triangle', true); sweep(0, 0.3, 'highpass', 5200, 1600, 0.3); }, gate: () => { osc(0, 98, 196, 1.2, 0.2, 'sine', true, 0.5); [392, 523.25, 659.25].forEach((f, i) => bell(f, 0.2 + i * 0.16, 0.07)); }, chime: (i = 0) => pluck([523.25, 587.33, 659.25, 783.99, 880][i % 5], 0, 0.1),
  click: () => pluck(880, 0, 0.06), grass: () => sweep(0, 0.09, 'highpass', 3200, 2200, 0.022), stone: () => sweep(0, 0.05, 'bandpass', 900, 500, 0.05, 1.5), splash: () => sweep(0, 0.2, 'bandpass', 1300, 520, 0.09),
};
/** 未激活音频时静默跳过 */
export const sfx = new Proxy(S, { get: (o, k) => (...a: never[]) => { if (ac && !muted && ac.state === 'running') (o as never as Record<string, (...x: never[]) => void>)[k as string](...a); } }) as typeof S;
export const setMood = (m: typeof mood) => { mood = m; beat = 0; nextAt = 0; };
export const toggleMute = () => { muted = !muted; if (ac) out.gain.setTargetAtTime(muted ? 0 : 0.5, ac.currentTime, 0.05); return muted; };

/** 当前输出峰值，调试用 */
export const level = () => { if (!ac) return -1; const b = new Float32Array(2048); meter.getFloatTimeDomainData(b); return Math.max(...b.map(Math.abs)); };
