import { useEffect, useState } from 'react';
import raw from '../data/usecases.json';
import { cap, classifyAction, classifyResult } from '../config/transactionTypes.js';
import { ROLE } from '../config/roles.js';

/** Dữ liệu đã chuẩn hoá: mỗi giao dịch kèm loại thao tác (xem / thao tác) và kiểu kết quả. */
export const GROUPS = raw.map((g, gi) => ({
  ...g,
  gi,
  usecases: g.usecases.map((u, fi) => ({
    ...u,
    gi,
    fi,
    tx: u.tx.map((t, ti) => ({ ...t, ti, text: cap(t.action), ...classifyAction(t.action), res: classifyResult(t.result) })),
  })),
}));

/** Nhóm chức năng của một vai trò — chỉ giữ use case thuộc vai trò đó (giữ nguyên chỉ số gi/fi). */
export function groupsFor(role) {
  return GROUPS.map((g) => ({ ...g, usecases: g.usecases.filter((u) => u.role === role) })).filter((g) => g.usecases.length);
}

/** Giao dịch tiêu biểu để mở sẵn: thao tác (nút) đầu tiên, nếu không có thì giao dịch đầu tiên. */
export function featuredTx(uc) {
  return (uc.tx.find((t) => !t.view) || uc.tx[0]).ti;
}

/**
 * Hash router:
 *   #/                              đăng nhập
 *   #/:role                         trang chủ của vai trò
 *   #/:role/g/:gi                   nhóm chức năng
 *   #/:role/g/:gi/f/:fi[/t/:ti][/kq] use case, giao dịch đang chọn, kq = đã thực hiện
 */
export function parseHash(h = window.location.hash) {
  const m = h.replace(/^#\/?/, '').split('/').filter(Boolean);
  const r = { role: null, gi: null, fi: null, ti: null, done: false };
  if (!m.length || !ROLE[m[0]]) return r;
  r.role = m[0];
  for (let i = 1; i < m.length; i++) {
    if (m[i] === 'kq') { r.done = true; continue; }
    const v = Number(m[i + 1]);
    if (Number.isNaN(v)) continue;
    if (m[i] === 'g') r.gi = v;
    if (m[i] === 'f') r.fi = v;
    if (m[i] === 't') r.ti = v;
    i++;
  }
  // Chỉ cho mở nhóm / use case thuộc vai trò đang đăng nhập.
  const g = GROUPS[r.gi];
  if (r.gi != null && (!g || !g.usecases.some((u) => u.role === r.role))) return { ...r, gi: null, fi: null, ti: null, done: false };
  if (r.fi != null && g.usecases[r.fi]?.role !== r.role) return { ...r, fi: null, ti: null, done: false };
  return r;
}

export function toHash({ role, gi, fi, ti, done }) {
  if (!role) return '#/';
  let h = `#/${role}`;
  if (gi != null) h += `/g/${gi}`;
  if (gi != null && fi != null) h += `/f/${fi}`;
  if (gi != null && fi != null && ti != null) h += `/t/${ti}`;
  if (done) h += '/kq';
  return h;
}

export function useRoute() {
  const [route, setRoute] = useState(parseHash);
  useEffect(() => {
    const on = () => setRoute(parseHash());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const go = (r) => { window.location.hash = toHash({ role: route.role, ...r }); };
  return [route, go];
}
