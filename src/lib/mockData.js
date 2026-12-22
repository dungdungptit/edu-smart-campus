// Bộ sinh số ngẫu nhiên ổn định (cùng đầu vào → cùng dữ liệu) dùng cho dữ liệu minh hoạ.

export function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function rng(seed) {
  let a = typeof seed === 'string' ? hashStr(seed) : seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    int: (min, max) => Math.floor(next() * (max - min + 1)) + min,
    pick: (arr) => arr[Math.floor(next() * arr.length)],
  };
}

export function makeSeries(seed, n = 8, min = 20, max = 100) {
  const r = rng(seed);
  let v = r.int(min, max);
  return Array.from({ length: n }, () => {
    v = Math.max(min, Math.min(max, v + r.int(-14, 18)));
    return v;
  });
}

export const WEEK_LABELS = ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12'];
