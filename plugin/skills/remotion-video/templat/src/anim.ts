import {Easing, interpolate, spring} from 'remotion';
import {FPS} from './timing';

export const clamp01 = (x: number): number => Math.min(1, Math.max(0, x));
export const lerp = (a: number, b: number, k: number): number => a + (b - a) * k;
export const rad = (deg: number): number => (deg * Math.PI) / 180;

const easeIO = Easing.bezier(0.4, 0, 0.2, 1);
const easeOut = Easing.bezier(0.16, 1, 0.3, 1);

/** Kemajuan 0..1 dari detik a ke b (ease in-out). */
export const ramp = (t: number, a: number, b: number): number => easeIO(clamp01((t - a) / (b - a)));
/** Seperti ramp tetapi cepat di awal lalu melambat. */
export const rampOut = (t: number, a: number, b: number): number => easeOut(clamp01((t - a) / (b - a)));
/** Linear tanpa easing. */
export const lin = (t: number, a: number, b: number): number => clamp01((t - a) / (b - a));

/** Kurva overshoot halus (anticipation/settle ala lemo-opuscar). */
export const back = (t: number, a: number, b: number, s = 1.4): number => {
  const u = clamp01((t - a) / (b - a)) - 1;
  return 1 + u * u * ((s + 1) * u + s);
};

/** Kurva pegas analitik 0..1 dengan pantulan lembut (dari lemo-opuscar core/lib.js). */
export const springCurve = (t: number, at: number, k = 7, z = 0.42): number => {
  const dt = Math.max(0, t - at);
  return 1 - Math.exp(-z * k * dt) * Math.cos(k * Math.sqrt(1 - z * z) * dt * 1.6);
};

/** Interpolasi kubik monoton Fritsch-Carlson untuk jalur multi-titik tanpa overshoot liar. */
export const monotone = (keyPoints: [number, number][]): ((t: number) => number) => {
  const n = keyPoints.length;
  const xs = keyPoints.map((p) => p[0]);
  const ys = keyPoints.map((p) => p[1]);
  if (n === 0) return () => 0;
  if (n === 1) return () => ys[0];
  const d: number[] = [];
  const m = new Array<number>(n).fill(0);
  for (let i = 0; i < n - 1; i++) {
    d.push((ys[i + 1] - ys[i]) / Math.max(0.0001, xs[i + 1] - xs[i]));
  }
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  }
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) {
      m[i] = 0;
      m[i + 1] = 0;
      continue;
    }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const s = a * a + b * b;
    if (s > 9) {
      const scale = 3 / Math.sqrt(s);
      m[i] = scale * a * d[i];
      m[i + 1] = scale * b * d[i];
    }
  }
  return (t: number) => {
    if (t <= xs[0]) return ys[0];
    if (t >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && t > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const u = (t - xs[i]) / h;
    const u2 = u * u;
    const u3 = u2 * u;
    return (
      (2 * u3 - 3 * u2 + 1) * ys[i] +
      (u3 - 2 * u2 + u) * h * m[i] +
      (-2 * u3 + 3 * u2) * ys[i + 1] +
      (u3 - u2) * h * m[i + 1]
    );
  };
};

/** Pegas 0..~1 mulai pada detik `at`. damping kecil = membal. */
export const pop = (t: number, at: number, damping = 12): number =>
  spring({frame: Math.max(0, Math.round((t - at) * FPS)), fps: FPS, config: {damping, stiffness: 140}});

/** Nilai pada kunci waktu (detik naik tegas). */
export const keys = (t: number, ts: number[], vs: number[]): number =>
  interpolate(t, ts, vs, {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeIO});
