// Sinh dữ liệu minh hoạ ổn định (cùng đầu vào → cùng dữ liệu) cho từng màn giao dịch.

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
    shuffle: (arr) => {
      const c = [...arr];
      for (let i = c.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [c[i], c[j]] = [c[j], c[i]];
      }
      return c;
    },
  };
}

const HO = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Vũ', 'Đặng', 'Bùi', 'Đỗ', 'Hồ', 'Ngô', 'Dương'];
const DEM = ['Thị', 'Ngọc', 'Thu', 'Minh', 'Phương', 'Khánh', 'Thanh', 'Hải', 'Bảo', 'Quỳnh', 'Gia', 'Hoài'];
const TEN = ['Anh', 'Linh', 'Trang', 'Hà', 'Mai', 'Vy', 'Ngân', 'Thảo', 'Hương', 'My', 'Chi', 'Nhung', 'Huyền', 'Yến', 'Hiền', 'Duyên', 'Tâm', 'An', 'Khôi', 'Phúc'];
export const LECTURERS = ['TS. Nguyễn Thu Hằng', 'ThS. Lê Minh Châu', 'PGS.TS. Trần Thị Vân', 'ThS. Phạm Quốc Bảo', 'TS. Đỗ Ngọc Diệp'];
const CLASSES = ['QTKD K11A', 'CTXH K10B', 'LUẬT K11C', 'TTĐPT K12A', 'CNTT K11B', 'TLH K10A', 'GPT K12B'];
export const COURSES = [
  ['KTE101', 'Kinh tế vi mô', 3], ['LAW204', 'Luật Hôn nhân và Gia đình', 2], ['PSY210', 'Tâm lý học phát triển', 3],
  ['SWK305', 'Công tác xã hội nhóm', 3], ['HRM220', 'Quản trị nhân lực', 3], ['MED118', 'Truyền thông đa phương tiện', 3],
  ['CSC101', 'Lập trình Python cơ bản', 3], ['CSC230', 'Cơ sở dữ liệu', 3], ['ENG215', 'Tiếng Anh chuyên ngành', 2],
  ['GEN201', 'Giới và Phát triển', 2], ['MKT110', 'Marketing căn bản', 3], ['STA202', 'Thống kê ứng dụng', 3],
  ['SOC150', 'Xã hội học đại cương', 2], ['DES130', 'Thiết kế đồ hoạ cơ bản', 3],
];
const DOCS = [
  ['Giáo trình Kinh tế vi mô', 'N. V. Ngọc', 'Sách', 'vi'],
  ['Introduction to Social Work Practice', 'B. Compton', 'Sách', 'en'],
  ['Bình đẳng giới trong thị trường lao động Việt Nam', 'Viện KHXH', 'Bài báo', 'vi'],
  ['Python for Everybody', 'C. Severance', 'MOOC', 'en'],
  ['Tâm lý học phát triển lứa tuổi thanh niên', 'L. T. Hoa', 'Sách', 'vi'],
  ['Data Analysis with Python — Coursera', 'IBM', 'MOOC', 'en'],
  ['Kỹ năng truyền thông số cho người trẻ', 'T. M. Quân', 'Video', 'vi'],
  ['Gender and Development: A Practical Guide', 'J. Momsen', 'Sách', 'en'],
  ['Luật Hôn nhân và Gia đình — Bình luận khoa học', 'NXB Tư pháp', 'Sách', 'vi'],
  ['Marketing 4.0', 'P. Kotler', 'Sách', 'en'],
  ['Thống kê ứng dụng trong khoa học xã hội', 'Đ. V. Hùng', 'Giáo trình', 'vi'],
  ['Database System Concepts', 'A. Silberschatz', 'Sách', 'en'],
  ['Phương pháp nghiên cứu định tính', 'H. T. Lan', 'Luận văn', 'vi'],
  ['UX Design Fundamentals — edX', 'MIT', 'MOOC', 'en'],
];
const TOPICS = ['Kinh tế học', 'Công tác xã hội', 'Luật', 'Tâm lý học', 'Truyền thông', 'Công nghệ thông tin', 'Giới & Phát triển', 'Quản trị'];
const QUESTIONS = [
  'Phân tích tác động của giá trần lên thặng dư người tiêu dùng.',
  'Nêu ba nguyên tắc cơ bản của công tác xã hội nhóm.',
  'So sánh mô hình phát triển nhận thức của Piaget và Vygotsky.',
  'Hàm nào trong Python dùng để đọc dữ liệu từ bàn phím?',
  'Trình bày điều kiện kết hôn theo Luật Hôn nhân và Gia đình 2014.',
  'Giải thích khái niệm “trần kính” trong nghiên cứu giới.',
  'Viết câu lệnh SQL lấy 10 sinh viên có điểm cao nhất.',
  'Đề xuất chiến lược truyền thông cho một chiến dịch phi lợi nhuận.',
];
const BLOOM = ['Nhớ', 'Hiểu', 'Vận dụng', 'Phân tích', 'Đánh giá', 'Sáng tạo'];
const STATUS = {
  pending: { label: 'Chờ duyệt', tone: 'sun' },
  ok: { label: 'Đã duyệt', tone: 'mint' },
  draft: { label: 'Bản nháp', tone: 'ink' },
  sent: { label: 'Đã gửi', tone: 'iris' },
  risk: { label: 'Cần chú ý', tone: 'brand' },
  active: { label: 'Đang học', tone: 'mint' },
};

export function personName(r) {
  return `${r.pick(HO)} ${r.pick(DEM)} ${r.pick(TEN)}`;
}
export function initials(name) {
  const p = name.split(' ');
  return (p[p.length - 2]?.[0] || '') + (p[p.length - 1]?.[0] || '');
}

export function dateStr(r, daysBack = 60) {
  const d = new Date(2026, 11, 3);
  d.setDate(d.getDate() - r.int(0, daysBack));
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
}
export function timeStr(r) {
  return `${String(r.int(7, 21)).padStart(2, '0')}:${String(r.int(0, 59)).padStart(2, '0')}`;
}

/** Xác định loại thực thể chính mà một tính năng thao tác. */
const ENTITY_PATTERNS = {
  code: /lập trình|mã nguồn|test case/g,
  question: /câu hỏi|quiz|đề kiểm tra|đề thi|ngân hàng đề|bài thi|tự luận/g,
  doc: /tài liệu|học liệu|(?<!danh )sách|tài nguyên|mooc|video|bài giảng|kho tài liệu|thư viện|mượn|ấn phẩm/g,
  course: /môn học|môn |học phần|khóa học|chương trình đào tạo|tín chỉ/g,
  student: /sinh viên|lớp|cố vấn|rèn luyện|kết quả học tập|năng lực/g,
};
const ENTITY_PRIORITY = ['code', 'question', 'doc', 'course', 'student'];

/** Xác định loại thực thể chính: ưu tiên tên + mô tả, sau đó mới tới danh sách giao dịch. */
export function detectEntity(primary, secondary = '') {
  for (const text of [primary, `${primary} ${secondary}`]) {
    const t = text.toLowerCase();
    let best = null, bestN = 0;
    for (const e of ENTITY_PRIORITY) {
      const n = (t.match(ENTITY_PATTERNS[e]) || []).length;
      if (n > bestN) { best = e; bestN = n; }
    }
    if (best) return best;
  }
  return 'student';
}

export const ENTITY_LABEL = {
  student: 'sinh viên', course: 'học phần', doc: 'tài liệu', question: 'câu hỏi', code: 'bài nộp',
};

export const ENTITY_COLUMNS = {
  student: ['Sinh viên', 'Lớp', 'Điểm TB', 'Trạng thái'],
  course: ['Học phần', 'Tín chỉ', 'Học kỳ', 'Phù hợp'],
  doc: ['Tài liệu', 'Loại', 'Ngôn ngữ', 'Phù hợp'],
  question: ['Câu hỏi', 'Dạng', 'Mức nhận thức', 'Trạng thái'],
  code: ['Bài nộp', 'Ngôn ngữ', 'Test đạt', 'Điểm'],
};

/** Sinh danh sách hàng dữ liệu cho một thực thể. */
export function makeRows(entity, seed, n = 6) {
  const r = rng(seed);
  const rows = [];
  if (entity === 'student') {
    for (let i = 0; i < n; i++) {
      const name = personName(r);
      const gpa = (r.int(52, 96) / 10 / 2.5).toFixed(2);
      rows.push({
        id: `25${r.int(10000, 99999)}`, title: name, sub: `MSSV 25${r.int(10000, 99999)}`, avatar: initials(name),
        cells: [r.pick(CLASSES), gpa], score: r.int(62, 98),
        status: Number(gpa) < 2.4 ? STATUS.risk : r.pick([STATUS.active, STATUS.active, STATUS.ok]),
      });
    }
  } else if (entity === 'course') {
    r.shuffle(COURSES).slice(0, n).forEach(([code, name, tc]) => {
      rows.push({ id: code, title: name, sub: `${code} · ${r.pick(LECTURERS)}`, cells: [`${tc} TC`, `HK${r.int(1, 2)} 2026–2027`], score: r.int(71, 98) });
    });
  } else if (entity === 'doc') {
    r.shuffle(DOCS).slice(0, n).forEach(([title, author, type, lang]) => {
      rows.push({ id: `TL${r.int(1000, 9999)}`, title, sub: `${author} · ${r.int(2015, 2026)}`, cells: [type, lang === 'vi' ? 'Tiếng Việt' : 'English'], score: r.int(68, 99), kind: type });
    });
  } else if (entity === 'question') {
    r.shuffle(QUESTIONS).slice(0, n).forEach((q, i) => {
      rows.push({ id: `Q${r.int(100, 999)}`, title: q, sub: `${r.pick(TOPICS)} · ${r.int(1, 4)} điểm`, cells: [r.pick(['Trắc nghiệm', 'Tự luận', 'Điền khuyết']), r.pick(BLOOM)], status: r.pick([STATUS.ok, STATUS.pending, STATUS.draft]) });
    });
  } else {
    for (let i = 0; i < n; i++) {
      const name = personName(r);
      const total = r.pick([8, 10, 12]);
      const passed = r.int(Math.floor(total / 2), total);
      rows.push({ id: `S${r.int(1000, 9999)}`, title: `Bài ${r.int(1, 6)} — ${r.pick(['Vòng lặp', 'Hàm & đệ quy', 'Xử lý chuỗi', 'Truy vấn SQL', 'Danh sách & từ điển'])}`, sub: name, avatar: initials(name), cells: [r.pick(['Python 3.12', 'SQL', 'C++ 17', 'Java 21']), `${passed}/${total}`], score: Math.round((passed / total) * 100) / 10 });
    }
  }
  return rows;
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
export const MONTH_LABELS = ['Th6', 'Th7', 'Th8', 'Th9', 'Th10', 'Th11', 'Th12'];

export const CURRENT_USER = { name: 'Nguyễn Ngọc Anh', role: 'Sinh viên · QTKD K11A', initials: 'NA' };

export { TOPICS, BLOOM, STATUS, CLASSES };
