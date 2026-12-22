import React, { useEffect, useMemo, useState } from 'react';
import { Avatar, Badge, BarChart, Button, Card, Chip, Field, Icon, Input, Progress, Select, Stars, Textarea, cx, toneClass, useToast } from '../ui/index.jsx';
import { sampleRows, sampleSpec, toneOf } from '../../config/samples.js';
import { cap, noticeText, quotedLabel } from '../../config/transactionTypes.js';
import { ROLE } from '../../config/roles.js';
import { WEEK_LABELS, makeSeries, rng } from '../../lib/mockData.js';

/* ================= Tiện ích văn bản ================= */
const VERB = /^(xem( chi tiết| danh sách)?|thay đổi|chuyển đổi|lọc|sắp xếp|so sánh|mở khóa|mở|chỉnh sửa|điều chỉnh( thủ công)?|thiết lập|gắn|nhập|bổ sung|ghi nhận|lập|duyệt|xác nhận|từ chối|loại bỏ|xóa|gửi|chuyển|công bố|ban hành|xuất bản|xuất|thêm|lưu|đăng ký|chọn( lại)?|yêu cầu|chạy thử|kiểm tra|kích hoạt|đánh dấu|khóa|đánh giá|nộp lại|nộp|tìm kiếm|đặt)\s+/;
const objectOf = (action) => action.replace(VERB, '');

/** Phần sau "hiển thị" trong câu kết quả → tiêu đề khối kết quả. */
function headingOf(result) {
  const i = result.lastIndexOf('hiển thị ');
  return cap((i >= 0 ? result.slice(i + 9) : result).replace(/\.$/, '').replace(/^lại /, ''));
}
/** Các thành phần được nêu trong câu kết quả, ví dụ "điểm số và số test case đạt yêu cầu". */
function facetsOf(result) {
  return headingOf(result)
    .split(/,| gồm | kèm | và /)
    .map((s) => cap(s.trim()))
    .filter((s) => s.length > 2)
    .slice(0, 4);
}

/** Hàng mẫu khớp nhất với câu thao tác (nhiều từ chung nhất), mặc định hàng đầu tiên. */
function bestRow(rows, action) {
  const words = new Set(action.toLowerCase().split(/\s+/));
  let best = rows[0], score = 0;
  rows.forEach((r) => {
    const s = r.title.toLowerCase().split(/\s+/).filter((w) => w.length > 1 && words.has(w)).length;
    if (s > score) { best = r; score = s; }
  });
  return best;
}

/** Phần việc hệ thống đã làm, ví dụ "cập nhật giỏ đăng ký và hiển thị…" → "Hệ thống đã cập nhật giỏ đăng ký". */
function doneNote(result) {
  const head = result.split(/ và hiển thị| và đưa ra/)[0];
  return head && !/^hiển thị/.test(head) ? `Hệ thống đã ${head}` : null;
}

const fileSlug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 40);

/* ================= Câu hỏi – trả lời mẫu theo use case ================= */
const ANSWERS = {
  295: { q: 'Thặng dư tiêu dùng là gì?', a: 'Thặng dư tiêu dùng là phần chênh lệch giữa mức giá người mua sẵn sàng trả và mức giá thực tế phải trả. Trên đồ thị, đó là phần diện tích nằm dưới đường cầu và trên đường giá thị trường.', cite: ['Giáo trình Kinh tế vi mô — tr. 112', 'Bài giảng Bài 5'], rel: ['Thặng dư sản xuất là gì?', 'Giá trần ảnh hưởng thế nào tới thặng dư?'] },
  '295.1': { q: 'Thặng dư sản xuất là gì?', a: 'Thặng dư sản xuất là phần chênh lệch giữa giá bán thực tế và mức giá thấp nhất người bán sẵn sàng chấp nhận. Trên đồ thị, đó là phần diện tích nằm trên đường cung và dưới đường giá.', cite: ['Giáo trình Kinh tế vi mô — tr. 115'] },
  296: { q: 'Vì sao đường cầu trong Bài 3 dốc xuống?', a: 'Theo Bài 3, đường cầu dốc xuống do quy luật cầu: khi giá tăng, lượng cầu giảm vì người mua chuyển sang hàng thay thế (hiệu ứng thay thế) và thu nhập thực tế giảm (hiệu ứng thu nhập).', cite: ['Bài giảng Bài 3 — slide 8', 'Giáo trình Kinh tế vi mô — tr. 64'] },
  297: { q: 'Làm sao để học môn Thống kê ứng dụng hiệu quả hơn?', a: 'Ba bài kiểm tra gần nhất cho thấy bạn làm tốt phần lý thuyết nhưng mất điểm ở bài tập tính toán. Phương pháp gợi ý: ôn tập giãn cách theo lịch — mỗi ngày giải 3 bài tập ngắn trong 25 phút, ôn lại sau 1, 3 và 7 ngày.', cite: ['Phương pháp: Ôn tập giãn cách theo lịch'] },
  '297.4': { q: 'Gợi ý cho tôi phương pháp học khác', a: 'Phương pháp thay thế: Kỹ thuật Feynman — sau mỗi bài, tự giảng lại khái niệm bằng lời đơn giản trong 5 phút; chỗ nào giảng chưa trôi chảy là chỗ cần đọc lại.', cite: ['Phương pháp: Kỹ thuật Feynman'] },
  '299.2': { q: 'Câu 2 (bản sửa): Cầu co giãn khi |E| > 1; khi đó tăng giá làm tổng doanh thu giảm.', a: 'Nhận xét mới: câu trả lời đã nêu đúng điều kiện và hệ quả đối với doanh thu. Nên bổ sung một ví dụ số để hoàn chỉnh. Điểm câu 2: 9/10.', cite: ['Đáp án mẫu Bài 4 — Câu 2'] },
  325: { q: 'Gợi ý hoạt động mở đầu cho Bài 5 — Thặng dư và phúc lợi', a: 'Có thể mở đầu bằng tình huống đấu giá vé hòa nhạc: mời 5 sinh viên ghi mức giá sẵn sàng trả, sau đó công bố giá bán để cả lớp tính thặng dư của từng người. Thời lượng khoảng 10 phút.', cite: ['Đề cương KTE101 — Tuần 5', 'Chuẩn đầu ra CLO2'] },
  '325.1': { q: 'Gợi ý đề kiểm tra 15 phút cho Bài 4 — Độ co giãn', a: 'Đề gợi ý gồm 10 câu: 6 câu trắc nghiệm về khái niệm, 3 câu tính độ co giãn tại một điểm và 1 câu vận dụng về quan hệ giữa giá và tổng doanh thu.', cite: ['Ngân hàng câu hỏi KTE101 — Bài 4'] },
  '325.2': { q: 'Gợi ý chuẩn đầu ra cho học phần Kinh tế học hành vi', a: 'CLO1: Giải thích các thiên lệch nhận thức cơ bản trong quyết định kinh tế. CLO2: Phân tích hành vi tiêu dùng có yếu tố tâm lý. CLO3: Thiết kế một can thiệp “cú hích” đơn giản cho tình huống thực tế.', cite: ['Khung chương trình QTKD 2025'] },
  326: { q: 'Sinh viên Trần Thị Mai nghỉ học 3 buổi liên tiếp không phép, chưa liên lạc được.', a: 'Hướng xử lý gợi ý: (1) liên hệ gia đình qua số điện thoại trong hồ sơ; (2) trao đổi với giảng viên các môn bị vắng; (3) lập biên bản nếu vắng quá 20% số tiết theo quy chế; (4) hẹn gặp sinh viên trong tuần.', cite: ['Quy chế đào tạo — Điều 10', 'Quy trình xử lý sinh viên vắng học'] },
  327: { q: 'Điều kiện để được đăng ký học vượt là gì?', a: 'Sinh viên được đăng ký học vượt khi có điểm trung bình tích lũy từ 2,5 trở lên và không bị cảnh báo học tập ở học kỳ trước. Số tín chỉ tối đa mỗi học kỳ là 25.', cite: ['Quy chế đào tạo — Điều 12, khoản 3'] },
  381: { q: 'Độ co giãn của cầu khác độ dốc đường cầu thế nào?', a: 'Độ dốc đo thay đổi tuyệt đối của giá theo lượng, còn độ co giãn đo thay đổi phần trăm. Vì vậy trên một đường cầu tuyến tính, độ dốc không đổi nhưng độ co giãn thay đổi theo từng điểm.', cite: ['Giáo trình Kinh tế vi mô — tr. 87', 'Microeconomics, 9th ed. — p. 34'] },
};
function answerOf(uc, tx) {
  return ANSWERS[`${uc.stt}.${tx.ti}`] || ANSWERS[uc.stt] || {
    q: sampleRows(uc, 1)[0].title,
    a: `${headingOf(tx.result)} cho “${sampleRows(uc, 1)[0].title}”, được tổng hợp từ dữ liệu học tập và học liệu của môn học.`,
    cite: ['Kho học liệu môn học'],
  };
}

/* ================= Khối dùng chung ================= */
function Banner({ children, tone = 'mint', icon = 'CircleCheck' }) {
  return (
    <div className={cx('flex items-center gap-2.5 rounded-[4px] px-4 py-3 text-[14px] font-semibold ring-1 ring-inset animate-fade-up', toneClass(tone))} role="status">
      <Icon name={icon} size={18} />{children}
    </div>
  );
}

function SectionTitle({ children, right }) {
  return (
    <div className="mb-2.5 mt-5 flex items-center justify-between first:mt-0">
      <h4 className="text-[14.5px] font-bold text-ink-900">{children}</h4>
      {right}
    </div>
  );
}

function Value({ row }) {
  return row.badge ? <Badge tone={toneOf(row.value)}>{row.value}</Badge> : <span className="text-[14px] font-extrabold tabular-nums text-ink-900">{row.value}</span>;
}

function RowLead({ row, size = 34 }) {
  return row.person ? <Avatar text={row.title.split(' ').slice(-2).map((w) => w[0]).join('')} size={size} /> : (
    <span className="grid shrink-0 place-items-center rounded-[4px] bg-ink-100 text-ink-600" style={{ width: size, height: size }}><Icon name={row.icon} size={size * 0.48} /></span>
  );
}

function ItemCard({ row, status, note }) {
  return (
    <Card className="flex items-center gap-3 rounded-[4px] p-4">
      <RowLead row={row} size={42} />
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-bold leading-snug text-ink-900">{row.title}</p>
        <p className="text-[12.5px] text-ink-500">{row.sub}</p>
        {note && <p className="mt-1 text-[12.5px] font-medium text-mint-700">{note}</p>}
      </div>
      {status ? <Badge tone={toneOf(status)} icon="Tag">{status}</Badge> : <Value row={row} />}
    </Card>
  );
}

function RowList({ uc, rows, mark, selectable, selected, onSelect, tag }) {
  const { label } = sampleSpec(uc);
  return (
    <div className="overflow-hidden rounded-[4px] ring-1 ring-ink-200">
      <div className="flex items-center gap-3 bg-ink-50 px-4 py-2 text-[12px] font-semibold text-ink-500">
        {selectable && <span className="w-4" />}
        <span className="flex-1">{rows[0]?.person ? 'Sinh viên' : 'Đối tượng'}</span><span>{label}</span>
      </div>
      {rows.map((r, i) => (
        <div key={r.title} className={cx('flex items-center gap-3 border-t border-ink-100 bg-white px-4 py-2.5 animate-fade-up', selected === i && 'bg-brand-50')} style={{ animationDelay: `${i * 30}ms` }}>
          {selectable && <input type="radio" name={`sel-${uc.stt}`} checked={selected === i} onChange={() => onSelect(i)} className="h-4 w-4 accent-brand-600" aria-label={`Chọn ${r.title}`} />}
          <RowLead row={r} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[14px] font-semibold text-ink-900">{r.title}</p>
            <p className="truncate text-[12px] text-ink-500">{r.sub}</p>
          </div>
          {mark?.(i) && <Badge tone="iris" icon="Sparkles">{mark(i)}</Badge>}
          {tag && <Badge tone="ink">{tag}</Badge>}
          <Value row={r} />
        </div>
      ))}
    </div>
  );
}

/** Giá trị minh hoạ cho một thành phần được nêu trong câu kết quả. */
function factValue(facet, row, r) {
  const f = facet.toLowerCase();
  if (/tỷ lệ|xác suất|mức độ|độ tin cậy|độ liên quan|điểm phù hợp|tiến độ|mức đạt|mức năng lực|trùng/.test(f)) return { pct: r.int(58, 96) };
  if (/độ khó/.test(f)) return { text: 'Dễ 40% · Trung bình 40% · Khó 20%' };
  if (/điểm/.test(f)) return { text: `${r.int(6, 9)},${r.int(0, 9)} / 10` };
  if (/số lượng/.test(f)) return { text: `${r.int(120, 480)}` };
  if (/số lượng|số tín chỉ|số học phần|số câu|test case|số liệu/.test(f)) return { text: `${r.int(4, 30)}` };
  if (/thời gian|mốc|thời điểm/.test(f)) return { text: `${String(r.int(7, 21)).padStart(2, '0')}:${String(r.int(0, 59)).padStart(2, '0')} · 03/12/2026` };
  if (/trạng thái/.test(f)) return { badge: 'Đang áp dụng' };
  if (/từ khóa/.test(f)) return { text: 'độ co giãn, giá, lượng cầu' };
  if (/chủ đề|lĩnh vực/.test(f)) return { text: 'Kinh tế học · Cung – cầu và độ co giãn' };
  if (/kết quả học tập/.test(f)) return { text: 'Điểm TB 3,12/4 · 38 tín chỉ tích lũy' };
  if (/chương trình đào tạo/.test(f)) return { text: 'Quản trị kinh doanh — khóa 2025' };
  if (/định hướng/.test(f)) return { text: 'Phân tích kinh doanh' };
  if (/đáp án/.test(f)) return { text: 'Đáp án mẫu 4 ý · thang điểm 10' };
  if (/phạm vi|bài học|phần đề cương/.test(f)) return { text: 'Kinh tế vi mô · Bài 3 – Bài 5' };
  if (/nguồn|trích dẫn|văn bản|điều khoản|quy định/.test(f)) return { text: 'Giáo trình Kinh tế vi mô — tr. 87' };
  if (/khung chương trình/.test(f)) return { text: '15 tuần · 3 tín chỉ · 4 chuẩn đầu ra' };
  return { text: row.sub || row.title };
}

function DetailBlock({ uc, tx, row, updated }) {
  const r = rng(`${uc.stt}|${tx.ti}|d`);
  const facets = facetsOf(tx.result);
  return (
    <div className="space-y-4">
      <ItemCard row={row} note={updated} />
      <Card className="rounded-[4px] p-5">
        {facets.length > 1 && <p className="text-[13px] font-semibold text-brand-700">{headingOf(tx.result)}</p>}
        <dl className={cx('divide-y divide-ink-100', facets.length > 1 && 'mt-2')}>
          {facets.map((f) => {
            const v = factValue(f, row, r);
            return (
              <div key={f} className="py-2.5">
                <div className="flex items-baseline justify-between gap-4 text-[13.5px]">
                  <dt className="font-medium text-ink-700">{f}</dt>
                  <dd className="text-right font-bold text-ink-900">{v.pct != null ? `${v.pct}%` : v.badge ? <Badge tone="mint">{v.badge}</Badge> : v.text}</dd>
                </div>
                {v.pct != null && <Progress value={v.pct} className="mt-1.5" />}
              </div>
            );
          })}
        </dl>
      </Card>
    </div>
  );
}

/** Kết quả sau khi lưu biểu mẫu: hiển thị giá trị mới vừa lưu. */
function UpdatedBlock({ uc, tx, row, vals }) {
  return (
    <div className="space-y-4">
      <ItemCard row={row} note="Đã cập nhật lúc 08:15 hôm nay" />
      <Card className="rounded-[4px] p-5">
        <div className="flex items-center justify-between gap-3"><p className="text-[13px] font-semibold text-brand-700">{headingOf(tx.result)}</p><Badge tone="mint" icon="Check">Đã cập nhật</Badge></div>
        <dl className="mt-2 divide-y divide-ink-100">
          {formSummary(uc, tx, vals).map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-2.5 text-[13.5px]"><dt className="shrink-0 text-ink-600">{k}</dt><dd className="text-right font-semibold text-ink-900">{v}</dd></div>)}
        </dl>
      </Card>
    </div>
  );
}

function ChartBlock({ uc, tx, compare, type = 'Cột' }) {
  const series = makeSeries(`${uc.stt}|${tx.ti}`, 10, 30, 100);
  const other = makeSeries(`${uc.stt}|${tx.ti}|b`, 10, 30, 100);
  const facets = facetsOf(tx.result);
  const r = rng(`${uc.stt}|${tx.ti}|k`);
  const kpis = sampleSpec(uc).m[1] === 'fixed' ? sampleRows(uc, 3).map((x) => [x.title, x.value]) : [['Trung bình', `${r.int(62, 88)}%`], ['Cao nhất', `${r.int(89, 99)}%`], ['So với kỳ trước', `+${r.int(2, 12)}%`]];
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        {kpis.map(([k, v]) => <Card key={k} className="rounded-[4px] p-3.5"><p className="truncate text-[12px] text-ink-500">{k}</p><p className="mt-0.5 text-[22px] font-extrabold text-ink-900">{v}</p></Card>)}
      </div>
      <Card className="rounded-[4px] p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-[14px] font-bold text-ink-900">{facets[0] || headingOf(tx.result)}</p>
          <Badge tone="ink" icon="ChartColumn">Biểu đồ {type.toLowerCase()}</Badge>
        </div>
        {compare ? (
          <div className="space-y-3">
            {WEEK_LABELS.slice(0, 5).map((w, i) => (
              <div key={w} className="grid grid-cols-[48px_1fr_40px] items-center gap-3 text-[12.5px]">
                <span className="text-ink-500">Tuần {i + 1}</span>
                <div className="space-y-1"><Progress value={series[i]} /><Progress value={other[i]} tone="sun" /></div>
                <b className="text-right text-ink-800">{series[i]}%</b>
              </div>
            ))}
            <div className="flex gap-4 pt-1 text-[12px] text-ink-600"><span className="flex items-center gap-1.5"><span className="h-2 w-4 bg-brand-600" />{compare[0]}</span><span className="flex items-center gap-1.5"><span className="h-2 w-4 bg-sun-500" />{compare[1]}</span></div>
          </div>
        ) : type === 'Đường' ? (
          <svg viewBox="0 0 400 140" className="h-40 w-full" aria-label="Biểu đồ đường">
            <polyline fill="none" stroke="var(--color-brand-600)" strokeWidth="2.5" points={series.map((v, i) => `${i * 44 + 4},${136 - v * 1.25}`).join(' ')} />
            {series.map((v, i) => <circle key={i} cx={i * 44 + 4} cy={136 - v * 1.25} r="3.5" fill="var(--color-brand-600)" />)}
          </svg>
        ) : <BarChart values={series} labels={WEEK_LABELS} height={170} />}
      </Card>
    </div>
  );
}

function ReaderBlock({ row }) {
  return (
    <div>
      <div className="flex items-center justify-between rounded-t-[4px] bg-ink-900 px-4 py-2.5 text-white">
        <p className="truncate text-[13.5px] font-semibold">{row.title}</p>
        <span className="text-[12px] text-white/70">Trang 12 / 86</span>
      </div>
      <div className="rounded-b-[4px] bg-ink-100 p-5">
        <div className="mx-auto max-w-md bg-white p-7 shadow-soft">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-700">{row.sub.split(' · ')[0]}</p>
          <p className="mt-1 text-[17px] font-bold leading-snug">{row.title}</p>
          <div className="mt-4 space-y-2">{Array.from({ length: 7 }, (_, i) => <div key={i} className="h-2 rounded bg-ink-200" style={{ width: `${70 + ((i * 37) % 30)}%` }} />)}</div>
          <div className="mt-4 border-l-[3px] border-sun-500 bg-sun-50 p-3 text-[12.5px] text-sun-700">Đoạn đang xem: định nghĩa và ví dụ minh họa</div>
          <div className="mt-4 space-y-2">{Array.from({ length: 5 }, (_, i) => <div key={i} className="h-2 rounded bg-ink-200" style={{ width: `${60 + ((i * 53) % 40)}%` }} />)}</div>
        </div>
      </div>
    </div>
  );
}

function AnswerBlock({ uc, tx, role }) {
  const ans = answerOf(uc, tx);
  const me = ROLE[role];
  return (
    <div className="space-y-4">
      <div className="flex flex-row-reverse gap-2.5">
        <Avatar text={me.initials} size={32} />
        <div className="max-w-[80%] rounded-[4px] bg-brand-600 px-4 py-3 text-[14px] leading-relaxed text-white">{ans.q}</div>
      </div>
      <div className="flex gap-2.5 animate-fade-up">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-iris-600 text-white"><Icon name="Bot" size={16} /></span>
        <div className="max-w-[85%] rounded-[4px] bg-white px-4 py-3 text-[14px] leading-relaxed text-ink-800 ring-1 ring-ink-200">
          {ans.a}
          <div className="mt-2.5 flex flex-wrap gap-1.5">{ans.cite.map((c) => <span key={c} className="inline-flex items-center gap-1 rounded-[3px] bg-iris-50 px-2 py-0.5 text-[12px] font-medium text-iris-700"><Icon name="BookOpen" size={11} />{c}</span>)}</div>
        </div>
      </div>
      {ans.rel && <div className="flex flex-wrap items-center gap-2 pl-10"><span className="text-[12.5px] text-ink-500">Câu hỏi liên quan:</span>{ans.rel.map((x) => <Chip key={x}>{x}</Chip>)}</div>}
    </div>
  );
}

function DownloadBlock({ uc, tx }) {
  const rows = sampleRows(uc, 5);
  const { label } = sampleSpec(uc);
  const csv = `\uFEFFĐối tượng,Mô tả,${label}\n${rows.map((r) => [r.title, r.sub, r.value].map((v) => `"${v}"`).join(',')).join('\n')}`;
  const href = `data:text/csv;charset=utf-8,${encodeURIComponent(csv)}`;
  const name = `${fileSlug(objectOf(tx.action))}_06122026.csv`;
  return (
    <Card className="flex items-center gap-3 rounded-[4px] p-4">
      <span className="grid h-11 w-11 place-items-center rounded-[4px] bg-mint-50 text-mint-700"><Icon name="FileSpreadsheet" size={20} /></span>
      <div className="min-w-0 flex-1"><p className="truncate text-[14px] font-bold text-ink-900">{name}</p><p className="text-[12.5px] text-ink-500">{rows.length} dòng · tạo lúc 08:15 hôm nay</p></div>
      <a href={href} download={name} className="inline-flex h-9 items-center gap-1.5 rounded-[3px] bg-mint-600 px-3.5 text-[13px] font-semibold text-white hover:bg-mint-700"><Icon name="Download" size={15} />Tải về</a>
    </Card>
  );
}

function ConfigBlock({ items }) {
  return (
    <Card className="rounded-[4px] p-5">
      <div className="flex items-center justify-between"><p className="text-[14px] font-bold text-ink-900">Cấu hình đang áp dụng</p><Badge tone="mint" icon="Check">Đang áp dụng</Badge></div>
      <dl className="mt-3 divide-y divide-ink-100">
        {items.map(([k, v]) => <div key={k} className="flex justify-between gap-4 py-2.5 text-[13.5px]"><dt className="text-ink-600">{k}</dt><dd className="font-bold text-ink-900">{v}</dd></div>)}
      </dl>
      <p className="mt-2 text-[12px] text-ink-500">Cập nhật lúc 08:15 hôm nay</p>
    </Card>
  );
}

function HistoryBlock({ uc, rows }) {
  const r = rng(`${uc.stt}|h`);
  return (
    <ol className="relative ml-3 border-l-2 border-ink-100">
      {rows.map((row, i) => (
        <li key={row.title} className="relative mb-4 ml-6 animate-fade-up" style={{ animationDelay: `${i * 40}ms` }}>
          <span className="absolute -left-[33px] top-0.5 grid h-5 w-5 place-items-center rounded-full bg-brand-100 text-brand-700 ring-4 ring-white"><Icon name="Clock" size={11} /></span>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0"><p className="text-[14px] font-semibold text-ink-900">{row.title}</p><p className="text-[12px] text-ink-500">{String(r.int(1, 28)).padStart(2, '0')}/{String(12 - Math.min(i, 3)).padStart(2, '0')}/2026 · {row.sub}</p></div>
            <Value row={row} />
          </div>
        </li>
      ))}
    </ol>
  );
}

/* ================= Đầu vào theo loại thao tác ================= */
const FILTER_OPTIONS = [
  [/kỳ học/, ['HK2 2026–2027', 'HK1 2026–2027', 'HK2 2025–2026']],
  [/kỹ năng/, ['Phân tích dữ liệu', 'Viết học thuật', 'Tư duy phản biện']],
  [/trình độ/, ['Cơ bản', 'Trung bình', 'Nâng cao']],
  [/khoảng thời gian/, ['7 ngày', '30 ngày', 'Học kỳ này']],
  [/theo lớp/, ['KTE101 nhóm 02', 'KTE101 nhóm 05', 'STA202 nhóm 01']],
  [/độ tin cậy thấp/, ['Độ tin cậy dưới 70%', 'Dưới 80%']],
  [/cần chú ý/, ['Chuyên cần dưới 80%', 'Điểm TB dưới 2,0', 'Rèn luyện dưới 65']],
  [/mức|ưu tiên/, ['Cao', 'Trung bình', 'Thấp']],
  [/buổi học/, ['Buổi 12 — 03/12', 'Buổi 11 — 01/12', 'Buổi 10 — 28/11']],
  [/định dạng/, ['Video', 'Bài giảng mở', 'Mô phỏng']],
  [/loại tài liệu/, ['Sách', 'Bài báo', 'Giáo trình']],
  [/loại tài nguyên/, ['Sách', 'Tài liệu số', 'Video']],
  [/ngôn ngữ/, ['Tiếng Việt', 'English']],
  [/chương/, ['Chương 4', 'Chương 3', 'Chương 5']],
  [/chương trình đào tạo/, ['Quản trị kinh doanh', 'Kinh tế', 'Luật']],
  [/nhóm người dùng/, ['Sinh viên', 'Giảng viên', 'Học viên sau đại học']],
  [/nguồn/, ['Hệ thống quản lý thư viện', 'Cổng đào tạo', 'Kho tài liệu số']],
  [/môn học/, ['Kinh tế vi mô', 'Thống kê ứng dụng', 'Marketing căn bản']],
  [/giai đoạn/, ['Tuần 5–8', 'Tuần 1–4', 'Tuần 9–12']],
  [/chủ đề|lĩnh vực|sở thích/, ['Kinh tế học', 'Giới & Phát triển', 'Quản trị']],
  [/điểm liên quan/, ['Từ 80% trở lên', '60–80%']],
  [/ngày xuất bản/, ['Mới nhất trước', 'Cũ nhất trước']],
  [/nhóm kỹ năng/, ['Kỹ năng chuyên môn', 'Kỹ năng mềm']],
];
const optionsFor = (action) => (FILTER_OPTIONS.find(([re]) => re.test(action)) || [null, ['Tất cả', 'Gần đây']])[1];

function sampleText(uc, obj) {
  if (/ghi chú|khuyến nghị/.test(obj)) return 'Lớp có 4 sinh viên vắng quá 20% số buổi; đề nghị nhắc nhở và theo dõi trong 2 tuần tới.';
  if (/kết luận/.test(obj)) return 'Không đủ căn cứ kết luận gian lận; nhắc nhở sinh viên về quy chế thi.';
  if (/kết quả (tư vấn|can thiệp|xử lý)/.test(obj)) return 'Đã trao đổi trực tiếp với sinh viên; sinh viên cam kết tham gia lớp phụ đạo 4 buổi và báo cáo lại sau 2 tuần.';
  if (/kế hoạch|lộ trình/.test(obj)) return 'Gặp trực tiếp vào thứ Tư tuần này; giới thiệu lớp phụ đạo Thống kê; theo dõi chuyên cần hằng tuần.';
  if (/nhận xét/.test(obj)) return 'Bài làm nắm vững khái niệm và lập luận rõ ràng; cần bổ sung ví dụ minh họa ở câu 3.';
  if (/lý do/.test(obj)) return 'Câu trả lời đúng trọng tâm, có trích dẫn nguồn rõ ràng.';
  if (/mô tả/.test(obj)) return 'Nhóm sinh viên đọc toàn văn và mượn sách đều đặn trong suốt học kỳ.';
  if (/đáp án/.test(obj)) return 'Nêu được định nghĩa (2 điểm), phân tích tác động lên các bên (4 điểm), có ví dụ thực tế (2 điểm), kết luận (2 điểm).';
  return sampleRows(uc, 1)[0].title;
}

function FormInput({ uc, tx, vals, setVals }) {
  const obj = objectOf(tx.action);
  const set = (k) => (e) => setVals((v) => ({ ...v, [k]: e.target ? e.target.value : e }));
  if (/ngưỡng/.test(obj)) return (
    <Field label={cap(obj)}>
      <div className="flex items-center gap-4"><input type="range" min={0} max={100} value={vals.a ?? 75} onChange={set('a')} className="flex-1 accent-brand-600" aria-label={cap(obj)} /><b className="w-12 text-right text-brand-700">{vals.a ?? 75}%</b></div>
    </Field>
  );
  if (/tham số|trọng số/.test(obj)) {
    const ks = /trọng số/.test(obj) ? ['Lịch sử mượn', 'Môn học đang học', 'Xu hướng chung'] : ['Số gợi ý mỗi lần', 'Mức đa dạng chủ đề', 'Ưu tiên tài liệu mới'];
    return <div className="space-y-3">{ks.map((k, i) => <Field key={k} label={k}><div className="flex items-center gap-4"><input type="range" min={0} max={100} value={vals[k] ?? 40 + i * 15} onChange={set(k)} className="flex-1 accent-brand-600" aria-label={k} /><b className="w-12 text-right text-brand-700">{vals[k] ?? 40 + i * 15}</b></div></Field>)}</div>;
  }
  if (/điểm/.test(obj)) return <div className="grid gap-4 sm:grid-cols-[160px_1fr]"><Field label="Điểm sau điều chỉnh"><Input value={vals.a ?? '7,5'} onChange={set('a')} /></Field><Field label="Lý do điều chỉnh"><Input value={vals.b ?? 'Bài làm có lập luận tốt ở câu 2'} onChange={set('b')} /></Field></div>;
  if (/số tín chỉ/.test(obj)) return <Field label="Số tín chỉ khuyến nghị"><Input value={vals.a ?? '17'} onChange={set('a')} /></Field>;
  if (/số lượng câu hỏi|tiêu chí/.test(obj)) {
    const ks = /tiêu chí/.test(obj) ? [['Số câu', '30'], ['Dễ', '40%'], ['Trung bình', '40%'], ['Khó', '20%']] : [['Trắc nghiệm', '10'], ['Điền khuyết', '3'], ['Tự luận ngắn', '2']];
    return <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{ks.map(([k, d]) => <Field key={k} label={k}><Input value={vals[k] ?? d} onChange={set(k)} /></Field>)}</div>;
  }
  if (/lĩnh vực|chủ đề quan tâm|sở thích/.test(obj)) {
    const opts = ['Du lịch', 'Tài chính cá nhân', 'Ẩm thực', 'Công nghệ', 'Thời trang', 'Thể thao'];
    const cur = vals.tags ?? ['Du lịch', 'Tài chính cá nhân'];
    return <Field label={cap(obj)}><div className="flex flex-wrap gap-2">{opts.map((o) => <Chip key={o} active={cur.includes(o)} onClick={() => setVals((v) => ({ ...v, tags: cur.includes(o) ? cur.filter((x) => x !== o) : [...cur, o] }))}>{o}</Chip>)}</div></Field>;
  }
  if (/độ khó|nhãn/.test(obj)) return <Field label={cap(obj)}><Select options={['Vận dụng', 'Phân tích', 'Đánh giá', 'Sáng tạo']} value={vals.a ?? 'Phân tích'} onChange={set('a')} /></Field>;
  if (/thông tin cơ bản/.test(obj)) return <div className="grid gap-3 sm:grid-cols-[140px_1fr_120px]"><Field label="Mã học phần"><Input defaultValue="KTE105" /></Field><Field label="Tên học phần"><Input defaultValue="Kinh tế học hành vi" /></Field><Field label="Số tín chỉ"><Input defaultValue="3" /></Field></div>;
  if (/cân bằng tải/.test(obj)) return <div className="grid gap-3 sm:grid-cols-2"><Field label="Số máy chủ tìm kiếm"><Select options={['3 máy chủ', '4 máy chủ', '2 máy chủ']} /></Field><Field label="Cách phân phối truy vấn"><Select options={['Theo tải hiện tại', 'Luân phiên']} /></Field></div>;
  if (/tên nhóm/.test(obj)) return <Field label="Tên nhóm"><Input value={vals.a ?? 'Nhóm đọc chuyên sâu'} onChange={set('a')} /></Field>;
  if (/truy vấn/.test(obj)) return <Field label="Truy vấn"><Input value={vals.a ?? 'tác động của bình đẳng giới tới tiền lương'} onChange={set('a')} /></Field>;
  return <Field label={cap(obj)}><Textarea rows={3} value={vals.a ?? sampleText(uc, obj)} onChange={set('a')} /></Field>;
}

function formConfigItems(uc, tx, vals) {
  const obj = objectOf(tx.action);
  if (/ngưỡng/.test(obj)) return [[cap(obj), `${vals.a ?? 75}%`], ['Phạm vi áp dụng', 'KTE101 nhóm 02'], ['Người thiết lập', ROLE[uc.role].name]];
  if (/tham số|trọng số/.test(obj)) return Object.entries(vals).length ? Object.entries(vals).map(([k, v]) => [k, v]) : (/trọng số/.test(obj) ? [['Lịch sử mượn', 40], ['Môn học đang học', 55], ['Xu hướng chung', 70]] : [['Số gợi ý mỗi lần', 40], ['Mức đa dạng chủ đề', 55], ['Ưu tiên tài liệu mới', 70]]);
  if (/số lượng câu hỏi/.test(obj)) return [['Trắc nghiệm', '10 câu'], ['Điền khuyết', '3 câu'], ['Tự luận ngắn', '2 câu'], ['Tổng', '15 câu']];
  if (/cân bằng tải/.test(obj)) return [['Số máy chủ tìm kiếm', '3 máy chủ'], ['Cách phân phối truy vấn', 'Theo tải hiện tại']];
  if (/quiz/.test(tx.action)) return [['Học liệu', 'Bài 3 — Cung, cầu và giá cân bằng'], ['Số câu', '15'], ['Thời gian làm bài', '20 phút']];
  return [[cap(obj), 'Đã lưu']];
}

function formSummary(uc, tx, vals) {
  const obj = objectOf(tx.action);
  if (/điểm/.test(obj)) return [['Điểm sau điều chỉnh', vals.a ?? '7,5'], ['Lý do điều chỉnh', vals.b ?? 'Bài làm có lập luận tốt ở câu 2']];
  if (/số tín chỉ/.test(obj)) return [['Số tín chỉ khuyến nghị', `${vals.a ?? '17'} tín chỉ`], ['Số học phần tương ứng', '6 học phần']];
  if (/lĩnh vực|chủ đề quan tâm|sở thích/.test(obj)) return [[cap(obj), (vals.tags ?? ['Du lịch', 'Tài chính cá nhân']).join(', ')]];
  if (/độ khó|nhãn/.test(obj)) return [[cap(obj), vals.a ?? 'Phân tích']];
  if (/tiêu chí/.test(obj)) return [['Số câu', '30'], ['Tỷ lệ Dễ / Trung bình / Khó', '40% / 40% / 20%'], ['Ma trận đề', '3 chương × 3 mức độ']];
  if (/thông tin cơ bản/.test(obj)) return [['Học phần', 'KTE105 — Kinh tế học hành vi · 3 tín chỉ'], ['Khung chương trình', '15 tuần · 4 chuẩn đầu ra · 3 bài kiểm tra']];
  if (/tên nhóm/.test(obj)) return [['Tên nhóm', vals.a ?? 'Nhóm đọc chuyên sâu']];
  if (/truy vấn/.test(obj)) return [['Truy vấn', vals.a ?? 'tác động của bình đẳng giới tới tiền lương'], ['Kết quả mới', '128 tài liệu']];
  return [[cap(obj), vals.a ?? sampleText(uc, obj)]];
}

function pickOptions(uc, tx) {
  const a = tx.action;
  return /loại biểu đồ/.test(a) ? ['Cột', 'Đường']
    : /ngôn ngữ/.test(a) ? ['Tiếng Việt', 'English']
    : /môn học khác/.test(a) ? ['Thống kê ứng dụng', 'Kinh tế vi mô', 'Marketing căn bản']
    : /khoảng thời gian/.test(a) ? ['Tháng 11/2026', 'Học kỳ I 2026–2027', 'Năm 2026']
    : /chỉ số/.test(a) ? sampleRows({ stt: '395' }, 4).map((r) => r.title)
    : /mẫu báo cáo/.test(a) ? sampleRows(uc, 3).map((r) => r.title)
    : /hình thức can thiệp/.test(a) ? sampleRows(uc, 4).map((r) => r.title)
    : /phần đề cương/.test(a) ? ['Tuần 5 — Thặng dư và phúc lợi', 'Tuần 6 — Chi phí sản xuất', 'Tuần 7 — Cạnh tranh hoàn hảo']
    : /ngân hàng câu hỏi/.test(a) ? ['Ngân hàng KTE101 — 420 câu', 'Ngân hàng STA202 — 310 câu']
    : /nội dung môn học|chủ đề/.test(a) ? ['Bài 4 — Độ co giãn', 'Bài 5 — Thặng dư và phúc lợi', 'Bài 6 — Chi phí sản xuất']
    : /học liệu/.test(a) ? sampleRows({ stt: '270' }, 4).map((r) => r.title)
    : /câu hỏi liên quan/.test(a) ? ['Thặng dư sản xuất là gì?', 'Giá trần ảnh hưởng thế nào tới thặng dư?']
    : /từ khóa/.test(a) ? sampleRows(uc, 4).map((r) => r.title)
    : sampleRows(uc, 4).map((r) => r.title);
}

function PickInput({ uc, tx, sel, setSel }) {
  const a = tx.action;
  const opts = pickOptions(uc, tx);
  return (
    <Field label={cap(objectOf(a))}>
      <div className="grid gap-2 sm:grid-cols-2">
        {opts.map((o, i) => (
          <button key={o} type="button" onClick={() => setSel(i)} className={cx('flex items-center gap-2.5 rounded-[4px] px-3.5 py-3 text-left text-[13.5px] font-semibold ring-1 transition', sel === i ? 'bg-brand-50 text-brand-800 ring-2 ring-brand-500' : 'bg-white text-ink-800 ring-ink-200 hover:ring-ink-400')}>
            <span className={cx('grid h-4 w-4 shrink-0 place-items-center rounded-full ring-2', sel === i ? 'ring-brand-600' : 'ring-ink-300')}>{sel === i && <span className="h-2 w-2 rounded-full bg-brand-600" />}</span>{o}
          </button>
        ))}
      </div>
    </Field>
  );
}

const RECIPIENT = [
  [/cho sinh viên|đến sinh viên/, null],
  [/phòng công tác sinh viên/i, 'Phòng Công tác sinh viên'],
  [/phòng ban/, 'Phòng Đào tạo'],
  [/giảng viên/, 'TS. Nguyễn Thu Hằng — Giảng viên KTE101'],
  [/nhân viên hỗ trợ/, 'Bộ phận Một cửa — Hỗ trợ sinh viên'],
  [/thư điện tử/, 'Ban Giám đốc Thư viện'],
  [/khoa phụ trách/, 'Khoa Kinh tế'],
];

/* ================= Khung thao tác ================= */
export function TxWorkspace({ uc, tx, role, initialDone = false }) {
  const toast = useToast();
  const rows = useMemo(() => sampleRows(uc, 5), [uc]);
  const [done, setDone] = useState(initialDone);
  const [busy, setBusy] = useState(false);
  const [vals, setVals] = useState({});
  const [sel, setSel] = useState(/loại biểu đồ|ngôn ngữ/.test(tx.action) ? 1 : 0);
  const [stars, setStars] = useState(4);
  const [fmt, setFmt] = useState('Excel');
  const k = tx.kind;
  // Đối tượng mới do chính thao tác tạo ra (tệp vừa nộp/thêm, chỉ số mới) thay cho hàng có sẵn.
  const created = k === 'submit' && /bài/.test(tx.action) ? { title: `Lần nộp ${/lại/.test(tx.action) ? 5 : 4} — Bài 4: Hàm và đệ quy`, sub: 'Python 3.12 · vừa nộp lúc 08:15', value: /lại/.test(tx.action) ? '9,0' : 'Đang chấm', badge: !/lại/.test(tx.action), icon: 'Code' }
    : k === 'add' && /tài liệu mới/.test(tx.action) ? { title: 'Quy định mượn – trả tài liệu 2027', sub: 'PDF · 22 trang · vừa thêm', value: 'Quy định', badge: true, icon: 'Database' }
    : k === 'add' && /chỉ số/.test(tx.action) ? { title: 'Tỷ lệ tài liệu số được mượn lại', sub: 'Nhóm: Hiệu quả kho · vừa thêm', value: 'Mới', badge: true, icon: 'Gauge' }
    : null;
  const target = created || (k === 'delete' || k === 'reject' ? rows[sel] : bestRow(rows, tx.action));
  const notice = noticeText(tx.result);

  useEffect(() => { setDone(initialDone); }, [initialDone]);

  const run = () => {
    setBusy(true);
    setTimeout(() => {
      setBusy(false); setDone(true);
      const msg = notice || (tx.res === 'status' ? `Đã cập nhật: ${quotedLabel(tx.result) || 'Hoàn thành'}` : tx.res === 'download' ? 'Đã tạo tệp' : null);
      if (msg) toast(msg);
    }, 650);
  };

  /* ---- Kết quả (thao tác xem: hiện ngay; thao tác khác: hiện sau khi bấm) ---- */
  const result = () => {
    const res = tx.res;
    const removed = ['delete', 'reject'].includes(k);
    if (res === 'answer') return <AnswerBlock uc={uc} tx={tx} role={role} />;
    if (res === 'download') return <DownloadBlock uc={uc} tx={tx} />;
    if (res === 'reader') return <ReaderBlock row={target} />;
    if (res === 'config') return <ConfigBlock items={formConfigItems(uc, tx, vals)} />;
    if (res === 'chart') return <ChartBlock uc={uc} tx={tx} compare={k === 'compare' ? ['Sinh viên đã chọn', 'Trung bình lớp'] : null} type={k === 'pick' ? ['Cột', 'Đường'][sel] || 'Cột' : 'Cột'} />;
    if (res === 'status') return <ItemCard row={target} status={quotedLabel(tx.result) || 'Hoàn thành'} note={doneNote(tx.result)} />;
    if (res === 'notice') return <ItemCard row={target} note={doneNote(tx.result)} />;
    if (res === 'list') {
      if (k === 'history') return <HistoryBlock uc={uc} rows={rows} />;
      const shown = removed ? rows.filter((_, i) => i !== sel) : k === 'filter' ? rows.slice(0, 4) : rows;
      return <RowList uc={uc} rows={shown} tag={k === 'filter' ? optionsFor(tx.action)[0] : null} mark={k === 'run' ? (i) => (i < 2 ? 'Mới' : null) : null} />;
    }
    if (k === 'compare') return <ChartBlock uc={uc} tx={tx} compare={['Sinh viên đã chọn', 'Trung bình lớp']} />;
    if (k === 'form') return <UpdatedBlock uc={uc} tx={tx} row={target} vals={vals} />;
    if (k === 'pick') return <DetailBlock uc={uc} tx={tx} row={{ title: pickOptions(uc, tx)[sel], sub: '', icon: 'CircleCheck', value: '' }} updated="Đã chọn" />;
    return <DetailBlock uc={uc} tx={tx} row={target} updated={!tx.view && ['form', 'pick', 'approve'].includes(k) ? 'Đã cập nhật lúc 08:15 hôm nay' : null} />;
  };

  /* ---- Đầu vào của thao tác ---- */
  const input = () => {
    if (k === 'form') return <><ItemCard row={target} /><div className="mt-4"><FormInput uc={uc} tx={tx} vals={vals} setVals={setVals} /></div></>;
    if (k === 'pick') return <PickInput uc={uc} tx={tx} sel={sel} setSel={setSel} />;
    if (k === 'chat') return <Field label="Nội dung"><Textarea rows={3} defaultValue={answerOf(uc, tx).q} /></Field>;
    if (k === 'search') return (
      <div className="relative"><Icon name="Search" size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-600" />
        <input defaultValue={/tiếng anh/i.test(tx.action) ? 'gender pay gap' : /từ khóa/.test(tx.action) ? 'độ co giãn' : 'tác động của bình đẳng giới tới thị trường lao động'} className="h-12 w-full rounded-[4px] bg-white pl-10 pr-3 text-[14.5px] ring-2 ring-inset ring-brand-200 focus:outline-none focus:ring-brand-500" aria-label="Nội dung tìm kiếm" /></div>
    );
    if (k === 'rate') return (
      <div className="space-y-4"><ItemCard row={target} />
        <div className="flex items-center gap-4"><Stars value={stars} onChange={setStars} size={28} /><span className="text-[13.5px] font-semibold text-sun-700">{['', 'Chưa hữu ích', 'Tạm được', 'Ổn', 'Hữu ích', 'Rất hữu ích'][stars]}</span></div>
        <Field label="Góp ý thêm"><Input placeholder="Không bắt buộc" /></Field>
      </div>
    );
    if (k === 'submit') return (
      <Card className="flex items-center gap-3 rounded-[4px] border-2 border-dashed border-ink-300 p-4 ring-0">
        <Icon name="FileCode" size={20} className="text-brand-600" />
        <div className="flex-1"><p className="text-[14px] font-semibold">{/câu trả lời/.test(tx.action) ? 'cau2_ban_sua.txt' : 'bai4_ham_de_quy.py'}</p><p className="text-[12px] text-ink-500">4,2 KB · hạn nộp 23:59, 10/12/2026</p></div>
        <Badge tone="mint" icon="Check">Đã chọn tệp</Badge>
      </Card>
    );
    if (k === 'send') {
      const rec = (RECIPIENT.find(([re]) => re.test(tx.action)) || [null, 'Phòng Đào tạo'])[1] || target.title;
      return <div className="space-y-4"><ItemCard row={target} /><Field label="Người nhận"><div className="flex min-h-10 items-center rounded-[3px] px-2 ring-1 ring-inset ring-ink-200"><Badge tone="brand" icon="User">{rec}</Badge></div></Field></div>;
    }
    if (k === 'export') return (
      <div className="space-y-4">
        <Field label="Định dạng tệp"><div className="flex gap-2">{['Excel', 'PDF', 'CSV'].map((f) => <Chip key={f} active={fmt === f} onClick={() => setFmt(f)}>{f}</Chip>)}</div></Field>
        <RowList uc={uc} rows={rows.slice(0, 3)} />
      </div>
    );
    if (k === 'delete' || k === 'reject') return <RowList uc={uc} rows={rows} selectable selected={sel} onSelect={setSel} />;
    if (k === 'add' && /tài liệu mới/.test(tx.action)) return <Card className="flex items-center gap-3 rounded-[4px] border-2 border-dashed border-ink-300 p-4 ring-0"><Icon name="FileUp" size={20} className="text-brand-600" /><div className="flex-1"><p className="text-[14px] font-semibold">Quy_dinh_muon_tra_2027.pdf</p><p className="text-[12px] text-ink-500">1,8 MB · 22 trang</p></div><Badge tone="mint" icon="Check">Đã chọn tệp</Badge></Card>;
    if (k === 'add' && /chỉ số/.test(tx.action)) return <div className="grid gap-3 sm:grid-cols-2"><Field label="Tên chỉ số"><Input defaultValue="Tỷ lệ tài liệu số được mượn lại" /></Field><Field label="Nhóm chỉ số"><Select options={['Hiệu quả kho', 'Lưu thông', 'Bao phủ', 'Đầu tư']} /></Field></div>;
    return <ItemCard row={target} />;
  };

  return (
    <Card className="overflow-hidden rounded-[6px]">
      <div className="flex items-start gap-3 border-b border-ink-200 px-5 py-4 sm:px-6">
        <span className={cx('grid h-10 w-10 shrink-0 place-items-center rounded-[4px] ring-1 ring-inset', tx.view ? toneClass('ink') : toneClass('brand'))}><Icon name={tx.icon} size={19} /></span>
        <div className="min-w-0">
          <h3 className="text-[19px] leading-snug">{tx.text}</h3>
          <p className="mt-0.5 text-[12.5px] text-ink-500">{uc.name}</p>
        </div>
      </div>
      <div className="space-y-4 px-5 py-5 sm:px-6">
        {tx.view ? (
          <>
            {k === 'filter' && <div className="flex flex-wrap items-center gap-2"><span className="text-[13px] font-semibold text-ink-600">Lọc theo:</span>{optionsFor(tx.action).map((o, i) => <Chip key={o} active={i === 0}>{o}</Chip>)}</div>}
            {result()}
          </>
        ) : (
          <>
            {input()}
            <div className="flex items-center gap-3 border-t border-ink-100 pt-4">
              <Button variant={k === 'delete' || k === 'reject' ? 'danger' : 'primary'} icon={busy ? 'LoaderCircle' : tx.icon} onClick={run} disabled={busy}>{busy ? 'Đang xử lý…' : tx.btn}</Button>
            </div>
            {done && (
              <section className="space-y-3 border-t border-ink-100 pt-4" aria-label="Kết quả">
                <p className="text-[12.5px] font-bold uppercase tracking-wide text-ink-500">Kết quả</p>
                {(notice || tx.res === 'status' || ['delete', 'reject'].includes(k) || tx.res === 'download' || tx.res === 'config' || (tx.res === 'detail' && k === 'form')) && (
                  <Banner tone={k === 'delete' || k === 'reject' ? 'brand' : 'mint'} icon={k === 'delete' ? 'Trash2' : 'CircleCheck'}>
                    {notice || (tx.res === 'status' ? `Đã chuyển sang trạng thái “${quotedLabel(tx.result) || 'Hoàn thành'}”` : k === 'delete' ? `Đã xóa “${rows[sel].title}”` : k === 'reject' ? `Đã loại bỏ “${rows[sel].title}”` : tx.res === 'download' ? 'Đã tạo tệp, sẵn sàng tải về' : tx.res === 'config' ? 'Đã lưu cấu hình' : 'Đã lưu thay đổi')}
                  </Banner>
                )}
                {result()}
              </section>
            )}
          </>
        )}
      </div>
    </Card>
  );
}
