/**
 * Phân loại giao dịch → kiểu giao diện.
 *
 * Mỗi quy tắc được thử theo thứ tự từ trên xuống; quy tắc đầu tiên khớp sẽ thắng.
 *  - `prefix`: giao dịch BẮT ĐẦU bằng một trong các cụm từ (không phân biệt hoa thường)
 *  - `contains`: (tuỳ chọn) giao dịch phải CHỨA thêm một trong các cụm từ này
 *
 * Muốn thêm từ khoá mới: thêm cụm từ vào `prefix`/`contains` của quy tắc phù hợp,
 * hoặc thêm một quy tắc mới trỏ tới một `type` có trong TRANSACTION_TYPES bên dưới.
 */
export const TRANSACTION_RULES = [
  { type: 'chat', prefix: ['hỏi', 'trò chuyện', 'đặt câu hỏi'] },
  { type: 'search', prefix: ['tìm', 'nhập truy vấn', 'tra cứu'] },
  { type: 'grade', prefix: ['chấm'] },
  { type: 'compare', prefix: ['so sánh'] },
  { type: 'track', prefix: ['theo dõi'] },

  { type: 'history', prefix: ['xem lịch sử', 'xem nhật ký'] },
  { type: 'approve', prefix: ['xem'], contains: [' và duyệt', '/duyệt'] },
  { type: 'edit', prefix: ['xem'], contains: [' và sửa', '/sửa', ' và chỉnh'] },
  {
    type: 'report',
    prefix: ['xem'],
    contains: ['báo cáo', 'thống kê', 'biểu đồ', 'phân bố', 'xu hướng', 'tổng hợp', 'hiệu quả', 'độ chính xác', 'dashboard', 'phân tích', 'mức độ', 'tiến độ', 'điểm đánh giá'],
  },
  { type: 'list', prefix: ['xem'], contains: ['danh sách', 'kết quả tìm kiếm'] },
  { type: 'detail', prefix: ['xem'], contains: ['chi tiết', 'lý do', 'giải thích', 'trước', 'ý định', 'hồ sơ'] },
  { type: 'list', prefix: ['xem', 'xử lý'] },

  { type: 'filter', prefix: ['lọc', 'sắp xếp', 'phân loại'] },
  { type: 'export', prefix: ['xuất', 'tải xuống', 'in '] },
  { type: 'rate', prefix: ['đánh giá', 'phản hồi', 'bình chọn'] },
  { type: 'approve', prefix: ['duyệt', 'xác nhận', 'kiểm tra', 'kiểm duyệt', 'phê duyệt'] },
  { type: 'config', prefix: ['cấu hình', 'đặt ', 'thiết lập', 'áp dụng', 'tùy chỉnh', 'tuỳ chỉnh', 'tùy chọn', 'bật', 'khóa/mở'] },
  { type: 'delete', prefix: ['xóa', 'xoá', 'loại bỏ', 'ẩn', 'gỡ'] },
  { type: 'submit', prefix: ['nộp', 'tải lên', 'upload'] },
  { type: 'send', prefix: ['gửi', 'chuyển', 'chia sẻ', 'thông báo'] },
  { type: 'open', prefix: ['mở', 'đọc', 'phát'] },
  { type: 'save', prefix: ['lưu', 'đánh dấu'] },
  { type: 'pick', prefix: ['chọn'] },
  { type: 'create', prefix: ['thêm', 'tạo', 'sinh', 'soạn', 'ghép'] },
  { type: 'edit', prefix: ['sửa', 'cập nhật', 'điều chỉnh', 'đổi', 'gắn', 'ghi', 'nhập', 'bổ sung', 'chỉnh'] },
];

/**
 * Siêu dữ liệu từng kiểu: nhãn, icon (tên trong lucide-react), tông màu, vai trò control.
 * `control`: cách hiển thị giao dịch trong thẻ tính năng
 *   - 'primary'  → nút hành động chính
 *   - 'chip'     → chip bộ lọc
 *   - 'row'      → hàng danh sách có icon
 */
export const TRANSACTION_TYPES = {
  list:    { label: 'Danh sách',  icon: 'ClipboardList',      tone: 'ink',   control: 'row',     cta: 'Làm mới' },
  detail:  { label: 'Chi tiết',   icon: 'Info',               tone: 'ink',   control: 'row',     cta: 'Đóng' },
  history: { label: 'Lịch sử',    icon: 'History',            tone: 'ink',   control: 'row',     cta: 'Tải thêm' },
  report:  { label: 'Báo cáo',    icon: 'ChartColumn',        tone: 'iris',  control: 'row',     cta: 'Xuất báo cáo' },
  track:   { label: 'Theo dõi',   icon: 'Activity',           tone: 'iris',  control: 'row',     cta: 'Bật nhắc' },
  compare: { label: 'So sánh',    icon: 'GitCompare',         tone: 'iris',  control: 'row',     cta: 'Xuất so sánh' },
  filter:  { label: 'Bộ lọc',     icon: 'SlidersHorizontal',  tone: 'sun',   control: 'chip',    cta: 'Áp dụng bộ lọc' },
  search:  { label: 'Tìm kiếm',   icon: 'Search',             tone: 'sun',   control: 'chip',    cta: 'Tìm kiếm' },
  export:  { label: 'Xuất file',  icon: 'Download',           tone: 'brand', control: 'primary', cta: 'Xuất file' },
  rate:    { label: 'Đánh giá',   icon: 'Star',               tone: 'sun',   control: 'primary', cta: 'Gửi đánh giá' },
  approve: { label: 'Phê duyệt',  icon: 'CircleCheck',        tone: 'mint',  control: 'primary', cta: 'Duyệt' },
  config:  { label: 'Cấu hình',   icon: 'Settings',           tone: 'ink',   control: 'primary', cta: 'Lưu cấu hình' },
  delete:  { label: 'Xóa',        icon: 'Trash2',             tone: 'danger',control: 'primary', cta: 'Xóa mục đã chọn' },
  submit:  { label: 'Nộp',        icon: 'Upload',             tone: 'brand', control: 'primary', cta: 'Nộp bài' },
  send:    { label: 'Gửi',        icon: 'Send',               tone: 'brand', control: 'primary', cta: 'Gửi' },
  open:    { label: 'Mở',         icon: 'ExternalLink',       tone: 'ink',   control: 'row',     cta: 'Mở toàn màn hình' },
  save:    { label: 'Lưu',        icon: 'Save',               tone: 'brand', control: 'primary', cta: 'Lưu' },
  pick:    { label: 'Chọn',       icon: 'MousePointerClick',  tone: 'brand', control: 'primary', cta: 'Tiếp tục' },
  create:  { label: 'Tạo mới',    icon: 'Plus',               tone: 'brand', control: 'primary', cta: 'Tạo' },
  edit:    { label: 'Chỉnh sửa',  icon: 'Pencil',             tone: 'ink',   control: 'primary', cta: 'Lưu thay đổi' },
  chat:    { label: 'Hỏi đáp',    icon: 'MessagesSquare',     tone: 'iris',  control: 'primary', cta: 'Gửi câu hỏi' },
  grade:   { label: 'Chấm điểm',  icon: 'Award',              tone: 'mint',  control: 'primary', cta: 'Xác nhận điểm' },
};

export function classifyTransaction(text) {
  const t = text.toLowerCase().trim();
  for (const rule of TRANSACTION_RULES) {
    const hitPrefix = rule.prefix.some((p) => t.startsWith(p));
    if (!hitPrefix) continue;
    if (rule.contains && !rule.contains.some((c) => t.includes(c))) continue;
    return rule.type;
  }
  return 'list';
}

export function transactionMeta(text) {
  const type = classifyTransaction(text);
  return { type, ...TRANSACTION_TYPES[type] };
}

/** Icon cho nhóm chức năng — khớp theo từ khoá trong tên nhóm (thử theo thứ tự). */
export const GROUP_ICON_RULES = [
  ['lộ trình', 'Route'],
  ['thích ứng', 'WandSparkles'],
  ['tạo nội dung', 'Sparkles'],
  ['lập trình', 'Code'],
  ['tổ chức thi', 'Trophy'],
  ['tua video', 'MonitorPlay'],
  ['gia sư', 'Bot'],
  ['phản hồi tức thì', 'Zap'],
  ['hành chính', 'ClipboardList'],
  ['tập trung', 'Eye'],
  ['dự đoán', 'TrendingUp'],
  ['khoảng trống', 'Target'],
  ['phân tích và báo cáo cơ bản', 'ChartColumn'],
  ['giảng viên', 'Presentation'],
  ['cố vấn', 'Users'],
  ['trợ lý ai', 'MessagesSquare'],
  ['cá nhân hóa', 'UserRoundCog'],
  ['rèn luyện', 'FileBarChart'],
  ['chương trình đào tạo', 'BookOpen'],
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
