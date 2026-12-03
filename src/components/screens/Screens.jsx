import React, { useEffect, useMemo, useState } from 'react';
import {
  Avatar, Badge, BarChart, Button, Card, Chip, Donut, EmptyState, Field, Icon, Input, Progress, ScorePill, Select,
  Sparkline, Stars, Textarea, Toggle, cx, useToast,
} from '../ui/index.jsx';
import {
  CLASSES, COURSES, CURRENT_USER, ENTITY_COLUMNS, ENTITY_LABEL, LECTURERS, MONTH_LABELS, TOPICS, WEEK_LABELS,
  dateStr, initials, makeRows, makeSeries, personName, rng, timeStr,
} from '../../lib/mockData.js';

/* ---------- Shared bits ---------- */
function ActionBar({ children, note }) {
  return (
    <div className="sticky bottom-0 -mx-5 sm:-mx-7 mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-ink-200 bg-[var(--color-white)] px-5 sm:px-7 py-4 backdrop-blur">
      {note && <span className="mr-auto text-[13px] text-ink-500">{note}</span>}
      {children}
    </div>
  );
}
function SectionTitle({ children, right }) {
  return (
    <div className="mb-3 mt-6 flex items-center justify-between first:mt-0">
      <h4 className="text-[15px] font-bold text-ink-900">{children}</h4>
      {right}
    </div>
  );
}
function AiNote({ children }) {
  return (
    <blockquote className="border-l-[3px] border-brand-600 bg-brand-50/50 py-3 pl-4 pr-3">
      <p className="text-[13px] font-semibold text-brand-700">Nhận định của hệ thống</p>
      <div className="mt-1 text-[15px] leading-relaxed text-ink-800">{children}</div>
    </blockquote>
  );
}

function RowItem({ row, entity, selectable, selected, onSelect, right }) {
  return (
    <div className={cx('flex items-center gap-3 px-3 py-3 border-b border-ink-100 transition-colors', selected ? 'bg-brand-50' : 'hover:bg-ink-50')}>
      {selectable && (
        <input type="checkbox" checked={!!selected} onChange={onSelect} className="h-4 w-4 accent-brand-600" aria-label={`Chọn ${row.title}`} />
      )}
      {row.avatar ? <Avatar text={row.avatar} size={36} /> : (
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ink-100 text-ink-600">
          <Icon name={{ course: 'BookOpen', doc: row.kind === 'Video' ? 'Video' : row.kind === 'MOOC' ? 'Globe' : 'FileText', question: 'FileQuestion', code: 'Code', student: 'User' }[entity]} size={17} />
        </span>
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-ink-900">{row.title}</p>
        <p className="truncate text-xs text-ink-500">{row.sub}</p>
      </div>
      <div className="hidden sm:flex items-center gap-2 text-xs text-ink-600">
        {row.cells.map((c, i) => <span key={i} className="rounded-lg bg-ink-100 px-2 py-1 font-medium">{c}</span>)}
      </div>
      {right ?? (row.status ? <Badge tone={row.status.tone}>{row.status.label}</Badge> : row.score != null && (entity === 'code' ? <Badge tone="mint">{row.score}/10</Badge> : <ScorePill value={row.score} />))}
    </div>
  );
}

function DataTable({ rows, entity }) {
  const cols = ENTITY_COLUMNS[entity];
  return (
    <div className="overflow-x-auto rounded-2xl ring-1 ring-ink-200">
      <table className="w-full min-w-[560px] text-sm">
        <thead className="bg-ink-50 text-left text-xs font-semibold text-ink-500">
          <tr>{cols.map((c) => <th key={c} className="px-4 py-3">{c}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-ink-100">
          {rows.map((r) => (
            <tr key={r.id + r.title} className="hover:bg-ink-50/70 transition-colors">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  {r.avatar && <Avatar text={r.avatar} size={30} />}
                  <div className="min-w-0"><p className="font-semibold text-ink-900 line-clamp-1">{r.title}</p><p className="text-xs text-ink-500">{r.sub}</p></div>
                </div>
              </td>
              {r.cells.map((c, i) => <td key={i} className="px-4 py-3 text-ink-700 whitespace-nowrap">{c}</td>)}
              <td className="px-4 py-3">{r.status ? <Badge tone={r.status.tone}>{r.status.label}</Badge> : entity === 'code' ? <b>{r.score}</b> : <ScorePill value={r.score} />}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const REASONS = [
  'Kết quả các học phần nền tảng đạt từ 8.0 trở lên',
  'Phù hợp với mục tiêu nghề nghiệp đã khai báo trong hồ sơ',
  'Được 86% sinh viên cùng ngành đánh giá hữu ích',
  'Bám sát chuẩn đầu ra của chương trình đào tạo',
  'Lấp khoảng trống kỹ năng “phân tích dữ liệu” đã phát hiện',
  'Có lịch học không trùng với thời khoá biểu hiện tại',
];

/* ---------- Screens ---------- */
function ListScreen({ ctx }) {
  const rows = useMemo(() => makeRows(ctx.entity, ctx.seed, 7), [ctx]);
  const [q, setQ] = useState('');
  const [view, setView] = useState('list');
  const shown = rows.filter((r) => r.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-48">
          <Icon name="Search" size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Tìm trong ${rows.length} ${ENTITY_LABEL[ctx.entity]}…`} className="w-full h-10 rounded-xl bg-white pl-9 pr-3 text-sm ring-1 ring-inset ring-ink-200 focus:outline-none focus:ring-2 focus:ring-brand-500" />
        </div>
        <div className="flex rounded-xl bg-ink-100 p-1">
          {[['list', 'List'], ['table', 'Table']].map(([k, ic]) => (
            <button key={k} onClick={() => setView(k)} aria-label={k === 'list' ? 'Dạng danh sách' : 'Dạng bảng'} className={cx('grid h-8 w-9 place-items-center rounded-lg transition', view === k ? 'bg-white  text-ink-900' : 'text-ink-500')}>
              <Icon name={ic} size={16} />
            </button>
          ))}
        </div>
      </div>
      <p className="mt-4 mb-2 text-[13px] text-ink-500">Hiển thị <b className="text-ink-800">{shown.length}</b> kết quả · cập nhật lúc {timeStr(rng(ctx.seed))} hôm nay</p>
      {shown.length === 0 ? <EmptyState title="Không có kết quả phù hợp" desc="Thử từ khoá khác hoặc xoá bộ lọc đang áp dụng." /> :
        view === 'table' ? <DataTable rows={shown} entity={ctx.entity} /> : (
          <div className="space-y-1">
            {shown.map((r, i) => (
              <div key={r.id + i} className="animate-fade-up" style={{ animationDelay: `${i * 35}ms` }}>
                <RowItem row={r} entity={ctx.entity} />
                {ctx.entity !== 'student' && ctx.entity !== 'code' && i < 3 && (
                  <p className="ml-15 -mt-1 mb-1 flex items-center gap-1.5 pl-3 text-xs text-ink-500"><Icon name="CornerDownRight" size={12} />{REASONS[(i + ctx.seed.length) % REASONS.length]}</p>
                )}
              </div>
            ))}
          </div>
        )}
      <ActionBar note={`Đồng bộ với Cổng đào tạo · ${dateStr(rng(ctx.seed + 'd'), 2)}`}>
        <Button icon="RefreshCw">Làm mới</Button>
        <Button variant="dark" icon="Download">Xuất danh sách</Button>
      </ActionBar>
    </>
  );
}

function DetailScreen({ ctx }) {
  const r = rng(ctx.seed);
  const row = makeRows(ctx.entity, ctx.seed, 1)[0];
  const conf = r.int(78, 96);
  const factors = [['Kết quả học tập', r.int(60, 95)], ['Mức độ tương tác', r.int(40, 90)], ['Mục tiêu cá nhân', r.int(50, 95)], ['Xu hướng cùng ngành', r.int(30, 85)]];
  return (
    <>
      <Card className="p-5">
        <div className="flex items-start gap-4">
          {row.avatar ? <Avatar text={row.avatar} size={52} /> : <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-brand-500 text-white"><Icon name="BookMarked" size={24} /></span>}
          <div className="min-w-0 flex-1">
            <p className="text-xl font-extrabold leading-snug text-ink-900">{row.title}</p>
            <p className="text-sm text-ink-500">{row.sub}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">{row.cells.map((c) => <Badge key={c}>{c}</Badge>)}</div>
          </div>
        </div>
      </Card>
      <SectionTitle>Vì sao hệ thống đề xuất</SectionTitle>
      <AiNote>
        Độ tin cậy của đề xuất: <b>{conf}%</b>. {REASONS[r.int(0, 5)]}; đồng thời {REASONS[r.int(0, 5)].toLowerCase()}.
      </AiNote>
      <SectionTitle>Các yếu tố ảnh hưởng</SectionTitle>
      <div className="space-y-3.5">
        {factors.map(([k, v]) => (
          <div key={k}>
            <div className="mb-1.5 flex justify-between text-sm"><span className="font-medium text-ink-700">{k}</span><span className="font-bold text-ink-900">{v}%</span></div>
            <Progress value={v} />
          </div>
        ))}
      </div>
      <SectionTitle>So với kỳ trước</SectionTitle>
      <div className="grid grid-cols-3 gap-3">
        {[['Điểm TB', '3.21', '+0.18'], ['Tín chỉ đạt', '18', '+3'], ['Chuyên cần', '94%', '+6%']].map(([k, v, d]) => (
          <Card key={k} className="p-3.5"><p className="text-xs text-ink-500">{k}</p><p className="text-xl font-extrabold text-ink-900">{v}</p><p className="text-xs font-semibold text-mint-700">{d}</p></Card>
        ))}
      </div>
      <ActionBar><Button icon="ThumbsDown">Không phù hợp</Button><Button variant="primary" icon="Check">Chấp nhận đề xuất</Button></ActionBar>
    </>
  );
}

function HistoryScreen({ ctx }) {
  const r = rng(ctx.seed);
  const verbs = ['đã nhận đề xuất mới', 'đã cập nhật', 'đã duyệt', 'đã xem', 'đã phản hồi', 'đã xuất báo cáo'];
  const items = Array.from({ length: 7 }, () => ({ who: r.next() > 0.4 ? personName(r) : 'Hệ thống AI', what: r.pick(verbs), date: dateStr(r, 40), time: timeStr(r) }))
    .sort((a, b) => b.date.split('/').reverse().join('').localeCompare(a.date.split('/').reverse().join('')));
  const [range, setRange] = useState('30 ngày');
  return (
    <>
      <div className="flex flex-wrap gap-2">{['7 ngày', '30 ngày', 'Học kỳ này', 'Tất cả'].map((x) => <Chip key={x} active={range === x} onClick={() => setRange(x)}>{x}</Chip>)}</div>
      <ol className="relative mt-6 ml-3 border-l-2 border-ink-100">
        {items.map((it, i) => (
          <li key={i} className="relative mb-5 ml-6 animate-fade-up" style={{ animationDelay: `${i * 40}ms` }}>
            <span className={cx('absolute -left-[37px] top-0 grid h-6 w-6 place-items-center rounded-full ring-4 ring-[var(--color-white)]', it.who === 'Hệ thống AI' ? 'bg-iris-500 text-white' : 'bg-brand-100 text-brand-700')}>
              <Icon name={it.who === 'Hệ thống AI' ? 'Cpu' : 'User'} size={12} />
            </span>
            <p className="text-sm"><b className="text-ink-900">{it.who}</b> <span className="text-ink-600">{it.what}</span> — <span className="text-ink-700">{makeRows(ctx.entity, ctx.seed + i, 1)[0].title}</span></p>
            <p className="text-xs text-ink-500">{it.date} · {it.time}</p>
          </li>
        ))}
      </ol>
      <ActionBar note="Lưu trữ 24 tháng gần nhất"><Button icon="Download">Xuất nhật ký</Button><Button variant="dark">Tải thêm</Button></ActionBar>
    </>
  );
}

function ReportScreen({ ctx }) {
  const r = rng(ctx.seed);
  const [period, setPeriod] = useState('Tuần');
  const series = makeSeries(ctx.seed + period, period === 'Tuần' ? 10 : 7, 30, 100);
  const labels = period === 'Tuần' ? WEEK_LABELS : MONTH_LABELS;
  const kpi = [
    ['Lượt sử dụng', (r.int(12, 48) * 100).toLocaleString('vi-VN'), `+${r.int(4, 22)}%`, 'Activity'],
    ['Tỷ lệ hài lòng', `${r.int(82, 96)}%`, `+${r.int(1, 6)}%`, 'ThumbsUp'],
    ['Độ chính xác', `${r.int(84, 95)}%`, `+${r.int(1, 4)}%`, 'Target'],
  ];
  const parts = [
    { label: 'Sinh viên', value: r.int(40, 70), color: 'var(--color-brand-500)' },
    { label: 'Giảng viên', value: r.int(10, 25), color: 'var(--color-iris-500)' },
    { label: 'Cố vấn', value: r.int(5, 15), color: 'var(--color-sun-500)' },
    { label: 'Thủ thư', value: r.int(3, 10), color: 'var(--color-mint-600)' },
  ];
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {kpi.map(([k, v, d, ic], i) => (
          <Card key={k} className="p-4">
            <div className="flex items-center justify-between"><span className="text-xs font-medium text-ink-500">{k}</span><Icon name={ic} size={16} className="text-ink-400" /></div>
            <p className="mt-1 text-3xl font-extrabold text-ink-900">{v}</p>
            <div className="flex items-center justify-between"><span className="text-xs font-semibold text-mint-700">{d} so với kỳ trước</span><Sparkline values={makeSeries(ctx.seed + k, 8)} width={60} height={22} color={['var(--color-brand-500)', 'var(--color-iris-500)', 'var(--color-mint-600)'][i]} /></div>
          </Card>
        ))}
      </div>
      <Card className="mt-4 p-5">
        <div className="mb-4 flex items-center justify-between">
          <div><p className="font-bold text-ink-900">Xu hướng theo thời gian</p><p className="text-xs text-ink-500">Học kỳ 1 · 2026–2027</p></div>
          <div className="flex rounded-xl bg-ink-100 p-1 text-[13px] font-semibold">
            {['Tuần', 'Tháng'].map((p) => <button key={p} onClick={() => setPeriod(p)} className={cx('rounded-lg px-3 py-1 transition', period === p ? 'bg-white  text-ink-900' : 'text-ink-500')}>{p}</button>)}
          </div>
        </div>
        <BarChart values={series} labels={labels} />
      </Card>
      <div className="mt-4 grid gap-4">
        <Card className="flex items-center gap-5 p-5">
          <Donut parts={parts} />
          <ul className="grid flex-1 grid-cols-2 gap-x-6 gap-y-2 text-sm">{parts.map((p) => <li key={p.label} className="flex items-center gap-2 whitespace-nowrap"><span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} /><span className="text-ink-600">{p.label}</span><b className="ml-auto pl-3">{p.value}</b></li>)}</ul>
        </Card>
        <Card className="p-5">
          <p className="mb-3 font-bold text-ink-900">Nổi bật</p>
          <div className="space-y-1">{makeRows(ctx.entity, ctx.seed + 'top', 4).map((row) => <RowItem key={row.id + row.title} row={row} entity={ctx.entity} />)}</div>
        </Card>
      </div>
      <ActionBar note="Số liệu tự động cập nhật mỗi 15 phút"><Button icon="Share2">Chia sẻ</Button><Button variant="dark" icon="Download">Xuất báo cáo</Button></ActionBar>
    </>
  );
}

function TrackScreen({ ctx }) {
  const r = rng(ctx.seed);
  const steps = ['Tiếp nhận', 'Đang xử lý', 'Kiểm tra', 'Hoàn tất'];
  const cur = r.int(1, 2);
  const [remind, setRemind] = useState(true);
  return (
    <>
      <Card className="p-5">
        <div className="flex items-center justify-between"><p className="font-bold text-ink-900">Tiến độ hiện tại</p><Badge tone="iris" icon="Clock">Dự kiến xong {dateStr(r, 0)}</Badge></div>
        <div className="mt-5 flex items-center">
          {steps.map((s, i) => (
            <React.Fragment key={s}>
              <div className="flex flex-col items-center gap-2">
                <span className={cx('grid h-9 w-9 place-items-center rounded-full text-sm font-bold', i < cur ? 'bg-mint-600 text-white' : i === cur ? 'bg-brand-600 text-white ring-4 ring-brand-100' : 'bg-ink-100 text-ink-400')}>{i < cur ? <Icon name="Check" size={16} /> : i + 1}</span>
                <span className={cx('text-xs font-semibold', i <= cur ? 'text-ink-900' : 'text-ink-400')}>{s}</span>
              </div>
              {i < steps.length - 1 && <div className={cx('mx-1 mb-6 h-0.5 flex-1', i < cur ? 'bg-mint-600' : 'bg-ink-200')} />}
            </React.Fragment>
          ))}
        </div>
      </Card>
      <SectionTitle>Mức độ hoàn thành theo tuần</SectionTitle>
      <Card className="p-5"><BarChart values={makeSeries(ctx.seed, 8, 20, 100)} labels={WEEK_LABELS} suffix="%" /></Card>
      <Toggle checked={remind} onChange={setRemind} label="Nhắc tôi khi có thay đổi" desc="Gửi thông báo trong ứng dụng và email" />
      <ActionBar><Button variant="primary" icon="Bell">Lưu theo dõi</Button></ActionBar>
    </>
  );
}

function CompareScreen({ ctx }) {
  const r = rng(ctx.seed);
  const crit = ['Điểm trung bình', 'Chuyên cần', 'Hoàn thành bài tập', 'Tương tác trên lớp', 'Kỹ năng mềm'];
  const a = crit.map(() => r.int(55, 95)), b = crit.map(() => r.int(55, 95));
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {[['Học kỳ trước', 'HK2 2025–2026', 'ink'], ['Học kỳ này', 'HK1 2026–2027', 'brand']].map(([t, s, tone]) => (
          <Card key={t} className={cx('p-4', tone === 'brand' && 'ring-2 ring-brand-300')}><p className="text-xs text-ink-500">{s}</p><p className="font-bold text-ink-900">{t}</p></Card>
        ))}
      </div>
      <div className="mt-5 space-y-4">
        {crit.map((c, i) => (
          <div key={c}>
            <div className="mb-1.5 flex justify-between text-sm"><span className="font-medium text-ink-700">{c}</span>
              <span className={cx('font-bold', b[i] >= a[i] ? 'text-mint-700' : 'text-red-600')}>{b[i] >= a[i] ? '+' : ''}{b[i] - a[i]}</span></div>
            <div className="space-y-1"><Progress value={a[i]} tone="sun" /><Progress value={b[i]} /></div>
          </div>
        ))}
      </div>
      <AiNote>Tiến bộ rõ nhất ở <b>{crit[b.map((v, i) => v - a[i]).indexOf(Math.max(...b.map((v, i) => v - a[i])))]}</b>. Nên duy trì nhịp học hiện tại và bổ sung 1 buổi ôn tập mỗi tuần.</AiNote>
      <ActionBar><Button variant="dark" icon="Download">Xuất bảng so sánh</Button></ActionBar>
    </>
  );
}

function FilterScreen({ ctx }) {
  const r = rng(ctx.seed);
  const groups = {
    student: [['Lớp', CLASSES.slice(0, 5)], ['Trạng thái', ['Đang học', 'Cần chú ý', 'Bảo lưu']], ['Học kỳ', ['HK1 2026–2027', 'HK2 2025–2026']]],
    course: [['Chương trình', ['Quản trị kinh doanh', 'Công tác xã hội', 'Luật', 'Truyền thông']], ['Học kỳ', ['HK1', 'HK2', 'Hè']], ['Loại học phần', ['Bắt buộc', 'Tự chọn', 'Bổ trợ']]],
    doc: [['Định dạng', ['Sách', 'Bài báo', 'Video', 'MOOC', 'Luận văn']], ['Ngôn ngữ', ['Tiếng Việt', 'English']], ['Chủ đề', TOPICS.slice(0, 6)]],
    question: [['Dạng câu hỏi', ['Trắc nghiệm', 'Tự luận', 'Điền khuyết']], ['Chủ đề', TOPICS.slice(0, 5)], ['Mức nhận thức', ['Nhớ', 'Hiểu', 'Vận dụng', 'Phân tích']]],
    code: [['Ngôn ngữ', ['Python', 'SQL', 'C++', 'Java']], ['Kết quả', ['Đạt toàn bộ', 'Đạt một phần', 'Lỗi biên dịch']]],
  }[ctx.entity];
  const [sel, setSel] = useState(() => ({ [groups[0][0]]: [groups[0][1][0]] }));
  const toggle = (g, v) => setSel((s) => { const cur = s[g] || []; return { ...s, [g]: cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v] }; });
  const active = Object.entries(sel).flatMap(([g, vs]) => vs.map((v) => [g, v]));
  const rows = makeRows(ctx.entity, ctx.seed + active.length, Math.max(2, 7 - active.length));
  return (
    <>
      {groups.map(([g, opts]) => (
        <div key={g} className="mb-5">
          <p className="mb-2 text-[13px] font-semibold text-ink-700">{g}</p>
          <div className="flex flex-wrap gap-2">{opts.map((o) => <Chip key={o} active={(sel[g] || []).includes(o)} onClick={() => toggle(g, o)}>{o}</Chip>)}</div>
        </div>
      ))}
      <div className="rounded-2xl bg-ink-50 p-4">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-semibold text-ink-800">Đang áp dụng {active.length} bộ lọc · <span className="text-brand-700">{rows.length} kết quả</span></p>
          {active.length > 0 && <button onClick={() => setSel({})} className="text-[13px] font-semibold text-brand-700 hover:underline">Xoá tất cả</button>}
        </div>
        <div className="flex flex-wrap gap-1.5">{active.map(([g, v]) => <Badge key={g + v} tone="brand">{v} <button onClick={() => toggle(g, v)} aria-label={`Bỏ ${v}`}><Icon name="X" size={12} /></button></Badge>)}</div>
        <div className="mt-3 space-y-1">{rows.slice(0, 4).map((row) => <RowItem key={row.id + row.title} row={row} entity={ctx.entity} />)}</div>
      </div>
      <ActionBar note={`Đã lưu ${r.int(2, 5)} bộ lọc yêu thích`}><Button icon="BookMarked">Lưu bộ lọc</Button><Button variant="primary" icon="Check">Áp dụng bộ lọc</Button></ActionBar>
    </>
  );
}

function SearchScreen({ ctx }) {
  const [q, setQ] = useState(ctx.entity === 'doc' ? 'tác động của bình đẳng giới tới thị trường lao động' : 'cách tính thặng dư tiêu dùng');
  const [lang, setLang] = useState('Tất cả');
  const rows = makeRows(ctx.entity === 'student' ? 'doc' : ctx.entity, ctx.seed + q.length, 5).filter((x) => lang === 'Tất cả' || x.cells[1] === lang);
  return (
    <>
      <div className="relative">
        <Icon name="Search" size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-600" />
        <input value={q} onChange={(e) => setQ(e.target.value)} className="w-full h-14 rounded-2xl bg-white pl-12 pr-28 text-[15px] ring-2 ring-brand-200 focus:outline-none focus:ring-brand-500 " aria-label="Câu truy vấn" />
        <Button variant="primary" size="sm" className="absolute right-2 top-1/2 -translate-y-1/2">Tìm</Button>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2 text-[13px]">
        <Badge tone="iris">Ý định: tìm tài liệu học thuật</Badge>
        <Badge tone="ink" icon="Languages">Mở rộng sang tiếng Anh</Badge>
        <span className="ml-auto flex gap-1.5">{['Tất cả', 'Tiếng Việt', 'English'].map((l) => <Chip key={l} active={lang === l} onClick={() => setLang(l)}>{l}</Chip>)}</span>
      </div>
      <p className="mt-5 mb-2 text-[13px] text-ink-500">Khoảng {rows.length * 23} kết quả · 0,{rng(q).int(12, 48)} giây · xếp theo độ liên quan</p>
      <div className="space-y-2">
        {rows.map((row, i) => (
          <Card key={row.id + i} className="p-4 hover: transition-shadow animate-fade-up" style={{ animationDelay: `${i * 40}ms` }}>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold text-iris-700 hover:underline">{row.title}</p>
                <p className="text-xs text-ink-500">{row.sub} · {row.cells.join(' · ')}</p>
                <p className="mt-1.5 text-sm text-ink-600 line-clamp-2">… đoạn trích có nội dung liên quan tới <mark className="rounded bg-sun-100 px-0.5">{q.split(' ').slice(0, 3).join(' ')}</mark>, được hệ thống nhận diện theo ngữ nghĩa dù không trùng khớp từ khoá …</p>
              </div>
              <ScorePill value={row.score} />
            </div>
          </Card>
        ))}
      </div>
      <ActionBar note="Gợi ý: “giới và việc làm”, “gender pay gap”"><Button icon="History">Lịch sử tìm kiếm</Button></ActionBar>
    </>
  );
}

function ExportScreen({ ctx }) {
  const toast = useToast();
  const [fmt, setFmt] = useState('xlsx');
  const [state, setState] = useState('idle');
  const [pct, setPct] = useState(0);
  const cols = ENTITY_COLUMNS[ctx.entity].concat(['Ngày cập nhật', 'Người phụ trách']);
  const [checked, setChecked] = useState(cols.slice(0, 4));
  useEffect(() => {
    if (state !== 'run') return;
    const t = setInterval(() => setPct((p) => { if (p >= 100) { clearInterval(t); setState('done'); toast('Đã tạo file thành công'); return 100; } return p + 12; }), 120);
    return () => clearInterval(t);
  }, [state]);
  const fname = `edusmart_${ctx.uc.name.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 32)}_03122026.${fmt}`;
  return (
    <>
      <SectionTitle>Định dạng</SectionTitle>
      <div className="grid grid-cols-3 gap-3">
        {[['xlsx', 'Excel', 'FileSpreadsheet', 'text-mint-700'], ['pdf', 'PDF', 'FileText', 'text-red-600'], ['csv', 'CSV', 'Hash', 'text-iris-600']].map(([k, l, ic, c]) => (
          <button key={k} onClick={() => setFmt(k)} className={cx('rounded-2xl p-4 text-left ring-1 transition-all', fmt === k ? 'ring-2 ring-brand-500 bg-brand-50/50' : 'ring-ink-200 hover:ring-ink-300 bg-white')}>
            <Icon name={ic} size={22} className={c} /><p className="mt-2 font-bold text-ink-900">{l}</p><p className="text-xs text-ink-500">.{k}</p>
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field label="Phạm vi thời gian"><Select options={['Học kỳ 1 · 2026–2027', '30 ngày gần nhất', 'Năm học 2025–2026', 'Tuỳ chọn…']} /></Field>
        <Field label="Đối tượng"><Select options={['Tất cả', ...CLASSES.slice(0, 3)]} /></Field>
      </div>
      <SectionTitle>Cột dữ liệu</SectionTitle>
      <div className="grid grid-cols-2 gap-2">
        {cols.map((c) => (
          <label key={c} className="flex items-center gap-2 rounded-xl px-3 py-2 ring-1 ring-ink-200 text-sm cursor-pointer hover:bg-ink-50">
            <input type="checkbox" className="h-4 w-4 accent-brand-600" checked={checked.includes(c)} onChange={() => setChecked((x) => x.includes(c) ? x.filter((y) => y !== c) : [...x, c])} />{c}
          </label>
        ))}
      </div>
      <Card className="mt-5 flex items-center gap-3 p-4">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink-100"><Icon name="Paperclip" size={18} /></span>
        <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{fname}</p>
          {state === 'idle' ? <p className="text-xs text-ink-500">{checked.length} cột · khoảng {rng(ctx.seed).int(120, 980)} dòng</p> : <Progress value={pct} tone={state === 'done' ? 'mint' : 'brand'} className="mt-1.5" />}
        </div>
        {state === 'done' && <Badge tone="mint" icon="Check">Sẵn sàng</Badge>}
      </Card>
      <ActionBar>
        {state === 'done' ? <Button variant="success" icon="Download">Tải xuống</Button> :
          <Button variant="primary" icon={state === 'run' ? 'LoaderCircle' : 'Download'} onClick={() => { setPct(0); setState('run'); }} disabled={state === 'run'}>{state === 'run' ? 'Đang tạo file…' : 'Xuất file'}</Button>}
      </ActionBar>
    </>
  );
}

function RateScreen({ ctx }) {
  const toast = useToast();
  const [stars, setStars] = useState(4);
  const [thumb, setThumb] = useState('up');
  const [tags, setTags] = useState(['Đúng nhu cầu']);
  const tagList = ['Đúng nhu cầu', 'Dễ hiểu', 'Kịp thời', 'Chưa sát trình độ', 'Thiếu ví dụ', 'Trùng lặp'];
  const row = makeRows(ctx.entity, ctx.seed, 1)[0];
  return (
    <>
      <Card className="p-4"><RowItem row={row} entity={ctx.entity} right={<span />} /></Card>
      <div className="mt-6 text-center">
        <p className="font-bold text-ink-900">Bạn thấy nội dung này thế nào?</p>
        <div className="mt-3 flex justify-center"><Stars value={stars} onChange={setStars} size={34} /></div>
        <p className="mt-1 text-sm font-semibold text-sun-700">{['', 'Chưa hữu ích', 'Tạm được', 'Ổn', 'Hữu ích', 'Rất hữu ích'][stars]}</p>
        <div className="mt-4 inline-flex gap-2">
          {[['up', 'ThumbsUp', 'Hữu ích'], ['down', 'ThumbsDown', 'Không hữu ích']].map(([k, ic, l]) => (
            <Button key={k} variant={thumb === k ? (k === 'up' ? 'success' : 'danger') : 'outline'} icon={ic} onClick={() => setThumb(k)}>{l}</Button>
          ))}
        </div>
      </div>
      <SectionTitle>Điều gì khiến bạn chọn như vậy?</SectionTitle>
      <div className="flex flex-wrap gap-2">{tagList.map((t) => <Chip key={t} active={tags.includes(t)} onClick={() => setTags((x) => x.includes(t) ? x.filter((y) => y !== t) : [...x, t])}>{t}</Chip>)}</div>
      <div className="mt-5"><Field label="Góp ý thêm (không bắt buộc)" hint="Phản hồi giúp hệ thống gợi ý chính xác hơn cho bạn."><Textarea placeholder="Ví dụ: mong có thêm tài liệu tiếng Việt…" /></Field></div>
      <ActionBar><Button variant="primary" icon="Send" onClick={() => toast('Cảm ơn bạn đã đánh giá!')}>Gửi đánh giá</Button></ActionBar>
    </>
  );
}

function ApproveScreen({ ctx }) {
  const toast = useToast();
  const rows = useMemo(() => makeRows(ctx.entity, ctx.seed, 5).map((x, i) => ({ ...x, st: i === 0 ? 'review' : 'pending' })), [ctx]);
  const [items, setItems] = useState(rows);
  const [cur, setCur] = useState(0);
  const act = (st, msg) => { setItems((x) => x.map((it, i) => i === cur ? { ...it, st } : it)); toast(msg, st === 'rejected' ? 'danger' : 'mint'); setCur((c) => Math.min(c + 1, items.length - 1)); };
  const it = items[cur];
  const stBadge = { review: ['Đang xem', 'iris'], pending: ['Chờ duyệt', 'sun'], approved: ['Đã duyệt', 'mint'], rejected: ['Từ chối', 'danger'], revise: ['Yêu cầu sửa', 'brand'] };
  const done = items.filter((x) => x.st === 'approved' || x.st === 'rejected').length;
  return (
    <>
      <div className="mb-4 flex items-center gap-3"><Progress value={(done / items.length) * 100} tone="mint" /><span className="whitespace-nowrap text-[13px] font-semibold text-ink-600">{done}/{items.length} đã xử lý</span></div>
      <div className="grid gap-4 sm:grid-cols-[220px_1fr]">
        <div className="space-y-1.5">
          {items.map((x, i) => (
            <button key={x.id + i} onClick={() => setCur(i)} className={cx('w-full rounded-xl p-3 text-left transition', i === cur ? 'bg-ink-900 text-white' : 'bg-white ring-1 ring-ink-200 hover:ring-ink-300')}>
              <p className="line-clamp-1 text-[13px] font-semibold">{x.title}</p>
              <span className="mt-1 inline-block"><Badge tone={stBadge[i === cur ? 'review' : x.st][1]}>{stBadge[i === cur && x.st === 'pending' ? 'review' : x.st][0]}</Badge></span>
            </button>
          ))}
        </div>
        <Card className="p-5">
          <div className="flex items-center gap-2"><Badge tone="iris">Đề xuất tự động</Badge><span className="text-xs text-ink-500">Gửi bởi {LECTURERS[cur % LECTURERS.length]} · {dateStr(rng(ctx.seed + cur), 5)}</span></div>
          <p className="mt-3 text-xl font-extrabold leading-snug text-ink-900">{it.title}</p>
          <p className="text-sm text-ink-500">{it.sub}</p>
          <div className="mt-4 space-y-2 rounded-xl bg-ink-50 p-4 text-sm text-ink-700">
            <p className="font-semibold text-ink-900">Danh mục kiểm tra</p>
            {['Nội dung chính xác, không sai lệch kiến thức', 'Phù hợp chuẩn đầu ra học phần', 'Ngôn ngữ phù hợp, không thiên kiến giới', 'Đã kiểm tra trùng lặp'].map((c, i) => (
              <label key={c} className="flex items-center gap-2"><input type="checkbox" defaultChecked={i < 3} className="h-4 w-4 accent-mint-600" />{c}</label>
            ))}
          </div>
          <div className="mt-4"><Field label="Ghi chú cho người gửi"><Textarea placeholder="Nhập nhận xét…" /></Field></div>
        </Card>
      </div>
      <ActionBar>
        <Button icon="X" onClick={() => act('rejected', 'Đã từ chối')}>Từ chối</Button>
        <Button variant="soft" icon="Pencil" onClick={() => act('revise', 'Đã gửi yêu cầu chỉnh sửa')}>Yêu cầu sửa</Button>
        <Button variant="success" icon="Check" onClick={() => act('approved', 'Đã duyệt thành công')}>Duyệt</Button>
      </ActionBar>
    </>
  );
}

function ConfigScreen({ ctx }) {
  const toast = useToast();
  const r = rng(ctx.seed);
  const [a, setA] = useState(r.int(60, 80));
  const [b, setB] = useState(r.int(30, 50));
  const [t1, setT1] = useState(true);
  const [t2, setT2] = useState(false);
  const [t3, setT3] = useState(true);
  return (
    <>
      <Card className="p-5">
        <p className="font-bold text-ink-900">Ngưỡng áp dụng</p>
        {[['Ngưỡng tăng mức', a, setA, 'Khi tỷ lệ trả lời đúng vượt mức này'], ['Ngưỡng giảm mức', b, setB, 'Khi tỷ lệ trả lời đúng thấp hơn mức này']].map(([l, v, set, d]) => (
          <div key={l} className="mt-4">
            <div className="flex justify-between text-sm"><span className="font-semibold text-ink-700">{l}</span><b className="text-brand-700">{v}%</b></div>
            <input type="range" min={0} max={100} value={v} onChange={(e) => set(Number(e.target.value))} className="mt-2 w-full accent-brand-600" aria-label={l} />
            <p className="text-xs text-ink-500">{d}</p>
          </div>
        ))}
      </Card>
      <Card className="mt-4 divide-y divide-ink-100 px-5 py-1">
        <Toggle checked={t1} onChange={setT1} label="Tự động áp dụng" desc="Áp dụng ngay khi có dữ liệu mới, không cần duyệt thủ công" />
        <Toggle checked={t2} onChange={setT2} label="Chỉ áp dụng cho lớp thí điểm" desc="Giới hạn trong các lớp đã đăng ký thí điểm" />
        <Toggle checked={t3} onChange={setT3} label="Thông báo cho giảng viên" desc="Gửi tóm tắt thay đổi hằng tuần" />
      </Card>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="Mô hình AI"><Select options={['EduSmart Reasoning v3 (khuyến nghị)', 'EduSmart Lite v2', 'Quy tắc cố định']} /></Field>
        <Field label="Chu kỳ cập nhật"><Select options={['Hằng ngày · 02:00', 'Hằng tuần · Chủ nhật', 'Thủ công']} /></Field>
      </div>
      <ActionBar note="Thay đổi lần cuối bởi ThS. Lê Minh Châu"><Button>Khôi phục mặc định</Button><Button variant="primary" icon="Save" onClick={() => toast('Đã lưu cấu hình')}>Lưu cấu hình</Button></ActionBar>
    </>
  );
}

function FormScreen({ ctx, mode }) {
  const toast = useToast();
  const row = makeRows(ctx.entity, ctx.seed, 1)[0];
  const r = rng(ctx.seed);
  return (
    <>
      {mode === 'edit' && (
        <div className="mb-5 flex items-center gap-3 rounded-2xl bg-sun-50 p-4 ring-1 ring-sun-100 text-sm text-sun-700">
          <Icon name="Info" size={18} />Bạn đang chỉnh sửa giá trị do hệ thống AI đề xuất. Thay đổi sẽ được ghi vào lịch sử.
        </div>
      )}
      <div className="grid gap-4">
        <Field label={mode === 'create' ? 'Tên mục mới' : 'Tiêu đề'}><Input defaultValue={mode === 'create' ? '' : row.title} placeholder="Nhập tiêu đề…" /></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Chủ đề"><Select options={TOPICS} /></Field>
          <Field label="Áp dụng cho"><Select options={['Cá nhân tôi', ...CLASSES.slice(0, 3), 'Toàn khoa']} /></Field>
        </div>
        {mode === 'edit' && (
          <Card className="p-4">
            <p className="mb-3 text-[13px] font-semibold text-ink-700">Giá trị đề xuất → Giá trị mới</p>
            <div className="flex items-center gap-3">
              <div className="flex-1 rounded-xl bg-ink-50 p-3"><p className="text-xs text-ink-500">AI đề xuất</p><p className="font-bold text-ink-700 line-through decoration-ink-400">{r.int(14, 18)} tín chỉ / kỳ</p></div>
              <Icon name="ArrowRight" className="text-ink-400" />
              <div className="flex-1 rounded-xl bg-brand-50 p-3 ring-1 ring-brand-200"><p className="text-xs text-brand-700">Điều chỉnh</p><p className="font-bold text-brand-800">{r.int(19, 22)} tín chỉ / kỳ</p></div>
            </div>
          </Card>
        )}
        <Field label="Mô tả / lý do" hint="Tối đa 500 ký tự"><Textarea defaultValue={mode === 'create' ? '' : ctx.uc.overview} /></Field>
        <Field label="Thẻ"><div className="flex flex-wrap gap-2">{TOPICS.slice(0, 4).map((t, i) => <Chip key={t} active={i < 2}>{t}</Chip>)}<Chip icon="Plus">Thêm thẻ</Chip></div></Field>
      </div>
      <ActionBar><Button>Huỷ</Button><Button variant="primary" icon={mode === 'create' ? 'Plus' : 'Save'} onClick={() => toast(mode === 'create' ? 'Đã tạo thành công' : 'Đã lưu thay đổi')}>{mode === 'create' ? 'Tạo mới' : 'Lưu thay đổi'}</Button></ActionBar>
    </>
  );
}

function DeleteScreen({ ctx }) {
  const toast = useToast();
  const rows = useMemo(() => makeRows(ctx.entity, ctx.seed, 5), [ctx]);
  const [sel, setSel] = useState([rows[1]?.id + rows[1]?.title]);
  const [items, setItems] = useState(rows);
  const key = (r) => r.id + r.title;
  return (
    <>
      <p className="mb-3 text-sm text-ink-600">Chọn các mục không còn phù hợp. Mục đã xoá được chuyển vào <b>Thùng rác</b> và có thể khôi phục trong 30 ngày.</p>
      {items.length === 0 ? <EmptyState icon="Inbox" title="Không còn mục nào" desc="Danh sách đã được dọn sạch." /> : (
        <div className="space-y-1">{items.map((r) => <RowItem key={key(r)} row={r} entity={ctx.entity} selectable selected={sel.includes(key(r))} onSelect={() => setSel((s) => s.includes(key(r)) ? s.filter((x) => x !== key(r)) : [...s, key(r)])} />)}</div>
      )}
      {sel.length > 0 && (
        <div className="mt-5 flex gap-3 rounded-2xl bg-red-50 p-4 text-sm text-red-700 ring-1 ring-red-100 animate-fade-in">
          <Icon name="TriangleAlert" size={18} className="shrink-0" />Bạn sắp xoá <b>{sel.length}</b> mục. Người dùng liên quan sẽ không còn thấy các mục này.
        </div>
      )}
      <ActionBar><Button onClick={() => setSel([])}>Bỏ chọn</Button><Button variant="danger" icon="Trash2" disabled={!sel.length} onClick={() => { setItems((x) => x.filter((r) => !sel.includes(key(r)))); toast(`Đã xoá ${sel.length} mục`, 'danger'); setSel([]); }}>Xoá {sel.length || ''} mục</Button></ActionBar>
    </>
  );
}

function SendScreen({ ctx }) {
  const toast = useToast();
  const r = rng(ctx.seed);
  const [to, setTo] = useState([r.pick(LECTURERS), 'Phòng Đào tạo']);
  const options = ['Phòng Đào tạo', 'Phòng Công tác sinh viên', 'Ban Chủ nhiệm khoa', ...LECTURERS.slice(0, 3), 'Lớp ' + CLASSES[0]];
  return (
    <>
      <Field label="Người nhận">
        <div className="flex min-h-11 flex-wrap items-center gap-1.5 rounded-xl p-2 ring-1 ring-ink-200">
          {to.map((t) => <Badge key={t} tone="brand">{t}<button onClick={() => setTo((x) => x.filter((y) => y !== t))} aria-label={`Bỏ ${t}`}><Icon name="X" size={12} /></button></Badge>)}
          <span className="px-1 text-sm text-ink-400">Thêm người nhận…</span>
        </div>
      </Field>
      <div className="mt-2 flex flex-wrap gap-1.5">{options.filter((o) => !to.includes(o)).slice(0, 5).map((o) => <Chip key={o} icon="Plus" onClick={() => setTo((x) => [...x, o])}>{o}</Chip>)}</div>
      <div className="mt-5 grid gap-4">
        <Field label="Tiêu đề"><Input defaultValue={`[EduSmart] ${ctx.uc.name}`} /></Field>
        <Field label="Nội dung"><Textarea rows={5} defaultValue={`Kính gửi Thầy/Cô,\n\nHệ thống gửi kèm kết quả “${ctx.uc.name.toLowerCase()}” của kỳ học hiện tại để Thầy/Cô xem xét.\n\nTrân trọng.`} /></Field>
      </div>
      <Card className="mt-4 flex items-center gap-3 p-3.5">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-mint-50 text-mint-700"><Icon name="FileSpreadsheet" size={17} /></span>
        <div className="flex-1"><p className="text-sm font-semibold">bao_cao_hk1_2026.xlsx</p><p className="text-xs text-ink-500">248 KB · tự động đính kèm</p></div>
        <Badge tone="mint">Đã đính kèm</Badge>
      </Card>
      <ActionBar note="Có thể hẹn giờ gửi"><Button icon="Clock">Hẹn giờ</Button><Button variant="primary" icon="Send" onClick={() => toast(`Đã gửi đến ${to.length} người nhận`)}>Gửi</Button></ActionBar>
    </>
  );
}

function SubmitScreen({ ctx }) {
  const toast = useToast();
  const [files, setFiles] = useState([{ n: 'bai_tap_tuan_6.py', s: '4,2 KB', p: 100 }]);
  const [drag, setDrag] = useState(false);
  const add = () => { const f = { n: `tai_lieu_bo_sung_${files.length + 1}.pdf`, s: '1,3 MB', p: 0 }; setFiles((x) => [...x, f]); let p = 0; const t = setInterval(() => { p += 20; setFiles((x) => x.map((y) => y.n === f.n ? { ...y, p: Math.min(p, 100) } : y)); if (p >= 100) clearInterval(t); }, 150); };
  return (
    <>
      <Card className="flex items-center justify-between p-4">
        <div><p className="font-bold text-ink-900">{COURSES[6][1]} · Bài tập tuần 6</p><p className="text-xs text-ink-500">Hạn nộp: 23:59 · 07/12/2026</p></div>
        <Badge tone="sun" icon="Clock">Còn 3 ngày</Badge>
      </Card>
      <button onClick={add} onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); add(); }}
        className={cx('mt-4 flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 transition', drag ? 'border-brand-500 bg-brand-50' : 'border-ink-300 hover:border-brand-400 hover:bg-brand-50/40')}>
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-100 text-brand-700"><Icon name="Upload" size={22} /></span>
        <p className="mt-3 font-semibold text-ink-900">Kéo thả file vào đây hoặc <span className="text-brand-700">chọn từ máy</span></p>
        <p className="text-xs text-ink-500">Hỗ trợ .py, .sql, .zip, .pdf, .docx · tối đa 50 MB</p>
      </button>
      <div className="mt-4 space-y-2">
        {files.map((f) => (
          <Card key={f.n} className="flex items-center gap-3 p-3">
            <Icon name="FileText" size={18} className="text-ink-500" />
            <div className="flex-1"><div className="flex justify-between text-sm"><span className="font-semibold">{f.n}</span><span className="text-xs text-ink-500">{f.s}</span></div><Progress value={f.p} tone={f.p === 100 ? 'mint' : 'brand'} className="mt-1.5 h-1.5" /></div>
            {f.p === 100 && <Icon name="CircleCheck" size={18} className="text-mint-600" />}
          </Card>
        ))}
      </div>
      <ActionBar note="Hệ thống sẽ tự chấm và trả kết quả trong ~1 phút"><Button variant="primary" icon="Send" onClick={() => toast('Nộp bài thành công')}>Nộp bài</Button></ActionBar>
    </>
  );
}

function OpenScreen({ ctx }) {
  const row = makeRows(ctx.entity === 'student' ? 'doc' : ctx.entity, ctx.seed, 1)[0];
  const [zoom, setZoom] = useState(100);
  const isMedia = /video|mooc/i.test(row.kind || '') || /video|mooc|liên kết/i.test(ctx.tx);
  return (
    <>
      <div className="flex items-center justify-between rounded-xl bg-ink-900 px-3 py-2 text-white">
        <p className="truncate text-sm font-semibold">{row.title}</p>
        <div className="flex items-center gap-1">
          <button onClick={() => setZoom((z) => Math.max(60, z - 10))} className="grid h-8 w-8 place-items-center rounded-lg hover:bg-white/10" aria-label="Thu nhỏ"><Icon name="ZoomOut" size={16} /></button>
          <span className="w-11 text-center text-xs">{zoom}%</span>
          <button onClick={() => setZoom((z) => Math.min(160, z + 10))} className="grid h-8 w-8 place-items-center rounded-lg hover:bg-white/10" aria-label="Phóng to"><Icon name="ZoomIn" size={16} /></button>
        </div>
      </div>
      {isMedia ? (
        <div className="relative mt-3 aspect-video overflow-hidden rounded-2xl grain-photo">
          <div className="absolute inset-0 grid place-items-center"><span className="grid h-16 w-16 place-items-center rounded-full bg-white/95 text-brand-700 "><Icon name="Play" size={28} /></span></div>
          <div className="absolute inset-x-4 bottom-4"><div className="h-1.5 rounded-full bg-white/30"><div className="h-full w-1/3 rounded-full bg-white" /></div><p className="mt-1.5 text-xs text-white/90">12:04 / 38:20 · Chương 2</p></div>
        </div>
      ) : (
        <div className="mt-3 rounded-2xl bg-ink-100 p-4 sm:p-6">
          <div className="mx-auto max-w-md rounded-lg bg-white p-7  origin-top transition-transform" style={{ transform: `scale(${zoom / 100})` }}>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-700">Chương 2</p>
            <p className="mt-1 text-lg font-bold leading-snug">{row.title}</p>
            <div className="mt-4 space-y-2">{Array.from({ length: 9 }, (_, i) => <div key={i} className="h-2 rounded bg-ink-200" style={{ width: `${70 + ((i * 37) % 30)}%` }} />)}</div>
            <div className="mt-4 rounded-lg bg-sun-50 p-3 text-xs text-sun-700">Đoạn được đánh dấu: định nghĩa và ví dụ minh hoạ</div>
            <div className="mt-4 space-y-2">{Array.from({ length: 6 }, (_, i) => <div key={i} className="h-2 rounded bg-ink-200" style={{ width: `${60 + ((i * 53) % 40)}%` }} />)}</div>
          </div>
        </div>
      )}
      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
        {[['Trang', '42/318'], ['Đã đọc', '13%'], ['Ghi chú', '5']].map(([k, v]) => <Card key={k} className="p-3"><p className="text-xs text-ink-500">{k}</p><p className="font-bold">{v}</p></Card>)}
      </div>
      <ActionBar><Button icon="BookMarked">Đánh dấu</Button><Button variant="dark" icon="ExternalLink">Mở toàn màn hình</Button></ActionBar>
    </>
  );
}

function SaveScreen({ ctx }) {
  const toast = useToast();
  const folders = ctx.entity === 'question' ? ['Ngân hàng câu hỏi · Kinh tế vi mô', 'Ngân hàng đề · Giữa kỳ', 'Câu hỏi luyện tập'] : ['Kế hoạch học tập HK2', 'Tài liệu ôn thi', 'Đọc sau', 'Chia sẻ với nhóm'];
  const [f, setF] = useState(folders[0]);
  return (
    <>
      <Card className="p-4"><RowItem row={makeRows(ctx.entity, ctx.seed, 1)[0]} entity={ctx.entity} right={<span />} /></Card>
      <SectionTitle>Lưu vào</SectionTitle>
      <div className="space-y-2">
        {folders.map((x) => (
          <button key={x} onClick={() => setF(x)} className={cx('flex w-full items-center gap-3 rounded-xl p-3.5 text-left ring-1 transition', f === x ? 'ring-2 ring-brand-500 bg-brand-50/50' : 'ring-ink-200 hover:bg-ink-50')}>
            <Icon name="Folder" size={18} className={f === x ? 'text-brand-600' : 'text-ink-400'} /><span className="flex-1 text-sm font-semibold">{x}</span>{f === x && <Icon name="CircleCheck" size={18} className="text-brand-600" />}
          </button>
        ))}
        <button className="flex w-full items-center gap-3 rounded-xl p-3.5 text-sm font-semibold text-brand-700 ring-1 ring-dashed ring-brand-300 hover:bg-brand-50"><Icon name="Plus" size={18} />Tạo thư mục mới</button>
      </div>
      <ActionBar><Button variant="primary" icon="Save" onClick={() => toast(`Đã lưu vào “${f}”`)}>Lưu</Button></ActionBar>
    </>
  );
}

function PickScreen({ ctx }) {
  const rows = useMemo(() => makeRows(ctx.entity === 'student' ? 'course' : ctx.entity, ctx.seed, 6), [ctx]);
  const [sel, setSel] = useState([0]);
  const [step] = useState(1);
  return (
    <>
      <div className="mb-5 flex items-center gap-2 text-[13px] font-semibold">
        {['Chọn nguồn', 'Thiết lập', 'Xem trước'].map((s, i) => (
          <React.Fragment key={s}><span className={cx('flex items-center gap-1.5', i < step ? 'text-brand-700' : 'text-ink-400')}><span className={cx('grid h-6 w-6 place-items-center rounded-full text-xs', i < step ? 'bg-brand-600 text-white' : 'bg-ink-100')}>{i + 1}</span>{s}</span>{i < 2 && <span className="h-px flex-1 bg-ink-200" />}</React.Fragment>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {rows.map((r, i) => (
          <button key={r.id + i} onClick={() => setSel((s) => s.includes(i) ? s.filter((x) => x !== i) : [...s, i])} className={cx('relative rounded-2xl p-4 text-left ring-1 transition-all', sel.includes(i) ? 'ring-2 ring-brand-500 bg-brand-50/40' : 'ring-ink-200 hover:ring-ink-300 bg-white')}>
            {sel.includes(i) && <span className="absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-brand-600 text-white"><Icon name="Check" size={14} /></span>}
            <p className="pr-7 font-semibold leading-snug text-ink-900 line-clamp-2">{r.title}</p>
            <p className="mt-1 text-xs text-ink-500">{r.sub}</p>
            <div className="mt-2 flex gap-1.5">{r.cells.map((c) => <Badge key={c}>{c}</Badge>)}</div>
          </button>
        ))}
      </div>
      <ActionBar note={`Đã chọn ${sel.length} mục`}><Button>Huỷ</Button><Button variant="primary" iconRight="ArrowRight" disabled={!sel.length}>Tiếp tục</Button></ActionBar>
    </>
  );
}

function ChatScreen({ ctx }) {
  const [msgs, setMsgs] = useState(() => [
    { me: true, t: 'Thặng dư tiêu dùng là gì và tính như thế nào ạ?' },
    { me: false, t: 'Thặng dư tiêu dùng là phần chênh lệch giữa mức giá người mua sẵn sàng trả và mức giá thực tế. Trên đồ thị, đó là diện tích tam giác nằm dưới đường cầu và trên đường giá.', cite: ['Giáo trình Kinh tế vi mô — tr. 112', 'Bài giảng tuần 4'] },
  ]);
  const [v, setV] = useState('');
  const [typing, setTyping] = useState(false);
  const send = () => {
    if (!v.trim()) return;
    setMsgs((m) => [...m, { me: true, t: v }]); setV(''); setTyping(true);
    setTimeout(() => { setTyping(false); setMsgs((m) => [...m, { me: false, t: 'Câu hỏi hay! Mình đã tìm thấy 3 tài liệu liên quan trong thư viện. Bạn muốn mình tóm tắt nội dung chính hay đưa ra ví dụ bài tập?', cite: ['Thư viện số — 3 kết quả'] }]); }, 1100);
  };
  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 space-y-4">
        {msgs.map((m, i) => (
          <div key={i} className={cx('flex gap-2.5 animate-fade-up', m.me && 'flex-row-reverse')}>
            {m.me ? <Avatar text={CURRENT_USER.initials} size={32} /> : <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-iris-500 text-white"><Icon name="Bot" size={16} /></span>}
            <div className={cx('max-w-[80%] px-4 py-3 text-sm leading-relaxed', m.me ? 'rounded-tr-md bg-brand-600 text-white' : 'rounded-[3px] bg-white ring-1 ring-ink-200 text-ink-800')}>
              {m.t}
              {m.cite && <div className="mt-2 flex flex-wrap gap-1.5">{m.cite.map((c) => <span key={c} className="inline-flex items-center gap-1 rounded-lg bg-iris-50 px-2 py-0.5 text-xs font-medium text-iris-700"><Icon name="BookOpen" size={11} />{c}</span>)}</div>}
            </div>
          </div>
        ))}
        {typing && <div className="flex gap-1.5 pl-11">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-ink-300" style={{ animationDelay: `${i * 120}ms` }} />)}</div>}
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">{['Cho mình ví dụ', 'Tóm tắt ngắn gọn', 'Gợi ý bài tập'].map((s) => <Chip key={s} onClick={() => setV(s)}>{s}</Chip>)}</div>
      <ActionBar>
        <div className="flex w-full items-center gap-2">
          <input value={v} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} placeholder="Hỏi bất cứ điều gì về bài học…" className="h-11 flex-1 rounded-xl bg-ink-50 px-4 text-sm ring-1 ring-inset ring-ink-200 focus:outline-none focus:ring-2 focus:ring-brand-500" aria-label="Nhập câu hỏi" />
          <Button variant="primary" icon="Send" onClick={send} aria-label="Gửi câu hỏi" />
        </div>
      </ActionBar>
    </div>
  );
}

function GradeScreen({ ctx }) {
  const toast = useToast();
  const r = rng(ctx.seed);
  const tests = Array.from({ length: 8 }, (_, i) => ({ n: `Test #${i + 1}`, ok: r.next() > 0.2, ms: r.int(8, 120) }));
  const pass = tests.filter((t) => t.ok).length;
  const name = personName(r);
  return (
    <>
      <div className="flex items-center gap-3"><Avatar text={initials(name)} size={40} /><div><p className="font-bold">{name}</p><p className="text-xs text-ink-500">Bài 3 — Hàm & đệ quy · nộp {dateStr(r, 3)} {timeStr(r)}</p></div>
        <div className="ml-auto text-right"><p className="text-3xl font-extrabold text-mint-700">{(pass / 8 * 10).toFixed(1)}</p><p className="text-xs text-ink-500">điểm tự động</p></div></div>
      <pre className="mt-4 overflow-x-auto rounded-[3px] bg-ink-900 p-4 text-[13px] leading-relaxed text-ink-100"><code>{`def fibonacci(n: int) -> int:
    """Trả về số Fibonacci thứ n."""
    if n < 2:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

print([fibonacci(i) for i in range(10)])`}</code></pre>
      <SectionTitle right={<Badge tone="mint">{pass}/8 đạt</Badge>}>Kết quả test</SectionTitle>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {tests.map((t) => (
          <div key={t.n} className={cx('rounded-xl p-2.5 text-sm ring-1', t.ok ? 'bg-mint-50 ring-mint-100 text-mint-700' : 'bg-red-50 ring-red-100 text-red-700')}>
            <div className="flex items-center gap-1.5 font-semibold"><Icon name={t.ok ? 'CircleCheck' : 'CircleX'} size={15} />{t.n}</div><p className="text-xs opacity-80">{t.ms} ms</p>
          </div>
        ))}
      </div>
      <div className="mt-4"><AiNote>Code đúng logic nhưng độ phức tạp O(2ⁿ) khiến test lớn bị quá thời gian. Gợi ý: dùng ghi nhớ (memoization) hoặc vòng lặp.</AiNote></div>
      <ActionBar><Button icon="Pencil">Điều chỉnh điểm</Button><Button variant="success" icon="Check" onClick={() => toast('Đã xác nhận điểm')}>Xác nhận điểm</Button></ActionBar>
    </>
  );
}

export const SCREENS = {
  list: ListScreen, detail: DetailScreen, history: HistoryScreen, report: ReportScreen, track: TrackScreen, compare: CompareScreen,
  filter: FilterScreen, search: SearchScreen, export: ExportScreen, rate: RateScreen, approve: ApproveScreen, config: ConfigScreen,
  delete: DeleteScreen, submit: SubmitScreen, send: SendScreen, open: OpenScreen, save: SaveScreen, pick: PickScreen,
  create: (p) => <FormScreen {...p} mode="create" />, edit: (p) => <FormScreen {...p} mode="edit" />, chat: ChatScreen, grade: GradeScreen,
};
