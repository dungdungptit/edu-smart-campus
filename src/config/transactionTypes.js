/**
 * Phân loại giao dịch.
 *
 * Mỗi giao dịch trong bảng dự toán có dạng "<Vai trò> thực hiện <thao tác>. Hệ thống <kết quả>."
 *  - ACTION_RULES: nhận diện loại thao tác theo cụm từ mở đầu (thử theo thứ tự, quy tắc đầu tiên khớp sẽ thắng).
 *    `view: true` → thao tác XEM, hiển thị dạng hàng danh sách; còn lại là THAO TÁC, hiển thị dạng nút.
 *  - RESULT_RULES: nhận diện kiểu kết quả hệ thống trả về để dựng phần "kết quả" sau khi bấm.
 */
export const ACTION_RULES = [
  { kind: 'unlock', re: /^mở khóa/, icon: 'LockOpen', btn: 'Mở khóa' },
  { kind: 'open', re: /^mở /, icon: 'ExternalLink', view: true },
  { kind: 'history', re: /^xem lịch sử|^xem nhật ký/, icon: 'History', view: true },
  { kind: 'chart', re: /^xem (biểu đồ|dashboard|báo cáo|thống kê|tổng quan|tổng hợp|tỷ lệ|mức độ (tiến bộ|cải thiện)|tác động|thời gian)/, icon: 'ChartColumn', view: true },
  { kind: 'view', re: /^xem /, icon: 'Eye', view: true },
  { kind: 'filter', re: /^(lọc|sắp xếp)/, icon: 'ListFilter', view: true },
  { kind: 'compare', re: /^so sánh/, icon: 'GitCompare', view: true },
  { kind: 'chat', re: /^(đặt câu hỏi|gửi câu hỏi|nhập mô tả tình huống|yêu cầu chatbot)/, icon: 'MessagesSquare', btn: 'Gửi câu hỏi' },
  { kind: 'search', re: /^(tìm kiếm|nhập truy vấn|nhập từ khóa)/, icon: 'Search', btn: 'Tìm kiếm' },
  { kind: 'submit', re: /^nộp lại/, icon: 'Upload', btn: 'Nộp lại' },
  { kind: 'submit', re: /^nộp/, icon: 'Upload', btn: 'Nộp bài' },
  { kind: 'rate', re: /^(đánh giá|gửi phản hồi)/, icon: 'Star', btn: 'Gửi đánh giá' },
  { kind: 'export', re: /^xuất (?!bản )/, icon: 'Download', btn: 'Xuất tệp' },
  { kind: 'approve', re: /^duyệt/, icon: 'CircleCheck', btn: 'Duyệt' },
  { kind: 'approve', re: /^xác nhận/, icon: 'CircleCheck', btn: 'Xác nhận' },
  { kind: 'reject', re: /^từ chối/, icon: 'CircleX', btn: 'Từ chối' },
  { kind: 'reject', re: /^loại bỏ/, icon: 'CircleX', btn: 'Loại bỏ' },
  { kind: 'delete', re: /^xóa/, icon: 'Trash2', btn: 'Xóa' },
  { kind: 'send', re: /^gửi/, icon: 'Send', btn: 'Gửi' },
  { kind: 'send', re: /^chuyển câu hỏi/, icon: 'Forward', btn: 'Chuyển câu hỏi' },
  { kind: 'publish', re: /^công bố/, icon: 'Megaphone', btn: 'Công bố' },
  { kind: 'publish', re: /^ban hành/, icon: 'Stamp', btn: 'Ban hành' },
  { kind: 'publish', re: /^xuất bản /, icon: 'Globe', btn: 'Xuất bản' },
  { kind: 'lock', re: /^khóa/, icon: 'Lock', btn: 'Khóa tua nhanh' },
  { kind: 'status', re: /^kích hoạt/, icon: 'Power', btn: 'Kích hoạt' },
  { kind: 'status', re: /^đánh dấu/, icon: 'Flag', btn: 'Đánh dấu' },
  { kind: 'add', re: /^thêm/, icon: 'Plus', btn: 'Thêm' },
  { kind: 'add', re: /^lưu/, icon: 'Save', btn: 'Lưu' },
  { kind: 'add', re: /^đăng ký/, icon: 'CalendarCheck', btn: 'Đăng ký' },
  { kind: 'pick', re: /^chọn/, icon: 'MousePointerClick', btn: 'Chọn' },
  { kind: 'pick', re: /^(chuyển đổi|chuyển ngữ cảnh|thay đổi)/, icon: 'MousePointerClick', btn: 'Áp dụng' },
  { kind: 'run', re: /^(yêu cầu|chạy thử|kiểm tra)/, icon: 'Sparkles' },
  { kind: 'form', re: /^(chỉnh sửa|điều chỉnh|thiết lập|gắn nhãn|nhập|bổ sung|ghi nhận|lập kế hoạch)/, icon: 'Pencil', btn: 'Lưu' },
];

const STOP = /\s(từ|theo|cho|của|ở|thay|về|sau|với|dùng|đã|được)\s.*$/;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** Nhãn nút xác nhận trong màn thao tác (1 nút = 1 hành động). */
function runLabel(action) {
  let a = action.replace(/^yêu cầu (chatbot )?/, '');
  a = a.replace(STOP, '');
  return cap(a.split(' ').slice(0, 6).join(' '));
}

export function classifyAction(action) {
  const t = action.toLowerCase().trim();
  const rule = ACTION_RULES.find((r) => r.re.test(t)) || { kind: 'view', icon: 'Eye', view: true };
  return {
    kind: rule.kind,
    icon: rule.icon,
    view: !!rule.view,
    btn: rule.kind === 'run' ? runLabel(t) : rule.btn,
  };
}

/** Kiểu kết quả theo câu "Hệ thống …". */
export const RESULT_RULES = [
  ['download', /liên kết tải về/],
  ['answer', /câu trả lời|hướng xử lý|nội dung trả lời|đề kiểm tra được gợi ý|chuẩn đầu ra được gợi ý|phương pháp học (được gợi ý|thay thế)/],
  ['status', /trạng thái "|nhãn "|trạng thái hoàn thành/],
  ['reader', /hiển thị (nội dung (học liệu|tài liệu|tài nguyên)|học liệu tại|tài liệu tại|trang đăng ký)/],
  ['config', /cấu hình/],
  ['chart', /biểu đồ|dashboard/],
  ['notice', /thông báo|xác nhận đã tiếp nhận/],
  ['list', /danh sách|bảng |kết quả (tìm kiếm|mới|ưu tiên)|của từng|theo từng/],
];
export function classifyResult(result) {
  const t = result.toLowerCase();
  const hit = RESULT_RULES.find(([, re]) => re.test(t));
  return hit ? hit[0] : 'detail';
}

/** Trích nhãn trạng thái/nhãn trong ngoặc kép, ví dụ "Đã duyệt". */
export function quotedLabel(result) {
  const m = result.match(/"([^"]+)"/);
  return m ? m[1] : null;
}

/** Trích nội dung thông báo, ví dụ "thông báo thêm thành công" → "Thêm thành công". */
export function noticeText(result) {
  const m = result.match(/thông báo ([^.,]+)/);
  if (m) return cap(m[1].trim());
  if (/xác nhận đã tiếp nhận/.test(result)) return 'Đã tiếp nhận';
  return null;
}

export { cap };

/** Icon nhóm chức năng — khớp theo từ khoá trong tên nhóm (thử theo thứ tự). */
export const GROUP_ICON_RULES = [
  ['lộ trình học tập cá nhân', 'Route'],
  ['thích ứng', 'WandSparkles'],
  ['tạo nội dung', 'Sparkles'],
  ['nộp bài', 'Code'],
  ['tổ chức thi', 'Trophy'],
  ['tua video', 'MonitorPlay'],
  ['gia sư', 'Bot'],
  ['phản hồi tức thì', 'Zap'],
  ['hành chính', 'ClipboardList'],
  ['tập trung', 'Eye'],
  ['dự đoán', 'TrendingUp'],
  ['khoảng trống', 'Target'],
  ['phân tích và báo cáo cơ bản', 'ChartColumn'],
  ['hỗ trợ giảng viên', 'Presentation'],
  ['cố vấn', 'Users'],
  ['trợ lý ai', 'MessagesSquare'],
  ['rèn luyện', 'FileBarChart'],
  ['cá nhân hóa học liệu', 'UserRoundCog'],
  ['chương trình đào tạo, môn học', 'BookOpen'],
  ['mooc', 'Globe'],
  ['hành vi đọc', 'Library'],
  ['ngữ nghĩa', 'Languages'],
  ['hỏi – đáp', 'MessageCircleQuestion'],
  ['xu hướng sử dụng', 'Activity'],
  ['mức độ liên quan', 'Scale'],
  ['thống kê thông minh', 'ChartPie'],
];

export function groupIconName(name) {
  const n = name.toLowerCase();
  const hit = GROUP_ICON_RULES.find(([k]) => n.includes(k));
  return hit ? hit[1] : 'Layers';
}
