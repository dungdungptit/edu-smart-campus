import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Avatar, Badge, BarChart, Button, Icon, cx, toneClass } from './ui/index.jsx';
import { GROUPS, TOTALS } from '../lib/store.js';
import { TRANSACTION_TYPES, groupIconName } from '../config/transactionTypes.js';
import { CURRENT_USER, ENTITY_LABEL, makeRows, makeSeries } from '../lib/mockData.js';
import { SCREENS } from './screens/Screens.jsx';
import { pad2 } from './Shell.jsx';

/* ---------- Phần tử dùng chung ---------- */
export function categoryOf(gi) {
  if (gi <= 12) return 'Học tập';
  if (gi <= 17) return 'Giảng dạy & cố vấn';
  return 'Thư viện số';
}

export function SectionHead({ eyebrow, title, desc, center, right, light }) {
  return (
    <div className={cx('mb-7 flex flex-wrap items-end gap-4', center ? 'flex-col items-center text-center' : 'justify-between')}>
      <div>
        <p className={cx('text-[14px] font-semibold', light ? 'text-sun-500' : 'text-brand-600')}>{eyebrow}</p>
        <h2 className={cx('mt-1.5 text-[28px] leading-tight sm:text-[32px]', light && '!text-white')}>{title}</h2>
        {desc && <p className={cx('mt-2 max-w-[60ch] text-[14.5px]', light ? 'text-white/75' : 'text-ink-500', center && 'mx-auto')}>{desc}</p>}
      </div>
      {right}
    </div>
  );
}

/** Minh hoạ khối nhà học dạng nét — thay cho ảnh stock. */
function CampusArt({ className = '' }) {
  const win = [];
  for (let r = 0; r < 7; r++) for (let c = 0; c < 6; c++) win.push(<rect key={`${r}-${c}`} x={292 + c * 26} y={78 + r * 30} width="16" height="20" fill={((r * 7 + c * 3) % 5 === 0) ? 'var(--color-sun-500)' : 'rgb(255 255 255 / 0.22)'} />);
  return (
    <svg viewBox="0 0 520 330" className={className} aria-hidden="true">
      <g stroke="rgb(255 255 255 / 0.18)" strokeWidth="1.2" fill="none">
        <path d="M0 250h120l30-30h90" /><circle cx="240" cy="220" r="5" />
        <path d="M20 120h80l26 26h60" /><circle cx="186" cy="146" r="5" />
        <path d="M60 300h140l20-20h40" /><circle cx="260" cy="280" r="4" />
        <path d="M40 60h110l18 18" /><circle cx="168" cy="78" r="4" />
      </g>
      <rect x="276" y="52" width="190" height="278" fill="rgb(255 255 255 / 0.10)" stroke="rgb(255 255 255 / 0.55)" />
      <rect x="276" y="40" width="190" height="14" fill="rgb(255 255 255 / 0.85)" />
      <text x="371" y="51" textAnchor="middle" style={{ font: '800 10px var(--font-sans)', letterSpacing: '0.2em' }} fill="var(--color-brand-700)">EDUSMART</text>
      {win}
      <rect x="350" y="290" width="42" height="40" fill="rgb(255 255 255 / 0.9)" />
      <rect x="430" y="140" width="80" height="190" fill="rgb(15 29 69 / 0.55)" stroke="rgb(255 255 255 / 0.4)" />
      {[0, 1, 2, 3, 4, 5].map((r) => <rect key={r} x="442" y={156 + r * 28} width="56" height="12" fill="rgb(255 255 255 / 0.25)" />)}
      <line x1="230" y1="330" x2="520" y2="330" stroke="#fff" strokeWidth="2" />
    </svg>
  );
}

function Thumb({ icon, tone }) {
  const bg = { navy: 'bg-ink-900', red: 'bg-brand-600', moss: 'bg-iris-600' }[tone];
  return (
    <div className={cx('relative grid aspect-[16/9] place-items-center overflow-hidden rounded-[4px]', bg)}>
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs><pattern id={`p-${tone}`} width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0v22" fill="none" stroke="rgb(255 255 255 / 0.08)" /></pattern></defs>
        <rect width="100%" height="100%" fill={`url(#p-${tone})`} />
      </svg>
      <Icon name={icon} size={44} strokeWidth={1.4} className="relative text-white/90" />
    </div>
  );
}

/* ================= Tổng quan ================= */
export function Overview({ go }) {
  const typeCount = useMemo(() => {
    const c = {};
    GROUPS.forEach((g) => g.usecases.forEach((u) => u.tx.forEach((t) => { c[t.type] = (c[t.type] || 0) + 1; })));
    return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 7);
  }, []);
  const first = CURRENT_USER.name.split(' ').slice(-2).join(' ');
  const today = [
    ['ClipboardList', 'Bài tập tuần 6 — Lập trình Python cơ bản', 'Hạn nộp 23:59, 07/12/2026', { gi: 3, fi: 0, ti: 0 }],
    ['BookOpen', '6 tài liệu mới theo tiến độ môn học', 'Cập nhật lúc 07:30 sáng nay', { gi: 18, fi: 1 }],
    ['Route', 'Khuyến nghị tốc độ học kỳ tới', 'Cố vấn học tập đã duyệt', { gi: 0, fi: 1 }],
  ];
  const news = [
    ['03/12/2026', 'Mở cổng đăng ký học phần học kỳ II năm học 2026–2027', 'Sinh viên đăng ký theo lộ trình gợi ý trước 20/12; hệ thống tự kiểm tra điều kiện tiên quyết.', 'CalendarDays', 'red', { gi: 0, fi: 0 }],
    ['01/12/2026', 'Thư viện số bổ sung 1.200 đầu tài liệu tiếng Anh chuyên ngành', 'Tài liệu đã được gắn nhãn môn học, hỗ trợ tìm kiếm ngữ nghĩa song ngữ.', 'Library', 'navy', { gi: 21, fi: 2 }],
    ['28/11/2026', 'Ra mắt gia sư ảo hỗ trợ ôn tập cuối kỳ 24/7', 'Trả lời câu hỏi kèm trích dẫn bài giảng, chuyển câu hỏi khó cho giảng viên.', 'MessagesSquare', 'moss', { gi: 6, fi: 0 }],
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-600 text-white">
        <div className="mx-auto grid max-w-[1240px] items-center gap-6 px-5 py-12 sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:py-14">
          <div className="relative z-10 animate-fade-up">
            <p className="text-[14px] font-medium text-white/80">Thứ Sáu, 04/12/2026 · Học kỳ I, tuần 14</p>
            <h1 className="mt-3 text-[38px] leading-[1.08] !text-white sm:text-[52px]">Chào buổi sáng,<br />{first}</h1>
            <p className="mt-4 max-w-[48ch] text-[16px] leading-relaxed text-white/85">Hôm nay bạn có 2 bài tập sắp đến hạn và 6 tài liệu mới được chọn theo tiến độ các môn đang học.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button size="lg" className="!bg-white !text-brand-700 hover:!bg-brand-50" icon="MessagesSquare" onClick={() => go({ gi: 6, fi: 0 })}>Hỏi gia sư ảo</Button>
              <Button size="lg" className="!bg-transparent !text-white !ring-white/60 hover:!bg-white/10" icon="Route" onClick={() => go({ gi: 0, fi: 0 })}>Lộ trình học của tôi</Button>
            </div>
          </div>
          <CampusArt className="hidden h-auto w-full lg:block" />
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        {/* Việc hôm nay — nổi lên trên hero */}
        <section className="relative z-10 -mt-8 grid gap-4 md:grid-cols-3">
          {today.map(([ic, t, s, r], i) => (
            <button key={t} onClick={() => go(r)} className="group flex items-start gap-4 rounded-[6px] border border-ink-200 border-t-[3px] border-t-brand-600 bg-white p-5 text-left shadow-soft transition hover:shadow-lift animate-fade-up" style={{ animationDelay: `${80 + i * 60}ms` }}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[4px] bg-brand-50 text-brand-600"><Icon name={ic} size={21} /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-bold leading-snug text-ink-900 group-hover:text-brand-700">{t}</span>
                <span className="mt-1 block text-[13px] text-ink-500">{s}</span>
              </span>
              <Icon name="ArrowRight" size={18} className="mt-1 text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
            </button>
          ))}
        </section>

        {/* Biểu đồ */}
        <section className="mt-14 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-[6px] border border-ink-200 bg-white p-6">
            <SectionHead eyebrow="Hoạt động" title="Mức độ sử dụng toàn hệ thống" right={<Badge tone="mint" icon="TrendingUp">+18% so với kỳ trước</Badge>} />
            <BarChart values={makeSeries('overview', 12, 35, 100)} labels={['T3', 'T4', 'T5', 'T6', 'T7', 'T8', 'T9', 'T10', 'T11', 'T12', 'T13', 'T14']} height={210} />
          </div>
          <div className="rounded-[6px] border border-ink-200 bg-white p-6">
            <SectionHead eyebrow="Gần đây" title="Hoạt động của bạn" />
            <ul>
              {[
                ['CircleCheck', 'Đã nộp bài tập tuần 5 — Cơ sở dữ liệu', '2 giờ trước', 'mint'],
                ['BookOpen', 'Mượn “Giáo trình Kinh tế vi mô”', 'Hôm qua, 16:20', 'iris'],
                ['Star', 'Đánh giá gợi ý môn học kỳ II', 'Hôm qua, 09:05', 'sun'],
                ['MessagesSquare', 'Hỏi gia sư ảo về thặng dư tiêu dùng', '02/12, 21:40', 'brand'],
                ['Download', 'Tải bảng điểm học kỳ I', '01/12, 10:12', 'ink'],
              ].map(([ic, t, d, tone], i) => (
                <li key={t} className={cx('flex items-start gap-3 py-3', i > 0 && 'border-t border-ink-100')}>
                  <span className={cx('grid h-8 w-8 shrink-0 place-items-center rounded-[4px] ring-1 ring-inset', toneClass(tone))}><Icon name={ic} size={15} /></span>
                  <span className="min-w-0 flex-1"><span className="block text-[14px] font-semibold leading-snug text-ink-800">{t}</span><span className="text-[12.5px] text-ink-500">{d}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Dải số liệu */}
      <section className="relative mt-14 overflow-hidden bg-ink-900 text-white">
        <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs><pattern id="grid-navy" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0v36" fill="none" stroke="rgb(255 255 255 / 0.05)" /></pattern></defs>
          <rect width="100%" height="100%" fill="url(#grid-navy)" />
        </svg>
        <div className="relative mx-auto grid max-w-[1240px] grid-cols-2 gap-y-8 px-5 py-12 sm:px-10 lg:grid-cols-4">
          {[['12.480', 'Sinh viên', 'đang theo học trên nền tảng'], ['86.000+', 'Tài liệu số', 'sách, bài báo, video và MOOC'], ['640', 'Giảng viên & cố vấn', 'sử dụng hằng tuần'], ['1.284', 'Người dùng hôm nay', 'tăng 6% so với tuần trước']].map(([v, k, d], i) => (
            <div key={k} className={cx('pr-6', i > 0 && 'lg:border-l lg:border-white/15 lg:pl-8')}>
              <p className="text-[46px] font-extrabold leading-none tabular-nums text-white">{v}</p>
              <p className="mt-3 text-[15px] font-bold text-sun-500">{k}</p>
              <p className="mt-1 text-[13px] text-white/60">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-5 sm:px-10">
        {/* Thông báo */}
        <section className="mt-14">
          <SectionHead center eyebrow="Tin tức & thông báo" title="Thông báo nổi bật" />
          <div className="grid gap-6 md:grid-cols-3">
            {news.map(([d, t, s, ic, tone, r]) => (
              <article key={t} className="group cursor-pointer" onClick={() => go(r)}>
                <Thumb icon={ic} tone={tone} />
                <p className="mt-4 flex items-center gap-1.5 border-b border-ink-200 pb-3 text-[13px] font-medium text-ink-600"><Icon name="CalendarDays" size={14} className="text-brand-600" />{d}</p>
                <h3 className="mt-3 text-[18px] font-extrabold leading-snug text-ink-900 group-hover:text-brand-700">{t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-500">{s}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Danh mục */}
        <section className="mt-16">
          <SectionHead eyebrow="Dịch vụ" title="Khám phá dịch vụ" desc="Công cụ học tập, giảng dạy và thư viện số — chọn một mục để bắt đầu." />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {GROUPS.map((g) => (
              <button key={g.gi} onClick={() => go({ gi: g.gi })} className="group flex items-start gap-4 rounded-[6px] border border-ink-200 bg-white p-5 text-left transition hover:border-brand-300 hover:shadow-lift">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[4px] bg-ink-50 text-ink-700 ring-1 ring-inset ring-ink-200 transition group-hover:bg-brand-600 group-hover:text-white group-hover:ring-brand-600"><Icon name={groupIconName(g.name)} size={20} /></span>
                <span className="min-w-0 flex-1">
                  <span className="text-[12px] font-bold text-brand-600">{categoryOf(g.gi)}</span>
                  <span className="mt-0.5 block text-[15.5px] font-bold leading-snug text-ink-900 line-clamp-2">{g.name}</span>
                  <span className="mt-2 block text-[13px] text-ink-500 line-clamp-1">{g.usecases.map((u) => u.name).join(' · ')}</span>
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

/* ================= Trang nhóm ================= */
function Skeleton() {
  return (
    <div className="mx-auto grid max-w-[1240px] gap-6 px-5 py-8 sm:px-10 lg:grid-cols-[1fr_320px]" aria-busy="true" aria-label="Đang tải">
      <div className="space-y-4">{[0, 1, 2].map((i) => <div key={i} className="skeleton h-32 rounded-[6px]" />)}</div>
      <div className="skeleton h-64 rounded-[6px]" />
    </div>
  );
}

function TxControls({ uc, onOpen }) {
  const primary = uc.tx.filter((t) => t.control === 'primary');
  const chips = uc.tx.filter((t) => t.control === 'chip');
  const rows = uc.tx.filter((t) => t.control === 'row');
  return (
    <div className="space-y-4">
      {chips.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {chips.map((t) => (
            <button key={t.ti} onClick={() => onOpen(t.ti)} className="inline-flex items-center gap-1.5 rounded-[4px] bg-white px-3 py-2 text-[13px] font-semibold text-ink-800 ring-1 ring-inset ring-ink-300 transition hover:ring-brand-600 hover:text-brand-700">
              <Icon name={t.icon} size={14} className="text-brand-600" />{t.text}<Icon name="ChevronDown" size={13} className="text-ink-400" />
            </button>
          ))}
        </div>
      )}
      {rows.length > 0 && (
        <div className="overflow-hidden rounded-[4px] border border-ink-200">
          {rows.map((t, i) => (
            <button key={t.ti} onClick={() => onOpen(t.ti)} className={cx('group flex w-full items-center gap-3 bg-white px-4 py-3 text-left transition-colors hover:bg-ink-50', i > 0 && 'border-t border-ink-100')}>
              <span className={cx('grid h-9 w-9 shrink-0 place-items-center rounded-[4px] ring-1 ring-inset', toneClass(t.tone))}><Icon name={t.icon} size={17} /></span>
              <span className="min-w-0 flex-1 text-[14px] font-semibold text-ink-800">{t.text}</span>
              <span className="hidden text-[12px] font-medium text-ink-400 sm:block">{t.label}</span>
              <Icon name="ChevronRight" size={17} className="text-ink-300 transition group-hover:translate-x-0.5 group-hover:text-brand-600" />
            </button>
          ))}
        </div>
      )}
      {primary.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-1">
          {primary.map((t, i) => (
            <Button key={t.ti} size="sm" variant={t.type === 'delete' ? 'outline' : i === 0 ? 'primary' : t.type === 'approve' || t.type === 'grade' ? 'success' : 'outline'} icon={t.icon} onClick={() => onOpen(t.ti)}
              className={cx('h-auto min-h-9 py-1.5 text-left whitespace-normal', t.type === 'delete' && '!text-brand-700 hover:!ring-brand-600')}>{t.text}</Button>
          ))}
        </div>
      )}
    </div>
  );
}

function FeaturePreview({ uc }) {
  const rows = useMemo(() => makeRows(uc.entity, uc.name, 3), [uc]);
  return (
    <aside className="self-start overflow-hidden rounded-[4px] border border-ink-200 bg-ink-50">
      <div className="flex items-center justify-between border-b border-ink-200 bg-white px-4 py-2.5">
        <p className="text-[13px] font-bold text-ink-800">Xem nhanh</p><p className="text-[12px] font-medium text-brand-600">{ENTITY_LABEL[uc.entity]}</p>
      </div>
      {rows.map((r) => (
        <div key={r.id + r.title} className="flex items-center gap-2.5 border-b border-ink-200/70 px-4 py-2.5">
          {r.avatar ? <Avatar text={r.avatar} size={26} /> : <span className="mx-1.5 h-1.5 w-1.5 bg-brand-600" />}
          <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-ink-800">{r.title}</span>
          {r.status ? <Badge tone={r.status.tone}>{r.status.label}</Badge> : <span className="text-[12.5px] font-bold tabular-nums text-ink-900">{uc.entity === 'code' ? `${r.score}/10` : `${r.score}%`}</span>}
        </div>
      ))}
      <div className="grid grid-cols-3 bg-white">
        {[['Lượt dùng', `${(uc.name.length * 37) % 900 + 120}`], ['Hài lòng', `${88 + (uc.name.length % 10)}%`], ['Cập nhật', '5 phút']].map(([k, v], i) => (
          <div key={k} className={cx('px-4 py-3', i > 0 && 'border-l border-ink-200')}><p className="text-[11px] text-ink-500">{k}</p><p className="text-[16px] font-extrabold text-ink-900">{v}</p></div>
        ))}
      </div>
    </aside>
  );
}

function FeatureCard({ g, uc, open, onToggle, onOpenTx, index }) {
  return (
    <section id={`f-${uc.fi}`} className={cx('scroll-mt-20 overflow-hidden rounded-[6px] border bg-white transition-shadow animate-fade-up', open ? 'border-ink-300 shadow-lift' : 'border-ink-200')} style={{ animationDelay: `${index * 50}ms` }}>
      <button onClick={onToggle} aria-expanded={open} className="group flex w-full items-start gap-4 p-5 text-left sm:p-6">
        <span className={cx('grid h-11 w-11 shrink-0 place-items-center rounded-[4px] transition', open ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-700')}><Icon name={{ student: 'GraduationCap', course: 'BookOpen', doc: 'Library', question: 'FileQuestion', code: 'Code' }[uc.entity]} size={20} /></span>
        <span className="min-w-0 flex-1">
          <span className="block text-[19px] font-extrabold leading-snug text-ink-900 group-hover:text-brand-700">{uc.name}</span>
          <span className="mt-1.5 block text-[14.5px] leading-relaxed text-ink-600">{uc.overview}</span>
          <span className="mt-3 flex flex-wrap gap-2 text-[12.5px] font-medium text-ink-500">
            <span>Dành cho {uc.entity === 'doc' ? 'người dùng thư viện' : uc.entity === 'question' || uc.entity === 'code' ? 'giảng viên & sinh viên' : 'sinh viên & cố vấn'}</span>
          </span>
        </span>
        <span className={cx('grid h-9 w-9 shrink-0 place-items-center rounded-[4px] border transition-transform duration-300', open ? 'rotate-180 border-brand-600 text-brand-600' : 'border-ink-200 text-ink-500')}><Icon name="ChevronDown" /></span>
      </button>
      <div className="accordion" data-open={open}>
        <div>
          <div className="grid grid-cols-1 gap-6 border-t border-ink-200 bg-ink-50/40 p-5 sm:p-6 xl:grid-cols-[minmax(0,1fr)_290px] [&>*]:min-w-0">
            <TxControls uc={uc} onOpen={onOpenTx} />
            <FeaturePreview uc={uc} />
          </div>
        </div>
      </div>
    </section>
  );
}

export function GroupPage({ route, go }) {
  const g = GROUPS[route.gi];
  const [loading, setLoading] = useState(true);
  const [openSet, setOpenSet] = useState(() => new Set([route.fi ?? 0]));
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 380);
    return () => clearTimeout(t);
  }, [route.gi]);
  useEffect(() => { if (route.fi != null) setOpenSet((s) => new Set(s).add(route.fi)); }, [route.fi]);
  useEffect(() => {
    if (loading || route.fi == null || route.fi === 0) return;
    const t = setTimeout(() => document.getElementById(`f-${route.fi}`)?.scrollIntoView({ block: 'start' }), 60);
    return () => clearTimeout(t);
  }, [loading, route.fi]);
  const total = g.usecases.reduce((s, u) => s + u.trans.length, 0);
  const allOpen = openSet.size === g.usecases.length;

  return (
    <div>
      <section className="relative overflow-hidden bg-ink-900 text-white">
        <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs><pattern id="grid-head" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0v32" fill="none" stroke="rgb(255 255 255 / 0.05)" /></pattern></defs>
          <rect width="100%" height="100%" fill="url(#grid-head)" />
        </svg>
        <div className="relative mx-auto flex max-w-[1240px] flex-col gap-6 px-5 py-10 sm:px-10 lg:flex-row lg:items-end">
          <div className="min-w-0 flex-1 animate-fade-up">
            <p className="flex items-center gap-1.5 text-[13.5px] font-medium text-white/70">Trang chủ<Icon name="ChevronRight" size={13} className="text-white/40" /><span className="font-semibold text-white">{categoryOf(g.gi)}</span></p>
            <h1 className="mt-3 max-w-[30ch] text-[30px] leading-[1.15] !text-white sm:text-[38px]">{g.name}</h1>
            <p className="mt-3 text-[14px] text-white/65">Cập nhật 5 phút trước · Dữ liệu đồng bộ với Cổng đào tạo</p>
          </div>
          <div className="flex shrink-0 divide-x divide-white/15 rounded-[4px] border border-white/15">
            {[[`${(g.name.length * 53) % 2400 + 600}`, 'Lượt dùng tuần này'], [`${86 + (g.name.length % 12)}%`, 'Hài lòng'], ['4,6/5', 'Đánh giá']].map(([v, k]) => (
              <div key={k} className="px-5 py-3"><p className="text-[26px] font-extrabold leading-none tabular-nums">{v}</p><p className="mt-1 text-[12px] text-white/60">{k}</p></div>
            ))}
          </div>
        </div>
      </section>

      {loading ? <Skeleton /> : (
        <div className="mx-auto grid max-w-[1240px] gap-6 px-5 py-8 sm:px-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="space-y-4">
            {g.usecases.map((u, i) => (
              <FeatureCard key={u.name} g={g} uc={u} index={i} open={openSet.has(u.fi)}
                onToggle={() => setOpenSet((s) => { const n = new Set(s); n.has(u.fi) ? n.delete(u.fi) : n.add(u.fi); return n; })}
                onOpenTx={(ti) => go({ gi: g.gi, fi: u.fi, ti })} />
            ))}
            <nav className="grid gap-4 pt-4 sm:grid-cols-2">
              {g.gi > 0 ? (
                <button onClick={() => go({ gi: g.gi - 1 })} className="group rounded-[6px] border border-ink-200 bg-white p-4 text-left transition hover:border-brand-300">
                  <span className="flex items-center gap-1 text-[13px] font-semibold text-brand-600"><Icon name="ArrowLeft" size={14} />Trước</span>
                  <span className="mt-1 block text-[15px] font-bold leading-snug text-ink-900">{GROUPS[g.gi - 1].name}</span>
                </button>
              ) : <span />}
              {g.gi < GROUPS.length - 1 && (
                <button onClick={() => go({ gi: g.gi + 1 })} className="group rounded-[6px] border border-ink-200 bg-white p-4 text-right transition hover:border-brand-300">
                  <span className="flex items-center justify-end gap-1 text-[13px] font-semibold text-brand-600">Tiếp theo<Icon name="ArrowRight" size={14} /></span>
                  <span className="mt-1 block text-[15px] font-bold leading-snug text-ink-900">{GROUPS[g.gi + 1].name}</span>
                </button>
              )}
            </nav>
          </div>
          <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
            <div className="rounded-[6px] border border-ink-200 bg-white">
              <div className="flex items-center justify-between border-b border-ink-200 px-5 py-3.5">
                <p className="text-[14px] font-extrabold text-ink-900">Trong mục này</p>
                <button onClick={() => setOpenSet(allOpen ? new Set() : new Set(g.usecases.map((u) => u.fi)))} className="text-[12.5px] font-bold text-brand-600 hover:underline">{allOpen ? 'Thu gọn' : 'Mở tất cả'}</button>
              </div>
              <ol className="p-2">
                {g.usecases.map((u, i) => (
                  <li key={u.fi}>
                    <button onClick={() => { setOpenSet((s) => new Set(s).add(u.fi)); document.getElementById(`f-${u.fi}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}
                      className={cx('flex w-full items-start gap-3 rounded-[4px] px-3 py-2.5 text-left text-[13.5px] transition-colors hover:bg-ink-50', openSet.has(u.fi) ? 'font-bold text-ink-900' : 'font-medium text-ink-600')}>
                      <Icon name="ChevronRight" size={14} className="mt-1 shrink-0 text-brand-600" /><span className="flex-1">{u.name}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-[6px] border border-ink-200 border-l-[3px] border-l-sun-500 bg-white p-5">
              <p className="text-[14px] font-extrabold text-ink-900">Cần hỗ trợ?</p>
              <p className="mt-1 text-[13.5px] leading-relaxed text-ink-500">Liên hệ Phòng Đào tạo hoặc gửi câu hỏi cho gia sư ảo để được hướng dẫn sử dụng.</p>
              <Button size="sm" variant="outline" icon="LifeBuoy" className="mt-3">Gửi yêu cầu hỗ trợ</Button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

/* ================= Panel giao dịch ================= */
export function TransactionPanel({ route, go }) {
  const open = route.gi != null && route.fi != null && route.ti != null;
  const [snap, setSnap] = useState(null);
  const activeChip = useRef(null);
  useEffect(() => { if (open) setSnap(route); }, [open, route.gi, route.fi, route.ti]);
  useEffect(() => { activeChip.current?.scrollIntoView({ inline: 'center', block: 'nearest' }); }, [route.ti, open]);
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape' && open) go({ gi: route.gi, fi: route.fi }); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, route]);
  const r = open ? route : snap;
  const g = r ? GROUPS[r.gi] : null;
  const uc = g?.usecases[r.fi];
  const tx = uc?.tx[r.ti];
  const close = () => go({ gi: route.gi, fi: route.fi });
  const Screen = tx ? SCREENS[tx.type] : null;
  const ctx = tx ? { tx: tx.text, uc, group: g, entity: uc.entity, seed: `${uc.name}|${tx.text}` } : null;

  return (
    <div className={cx('fixed inset-0 z-[60]', open ? 'pointer-events-auto' : 'pointer-events-none')} aria-hidden={!open}>
      <div onClick={close} className={cx('absolute inset-0 bg-ink-900/50 transition-opacity duration-300', open ? 'opacity-100' : 'opacity-0')} />
      <section role="dialog" aria-modal="true" aria-label={tx?.text}
        className={cx('absolute inset-y-0 right-0 flex w-full max-w-[780px] flex-col bg-white shadow-lift transition-transform duration-[380ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]', open ? 'translate-x-0' : 'translate-x-full')}>
        {tx && (
          <>
            <div className="h-1 shrink-0 bg-brand-600" />
            <header className="border-b border-ink-200 px-5 pt-4 sm:px-7">
              <div className="flex items-center gap-2 text-[12.5px] text-ink-500">
                <span className="font-bold text-brand-600">{g.name.replace(/ \(AI\)$/, '')}</span><Icon name="ChevronRight" size={12} />
                <span className="truncate font-medium text-ink-700">{uc.name}</span>
                <button onClick={close} className="ml-auto grid h-9 w-9 shrink-0 place-items-center rounded-[4px] border border-ink-200 text-ink-600 hover:border-ink-400 hover:text-ink-900" aria-label="Đóng"><Icon name="X" size={18} /></button>
              </div>
              <div className="mt-2 flex items-start gap-3">
                <span className={cx('grid h-11 w-11 shrink-0 place-items-center rounded-[4px] ring-1 ring-inset', toneClass(tx.tone))}><Icon name={tx.icon} size={20} /></span>
                <div className="min-w-0">
                  <h2 className="text-[22px] leading-snug sm:text-[24px]">{tx.text}</h2>
                  <div className="mt-1.5 flex items-center gap-2"><Badge tone={tx.tone}>{tx.label}</Badge><span className="text-[12.5px] text-ink-500">Cập nhật lúc 08:15 hôm nay</span></div>
                </div>
              </div>
              <div className="scroll-thin -mx-5 mt-4 flex overflow-x-auto px-5 sm:-mx-7 sm:px-7">
                {uc.tx.map((t) => (
                  <button key={t.ti} ref={t.ti === tx.ti ? activeChip : null} onClick={() => go({ gi: g.gi, fi: uc.fi, ti: t.ti })} title={t.text}
                    className={cx('relative inline-flex shrink-0 items-center gap-1.5 px-3 py-3 text-[12.5px] font-semibold transition-colors', t.ti === tx.ti ? 'text-brand-700' : 'text-ink-500 hover:text-ink-900')}>
                    <Icon name={t.icon} size={14} /><span className="max-w-[170px] truncate">{t.text}</span>
                    {t.ti === tx.ti && <span className="absolute inset-x-2 bottom-0 h-[3px] bg-brand-600" />}
                  </button>
                ))}
              </div>
            </header>
            <div key={`${r.gi}-${r.fi}-${r.ti}`} className="scroll-thin flex-1 overflow-y-auto bg-white px-5 pt-6 sm:px-7 animate-fade-in">
              <Screen ctx={ctx} />
            </div>
          </>
        )}
      </section>
    </div>
  );
}
