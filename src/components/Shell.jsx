import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Avatar, EmptyState, Icon, cx } from './ui/index.jsx';
import { GROUPS, groupsFor } from '../lib/store.js';
import { groupIconName } from '../config/transactionTypes.js';
import { ROLE } from '../config/roles.js';

function norm(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
}

/** Biểu trưng dạng huy hiệu — hình tròn là có chủ đích (con dấu/huy hiệu trường). */
export function Crest({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="19" fill="var(--color-brand-600)" />
      <circle cx="20" cy="20" r="15.5" fill="none" stroke="var(--color-sun-500)" strokeWidth="1.2" />
      <path d="M11 17.5 20 13l9 4.5-9 4.5-9-4.5Z" fill="#fff" />
      <path d="M14.5 19.5v4.2c0 1.5 2.5 2.8 5.5 2.8s5.5-1.3 5.5-2.8v-4.2L20 22.3l-5.5-2.8Z" fill="#fff" opacity=".85" />
      <path d="M28 18v5" stroke="var(--color-sun-500)" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function UtilityBar() {
  const links = ['Cổng đào tạo', 'Thư viện số', 'E-learning', 'Email', 'Lịch học', 'Hỗ trợ'];
  return (
    <div className="hidden h-9 shrink-0 items-center gap-6 bg-brand-600 px-6 text-[12.5px] font-medium text-white md:flex">
      <span className="font-bold tracking-wide">EN</span>
      <span className="h-3.5 w-px bg-white/30" />
      <span className="flex items-center gap-1.5 text-white/90"><Icon name="Phone" size={13} />1900 6868</span>
      <nav className="ml-auto flex items-center gap-5" aria-label="Liên kết nhanh">
        {links.map((l) => <a key={l} className="text-white/90 hover:text-white hover:underline underline-offset-4">{l}</a>)}
      </nav>
    </div>
  );
}

export function Sidebar({ route, go, open, onClose }) {
  const [q, setQ] = useState('');
  const me = ROLE[route.role];
  const mine = useMemo(() => groupsFor(route.role), [route.role]);
  const list = useMemo(() => {
    const n = norm(q.trim());
    if (!n) return mine;
    return mine.filter((g) => norm(g.name).includes(n) || g.usecases.some((u) => norm(u.name).includes(n)));
  }, [q, mine]);

  const nav = (r) => { go(r); onClose(); };
  const content = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-ink-200 px-5 py-4">
        <Crest size={42} />
        <div className="min-w-0 leading-tight">
          <p className="text-[16px] font-extrabold uppercase tracking-tight text-brand-600">EduSmart Campus</p>
          <p className="mt-0.5 text-[11.5px] font-medium text-ink-500">Nền tảng học tập & thư viện số</p>
        </div>
        <button onClick={onClose} className="ml-auto grid h-9 w-9 place-items-center rounded-[4px] text-ink-600 hover:bg-ink-100 lg:hidden" aria-label="Đóng menu"><Icon name="X" /></button>
      </div>

      <div className="px-4 py-3">
        <div className="relative">
          <Icon name="Search" size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tìm chức năng…" aria-label="Tìm chức năng"
            className="h-10 w-full rounded-[4px] bg-ink-50 pl-9 pr-3 text-sm ring-1 ring-inset ring-ink-200 placeholder:text-ink-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500" />
        </div>
      </div>

      <nav className="scroll-thin flex-1 overflow-y-auto px-3 pb-4" aria-label="Điều hướng chính">
        <button onClick={() => nav({ gi: null })} className={cx('mb-1 flex w-full items-center gap-3 rounded-[4px] px-3 py-2.5 text-left text-sm font-bold transition-colors', route.gi == null ? 'bg-brand-600 text-white' : 'text-ink-800 hover:bg-ink-50')}>
          <Icon name="LayoutDashboard" size={17} />Trang chủ
        </button>
        <p className="px-3 pt-4 pb-2 text-[12.5px] font-semibold text-ink-400">Chức năng của {me.label.toLowerCase()}</p>
        {list.length === 0 && <EmptyState title="Không tìm thấy" desc="Thử từ khoá ngắn hơn." />}
        {list.map((g) => {
          const active = route.gi === g.gi;
          return (
            <div key={g.gi} className="mb-0.5">
              <button onClick={() => nav({ gi: g.gi })} title={g.name} aria-current={active ? 'page' : undefined}
                className={cx('group relative flex w-full items-start gap-3 rounded-[4px] px-3 py-2.5 text-left transition-colors duration-200', active ? 'bg-brand-50 text-brand-700' : 'text-ink-700 hover:bg-ink-50 hover:text-ink-900')}>
                {active && <span className="absolute inset-y-1.5 left-0 w-[3px] rounded-r bg-brand-600" />}
                <Icon name={groupIconName(g.name)} size={16} className={cx('mt-0.5 shrink-0', active ? 'text-brand-600' : 'text-ink-400 group-hover:text-ink-700')} />
                <span className={cx('min-w-0 flex-1 text-[13px] leading-snug line-clamp-2', active ? 'font-bold' : 'font-medium')}>{g.name}</span>
              </button>
              {active && (
                <ul className="mb-1 ml-9 border-l border-ink-200">
                  {g.usecases.map((u) => (
                    <li key={u.fi}>
                      <button onClick={() => nav({ gi: g.gi, fi: u.fi })} className={cx('block w-full px-3 py-1.5 text-left text-[12.5px] leading-snug', route.fi === u.fi ? 'font-bold text-brand-700' : 'text-ink-600 hover:text-ink-900')}>{u.name}</button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      <div className="border-t border-ink-200 px-5 py-4">
        <div className="flex items-center gap-3">
          <Avatar text={me.initials} size={36} />
          <div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-ink-900">{me.name}</p><p className="truncate text-xs text-ink-500">{me.label} · {me.unit}</p></div>
          <button onClick={() => nav({ role: null })} className="text-ink-400 hover:text-brand-600" aria-label="Đăng xuất" title="Đăng xuất"><Icon name="LogOut" size={16} /></button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-[296px] shrink-0 border-r border-ink-200 bg-white">{content}</aside>
      <div className={cx('fixed inset-0 z-50 lg:hidden', open ? 'pointer-events-auto' : 'pointer-events-none')} aria-hidden={!open}>
        <div onClick={onClose} className={cx('absolute inset-0 bg-ink-900/50 transition-opacity duration-300', open ? 'opacity-100' : 'opacity-0')} />
        <aside className={cx('absolute inset-y-0 left-0 w-[86%] max-w-[320px] bg-white shadow-lift transition-transform duration-300 ease-out', open ? 'translate-x-0' : '-translate-x-full')}>{content}</aside>
      </div>
    </>
  );
}

export function Topbar({ route, go, onMenu, onSearch }) {
  const me = ROLE[route.role];
  const g = route.gi != null ? GROUPS[route.gi] : null;
  const f = g && route.fi != null ? g.usecases[route.fi] : null;
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-ink-200 bg-white px-4 sm:px-8">
      <button onClick={onMenu} className="grid h-10 w-10 place-items-center rounded-[4px] text-ink-800 hover:bg-ink-100 lg:hidden" aria-label="Mở menu"><Icon name="Menu" /></button>
      <nav className="flex min-w-0 items-center gap-2 text-[13.5px]" aria-label="Breadcrumb">
        <button onClick={() => go({ gi: null })} className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap font-medium text-ink-500 hover:text-brand-600 sm:flex"><Icon name="House" size={15} />Trang chủ</button>
        {g && <><Icon name="ChevronRight" size={14} className="hidden shrink-0 text-ink-300 sm:block" />
          <button onClick={() => go({ gi: g.gi })} className={cx('truncate', f ? 'max-w-[260px] font-medium text-ink-500 hover:text-brand-600' : 'font-bold text-ink-900')}>{g.name}</button></>}
        {f && <><Icon name="ChevronRight" size={14} className="shrink-0 text-ink-300" /><span className="truncate font-bold text-ink-900">{f.name}</span></>}
      </nav>
      <div className="ml-auto flex items-center gap-1.5">
        <button onClick={onSearch} className="hidden h-10 w-64 items-center gap-2 whitespace-nowrap rounded-[4px] bg-ink-50 px-3 text-[13px] text-ink-400 ring-1 ring-inset ring-ink-200 transition hover:ring-ink-300 2xl:flex">
          <Icon name="Search" size={15} /><span className="truncate">Tìm chức năng, thao tác…</span><kbd className="ml-auto whitespace-nowrap rounded-[3px] bg-white px-1.5 text-[11px] font-semibold text-ink-500 ring-1 ring-ink-200">Ctrl K</kbd>
        </button>
        <button onClick={onSearch} className="grid h-10 w-10 place-items-center rounded-[4px] text-ink-700 hover:bg-ink-100 2xl:hidden" aria-label="Tìm kiếm"><Icon name="Search" /></button>
        <button className="relative grid h-10 w-10 place-items-center rounded-[4px] text-ink-700 hover:bg-ink-100" aria-label="Thông báo, 3 chưa đọc">
          <Icon name="Bell" size={19} /><span className="absolute right-1.5 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white ring-2 ring-white">3</span>
        </button>
        <div className="ml-1 hidden shrink-0 items-center gap-2.5 border-l border-ink-200 pl-3 sm:flex">
          <Avatar text={me.initials} size={34} />
          <div className="whitespace-nowrap leading-tight"><p className="text-[13px] font-bold text-ink-900">{me.name}</p><p className="text-[11.5px] text-ink-500">{me.label}</p></div>
        </div>
      </div>
    </header>
  );
}

export function CommandPalette({ open, onClose, go, role }) {
  const [q, setQ] = useState('');
  const ref = useRef(null);
  useEffect(() => { if (open) { setQ(''); setTimeout(() => ref.current?.focus(), 30); } }, [open]);
  const results = useMemo(() => {
    const n = norm(q.trim());
    if (!n) return [];
    const out = [];
    groupsFor(role).forEach((g) => g.usecases.forEach((u) => {
      if (norm(u.name).includes(n)) out.push({ kind: 'f', label: u.name, sub: g.name, r: { gi: g.gi, fi: u.fi }, icon: groupIconName(g.name) });
      u.tx.forEach((t) => { if (norm(t.text).includes(n)) out.push({ kind: 't', label: t.text, sub: u.name, r: { gi: g.gi, fi: u.fi, ti: t.ti }, icon: t.icon }); });
    }));
    return out.slice(0, 12);
  }, [q, role]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-ink-900/50 p-4 pt-[12vh] animate-fade-in" onClick={onClose}>
      <div className="w-full max-w-xl overflow-hidden rounded-[6px] bg-white shadow-lift animate-fade-up" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Tìm kiếm nhanh">
        <div className="flex items-center gap-3 border-b border-ink-200 px-4">
          <Icon name="Search" className="text-brand-600" />
          <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Escape' && onClose()} placeholder="Gõ để tìm chức năng hoặc thao tác…" className="h-14 flex-1 bg-transparent text-[15px] focus:outline-none" />
          <kbd className="rounded-[3px] px-1.5 text-[11px] font-semibold text-ink-500 ring-1 ring-ink-200">Esc</kbd>
        </div>
        <div className="scroll-thin max-h-[50vh] overflow-y-auto p-2">
          {!q && <p className="px-3 py-6 text-center text-sm text-ink-500">Ví dụ: “xuất báo cáo”, “duyệt”, “gợi ý”</p>}
          {q && results.length === 0 && <EmptyState title="Không có kết quả" desc={`Không tìm thấy “${q}”.`} />}
          {results.map((x, i) => (
            <button key={i} onClick={() => { go(x.r); onClose(); }} className="flex w-full items-center gap-3 rounded-[4px] px-3 py-2.5 text-left hover:bg-ink-50">
              <span className={cx('grid h-8 w-8 shrink-0 place-items-center rounded-[4px]', x.kind === 'f' ? 'bg-brand-50 text-brand-600' : 'bg-ink-100 text-ink-600')}><Icon name={x.icon} size={16} /></span>
              <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-ink-900">{x.label}</span><span className="block truncate text-xs text-ink-500">{x.sub}</span></span>
              <span className="text-[11px] font-semibold text-ink-400">{x.kind === 'f' ? 'Chức năng' : 'Thao tác'}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
