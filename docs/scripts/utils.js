// Helpers for the samples, available to them as `Utils`.

// Adapted from http://indiegamr.com/generate-repeatable-random-numbers-in-js/
let _seed = Date.now();

export function srand(seed) {
  _seed = seed;
}

export function rand(min = 0, max = 1) {
  _seed = (_seed * 9301 + 49297) % 233280;
  return min + (_seed / 233280) * (max - min);
}

const round = (value) => Math.round(value * 100) / 100;

/**
 * Random complex values, as `{real, imag}` points.
 * @param {{count?: number, real?: [number, number], imag?: [number, number]}} [config]
 */
export function points(config = {}) {
  const {count = 8, real = [0, 3], imag = [-3, 3]} = config;
  const data = [];
  for (let i = 0; i < count; ++i) {
    data.push({real: round(rand(real[0], real[1])), imag: round(rand(imag[0], imag[1]))});
  }
  return data;
}

/**
 * Normalized impedance of a series RLC load over a frequency sweep:
 * z = (R + j(wL - 1/(wC))) / Z0.
 * @param {{r: number, l: number, c: number, z0?: number, from: number, to: number, count?: number}} config
 *   resistance in ohms, inductance in henries, capacitance in farads, frequencies in hertz
 */
export function rlcSweep({r, l, c, z0 = 50, from, to, count = 50}) {
  const data = [];
  for (let i = 0; i < count; ++i) {
    // logarithmic steps between `from` and `to`
    const f = from * Math.pow(to / from, i / (count - 1));
    const w = 2 * Math.PI * f;
    data.push({real: round(r / z0), imag: round((w * l - 1 / (w * c)) / z0)});
  }
  return data;
}

const COLORS = ['#36a2eb', '#ff6384', '#4bc0c0', '#ff9f40', '#9966ff', '#ffcd56', '#c9cbcf'];

export function color(index) {
  return COLORS[index % COLORS.length];
}

export function transparentize(value, opacity = 0.5) {
  const alpha = Math.round(opacity * 255).toString(16).padStart(2, '0');
  return value + alpha;
}
