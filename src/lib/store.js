import { useEffect, useState } from 'react';
import raw from '../../data.json';
import { transactionMeta } from '../config/transactionTypes.js';
import { detectEntity } from './mockData.js';

/** Dữ liệu đã chuẩn hoá: mỗi giao dịch kèm kiểu UI, mỗi tính năng kèm thực thể chính. */
export const GROUPS = raw.map((g, gi) => ({
  ...g,
  gi,
  usecases: g.usecases.map((u, fi) => ({
    ...u,
    gi,
    fi,
    entity: detectEntity(`${u.name} ${u.overview}`, u.trans.join(' ')),
    tx: u.trans.map((t, ti) => ({ text: t, ti, ...transactionMeta(t) })),
  })),
}));

export const TOTALS = {
  groups: GROUPS.length,
  features: GROUPS.reduce((s, g) => s + g.usecases.length, 0),
  transactions: GROUPS.reduce((s, g) => s + g.usecases.reduce((a, u) => a + u.trans.length, 0), 0),
};

/** Hash router: #/  ·  #/g/:gi  ·  #/g/:gi/f/:fi  ·  #/g/:gi/f/:fi/t/:ti */
export function parseHash(h = window.location.hash) {
  const m = h.replace(/^#\/?/, '').split('/');
  const r = { gi: null, fi: null, ti: null };
  for (let i = 0; i < m.length; i += 2) {
    const v = Number(m[i + 1]);
    if (Number.isNaN(v)) continue;
    if (m[i] === 'g') r.gi = v;
    if (m[i] === 'f') r.fi = v;
    if (m[i] === 't') r.ti = v;
  }
  if (r.gi != null && !GROUPS[r.gi]) return { gi: null, fi: null, ti: null };
  return r;
}

export function toHash({ gi, fi, ti }) {
  let h = '#/';
  if (gi != null) h += `g/${gi}`;
  if (gi != null && fi != null) h += `/f/${fi}`;
  if (gi != null && fi != null && ti != null) h += `/t/${ti}`;
  return h;
}

export function useRoute() {
  const [route, setRoute] = useState(parseHash);
  useEffect(() => {
    const on = () => setRoute(parseHash());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const go = (r) => { window.location.hash = toHash(r); };
  return [route, go];
}
