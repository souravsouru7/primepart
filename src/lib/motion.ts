export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

/**
 * Turns a steady 0…last scroll value into moves that start slowly, stop
 * firmly and rest on every whole number.
 * `rest` is the share of each step spent standing still.
 */
export function settle(value: number, last: number, rest = 0.45) {
  const v = clamp(value, 0, last);
  const base = Math.floor(v);
  const t = clamp((v - base - rest / 2) / (1 - rest));
  return base + t * t * t * (t * (t * 6 - 15) + 10);
}
