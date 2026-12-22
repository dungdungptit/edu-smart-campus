import React, { useEffect, useMemo, useState } from 'react';
import { Avatar, Badge, BarChart, Button, Icon, cx } from './ui/index.jsx';
import { GROUPS, featuredTx, groupsFor } from '../lib/store.js';
import { groupIconName } from '../config/transactionTypes.js';
import { ROLE, ROLES } from '../config/roles.js';
import { sampleRows, sampleSpec, toneOf } from '../config/samples.js';
import { WEEK_LABELS, makeSeries } from '../lib/mockData.js';
import { TxWorkspace } from './screens/Screens.jsx';
import { Crest } from './Shell.jsx';

const GridBg = ({ id }) => (
  <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
    <defs><pattern id={id} width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0v32" fill="none" stroke="rgb(255 255 255 / 0.05)" /></pattern></defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>
);

/* ================= Đăng nhập ================= */
export function LoginPage({ go }) {
  return (
    <div className="scroll-thin h-full overflow-y-auto bg-ink-50">
    <div className="flex min-h-full flex-col">
      <div className="h-1.5 bg-sun-500" />
      <div className="mx-auto grid w-full max-w-[1080px] flex-1 items-center gap-10 px-6 py-12 lg:grid-cols-[1fr_520px]">
        <div className="animate-fade-up">
          <Crest size={64} />
          <h1 className="mt-6 text-[40px] leading-[1.1]">EduSmart Campus</h1>
          <p className="mt-3 max-w-[44ch] text-[16px] leading-relaxed text-ink-600">Nền tảng học tập & thư viện số dành cho sinh viên, giảng viên, cố vấn học tập, thủ thư và cán bộ quản trị.</p>
          <ul className="mt-8 space-y-3 text-[14px] text-ink-700">
            {[['ShieldCheck', 'Mỗi tài khoản chỉ thấy chức năng thuộc vai trò của mình'], ['Lock', 'Đăng nhập một lần cho Cổng đào tạo, E-learning và Thư viện số']].map(([ic, t]) => (
              <li key={t} className="flex items-center gap-2.5"><Icon name={ic} size={17} className="text-brand-600" />{t}</li>
            ))}
          </ul>
        </div>
        <section className="rounded-[6px] border border-ink-200 border-t-[3px] border-t-brand-600 bg-white p-6 shadow-soft animate-fade-up sm:p-8" aria-label="Đăng nhập">
          <h2 className="text-[24px]">Đăng nhập</h2>
          <p className="mt-1 text-[14px] text-ink-500">Chọn tài khoản để tiếp tục</p>
          <div className="mt-6 space-y-2.5">
            {ROLES.map((r) => (
              <button key={r.key} onClick={() => go({ role: r.key, gi: null })} className="group flex w-full items-center gap-3.5 rounded-[4px] p-3.5 text-left ring-1 ring-ink-200 transition hover:bg-brand-50/50 hover:ring-brand-500">
                <Avatar text={r.initials} size={42} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[15px] font-bold text-ink-900">{r.name}</span>
                  <span className="block truncate text-[12.5px] text-ink-500">{r.unit}</span>
                </span>
                <Badge tone="brand" icon={r.icon}>{r.label}</Badge>
                <Icon name="ArrowRight" size={17} className="text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
    </div>
  );
}

/* ================= Trang chủ theo vai trò ================= */
export function Overview({ role, go }) {
  const me = ROLE[role];
  const groups = useMemo(() => groupsFor(role), [role]);
  const ucs = groups.flatMap((g) => g.usecases);
  const txCount = ucs.reduce((s, u) => s + u.tx.length, 0);
  const tasks = ucs.slice(0, 3);
  return (
    <div>
      <section className="relative overflow-hidden bg-brand-600 text-white">
        <GridBg id="grid-hero" />
        <div className="relative mx-auto flex max-w-[1240px] flex-col gap-8 px-5 py-12 sm:px-10 lg:flex-row lg:items-end">
          <div className="flex-1 animate-fade-up">
            <p className="text-[14px] font-medium text-white/80">Thứ Hai, 07/12/2026 · Học kỳ I, tuần 15</p>
            <h1 className="mt-3 text-[36px] leading-[1.1] !text-white sm:text-[46px]">Xin chào, {me.name}</h1>
            <p className="mt-3 text-[15.5px] text-white/85">{me.label} · {me.unit}</p>
          </div>
          <div className="flex shrink-0 divide-x divide-white/20 rounded-[4px] border border-white/25">
            {[[groups.length, 'Nhóm chức năng'], [ucs.length, 'Chức năng'], [txCount, 'Thao tác']].map(([v, k]) => (
              <div key={k} className="px-6 py-3.5"><p className="text-[28px] font-extrabold leading-none tabular-nums">{v}</p><p className="mt-1 text-[12px] text-white/70">{k}</p></div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        <section className="relative z-10 -mt-6 grid gap-4 md:grid-cols-3">
          {tasks.map((u, i) => (
            <button key={u.stt} onClick={() => go({ gi: u.gi, fi: u.fi })} className="group flex items-start gap-4 rounded-[6px] border border-ink-200 border-t-[3px] border-t-brand-600 bg-white p-5 text-left shadow-soft transition hover:shadow-lift animate-fade-up" style={{ animationDelay: `${80 + i * 60}ms` }}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[4px] bg-brand-50 text-brand-600"><Icon name={groupIconName(GROUPS[u.gi].name)} size={21} /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-bold leading-snug text-ink-900 group-hover:text-brand-700">{u.name}</span>
                <span className="mt-1 block text-[13px] text-ink-500">{u.tx.length} thao tác</span>
              </span>
              <Icon name="ArrowRight" size={18} className="mt-1 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
            </button>
          ))}
        </section>

        <section className="mt-12">
          <div className="mb-6"><p className="text-[14px] font-semibold text-brand-600">Chức năng</p><h2 className="mt-1 text-[28px]">Chức năng của bạn</h2></div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {groups.map((g) => (
              <button key={g.gi} onClick={() => go({ gi: g.gi })} className="group flex items-start gap-4 rounded-[6px] border border-ink-200 bg-white p-5 text-left transition hover:border-brand-300 hover:shadow-lift">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[4px] bg-ink-50 text-ink-700 ring-1 ring-inset ring-ink-200 transition group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600"><Icon name={groupIconName(g.name)} size={20} /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[15.5px] font-bold leading-snug text-ink-900 line-clamp-2">{g.name}</span>
                  <span className="mt-2 block text-[13px] text-ink-500 line-clamp-2">{g.usecases.map((u) => u.name).join(' · ')}</span>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-[6px] border border-ink-200 bg-white p-6">
          <div className="mb-5 flex items-end justify-between"><div><p className="text-[14px] font-semibold text-brand-600">Hoạt động</p><h2 className="mt-1 text-[24px]">Mức độ sử dụng của bạn theo tuần</h2></div><Badge tone="mint" icon="TrendingUp">+12% so với kỳ trước</Badge></div>
          <BarChart values={makeSeries(`home|${role}`, 12, 30, 100)} labels={WEEK_LABELS} height={180} />
        </section>
      </div>
    </div>
  );
}

/* ================= Thành phần của một use case ================= */
export function TxControls({ uc, activeTi, onOpen, compact }) {
  const views = uc.tx.filter((t) => t.view);
  const acts = uc.tx.filter((t) => !t.view);
  return (
    <div className="space-y-4">
      {views.length > 0 && (
        <div>
          <p className="mb-2 text-[12px] font-bold uppercase tracking-wide text-ink-500">Xem</p>
          <ul className="overflow-hidden rounded-[4px] border border-ink-200 bg-white">
            {views.map((t, i) => (
              <li key={t.ti}>
                <button onClick={() => onOpen(t.ti)} aria-current={activeTi === t.ti ? 'true' : undefined}
                  className={cx('group flex w-full items-center gap-3 px-3.5 py-2.5 text-left transition-colors', i > 0 && 'border-t border-ink-100', activeTi === t.ti ? 'bg-brand-50' : 'hover:bg-ink-50')}>
                  <Icon name={t.icon} size={16} className={activeTi === t.ti ? 'text-brand-600' : 'text-ink-400'} />
                  <span className={cx('min-w-0 flex-1 text-[13.5px] leading-snug', activeTi === t.ti ? 'font-bold text-brand-800' : 'font-medium text-ink-800')}>{t.text}</span>
                  <Icon name="ChevronRight" size={15} className="shrink-0 text-ink-300 group-hover:text-brand-600" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      {acts.length > 0 && (
        <div>
          <p className="mb-2 text-[12px] font-bold uppercase tracking-wide text-ink-500">Thao tác</p>
          <div className={cx('flex gap-2', compact ? 'flex-wrap' : 'flex-col')}>
            {acts.map((t) => (
              <Button key={t.ti} size="sm" icon={t.icon} onClick={() => onOpen(t.ti)} variant={activeTi === t.ti ? 'primary' : 'outline'}
                className={cx('h-auto min-h-9 justify-start py-1.5 text-left whitespace-normal', !compact && 'w-full')}>{t.text}</Button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function QuickView({ uc }) {
  const rows = useMemo(() => sampleRows(uc, 3), [uc]);
  const { label } = sampleSpec(uc);
  return (
    <aside className="self-start overflow-hidden rounded-[4px] border border-ink-200 bg-ink-50">
      <div className="flex items-center justify-between gap-3 border-b border-ink-200 bg-white px-4 py-2.5">
        <p className="text-[13px] font-bold text-ink-800">Xem nhanh</p><p className="truncate text-[12px] font-medium text-brand-600">{label}</p>
      </div>
      {rows.map((r) => (
        <div key={r.title} className="flex items-center gap-2.5 border-b border-ink-200/70 px-4 py-2.5 last:border-b-0">
          {r.person ? <Avatar text={r.title.split(' ').slice(-2).map((w) => w[0]).join('')} size={26} /> : <Icon name={r.icon} size={15} className="shrink-0 text-ink-400" />}
          <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-ink-800" title={r.title}>{r.title}</span>
          {r.badge ? <Badge tone={toneOf(r.value)}>{r.value}</Badge> : <span className="text-[12.5px] font-bold tabular-nums text-ink-900">{r.value}</span>}
        </div>
      ))}
    </aside>
  );
}

function RoleLine({ uc }) {
  const r = ROLE[uc.role];
  return <span className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink-500"><Icon name={r.icon} size={14} className="text-brand-600" />Dành cho {r.label.toLowerCase()}</span>;
}

/* ================= Trang nhóm chức năng ================= */
export function GroupPage({ route, go }) {
  const g = useMemo(() => groupsFor(route.role).find((x) => x.gi === route.gi), [route.role, route.gi]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { setLoading(true); const t = setTimeout(() => setLoading(false), 300); return () => clearTimeout(t); }, [route.gi]);
  return (
    <div>
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <GridBg id="grid-head" />
        <div className="relative mx-auto max-w-[1240px] px-5 py-10 sm:px-10 animate-fade-up">
          <p className="text-[13.5px] font-medium text-white/70">{g.usecases.length} chức năng</p>
          <h1 className="mt-2 max-w-[34ch] text-[30px] leading-[1.15] !text-white sm:text-[36px]">{g.name}</h1>
        </div>
      </section>
      {loading ? (
        <div className="mx-auto max-w-[1240px] space-y-4 px-5 py-8 sm:px-10" aria-busy="true" aria-label="Đang tải">{[0, 1].map((i) => <div key={i} className="skeleton h-48 rounded-[6px]" />)}</div>
      ) : (
        <div className="mx-auto max-w-[1240px] space-y-5 px-5 py-8 sm:px-10">
          {g.usecases.map((u, i) => (
            <section key={u.stt} className="overflow-hidden rounded-[6px] border border-ink-200 border-l-[3px] border-l-sun-500 bg-white animate-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
              <div className="flex flex-wrap items-start gap-4 p-5 sm:p-6">
                <div className="min-w-0 flex-1">
                  <button onClick={() => go({ gi: u.gi, fi: u.fi })} className="text-left text-[19px] font-extrabold leading-snug text-ink-900 hover:text-brand-700">{u.name}</button>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink-600">{u.overview}</p>
                  <p className="mt-2.5"><RoleLine uc={u} /></p>
                </div>
                <Button variant="outline" size="sm" iconRight="ArrowRight" onClick={() => go({ gi: u.gi, fi: u.fi })}>Mở chức năng</Button>
              </div>
              <div className="grid grid-cols-1 gap-6 border-t border-ink-200 bg-ink-50/40 p-5 sm:p-6 xl:grid-cols-[minmax(0,1fr)_300px] [&>*]:min-w-0">
                <TxControls uc={u} compact onOpen={(ti) => go({ gi: u.gi, fi: u.fi, ti })} />
                <QuickView uc={u} />
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

/* Mục lục các chức năng cùng nhóm mà vai trò hiện tại được dùng */
function InSection({ uc, role, go }) {
  const list = useMemo(() => groupsFor(role).find((g) => g.gi === uc.gi)?.usecases || [], [role, uc.gi]);
  return (
    <nav aria-label="Trong mục này" className="overflow-hidden rounded-[4px] border border-ink-200 bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-ink-200 px-4 py-2.5">
        <p className="text-[13px] font-bold text-ink-800">Trong mục này</p>
        <span className="text-[12px] font-medium text-ink-500">{list.length} chức năng</span>
      </div>
      <ol>
        {list.map((u, i) => {
          const cur = u.fi === uc.fi;
          return (
            <li key={u.stt}>
              <button onClick={() => go({ gi: u.gi, fi: u.fi })} aria-current={cur ? 'page' : undefined}
                className={cx('flex w-full items-start gap-2.5 border-b border-ink-200/70 border-l-[3px] px-4 py-2.5 text-left text-[13px] leading-snug last:border-b-0',
                  cur ? 'border-l-brand-600 bg-brand-50 font-bold text-brand-700' : 'border-l-transparent font-medium text-ink-700 hover:bg-ink-50 hover:text-ink-900')}>
                <span className="w-4 shrink-0 tabular-nums text-ink-400">{i + 1}</span>
                <span className="min-w-0 flex-1">{u.name}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ================= Trang một use case ================= */
export function UseCasePage({ route, go }) {
  const uc = GROUPS[route.gi].usecases[route.fi];
  const ti = route.ti ?? featuredTx(uc);
  const tx = uc.tx[ti] || uc.tx[0];
  return (
    <div>
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <GridBg id="grid-uc" />
        <div className="relative mx-auto max-w-[1320px] px-5 py-7 sm:px-8 animate-fade-up">
          <p className="text-[13px] font-medium text-sun-500">{GROUPS[uc.gi].name}</p>
          <h1 className="mt-1.5 text-[28px] leading-[1.15] !text-white">{uc.name}</h1>
          <p className="mt-2 max-w-[90ch] text-[14px] leading-relaxed text-white/75">{uc.overview}</p>
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-[3px] bg-white/10 px-2.5 py-1 text-[12.5px] font-semibold text-white"><Icon name={ROLE[uc.role].icon} size={14} />Dành cho {ROLE[uc.role].label.toLowerCase()}</p>
        </div>
      </section>
      <div className="mx-auto grid max-w-[1320px] gap-6 px-5 py-6 sm:px-8 lg:grid-cols-[330px_minmax(0,1fr)]">
        <div className="space-y-5 lg:self-start">
          <TxControls uc={uc} activeTi={tx.ti} onOpen={(t) => go({ gi: uc.gi, fi: uc.fi, ti: t })} />
          <QuickView uc={uc} />
          <InSection uc={uc} role={route.role} go={go} />
        </div>
        <TxWorkspace key={`${uc.stt}-${tx.ti}`} uc={uc} tx={tx} role={route.role} initialDone={route.done} />
      </div>
    </div>
  );
}
