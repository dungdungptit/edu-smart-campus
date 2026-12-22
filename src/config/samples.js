/**
 * Dữ liệu minh hoạ theo đúng nội dung từng use case.
 *
 * KINDS: các loại đối tượng (học phần, tài liệu, sinh viên, câu hỏi…) — mỗi mục là [tiêu đề, dòng phụ, giá trị cố định?].
 * UC_SAMPLE: mỗi use case (khoá = STT trong bảng dự toán) chọn 1 loại đối tượng + cột chỉ số hiển thị.
 *   m = [nhãn cột, định dạng]   định dạng: tên trong FORMATS, hoặc mảng giá trị để chọn (hiển thị dạng nhãn).
 */
import { rng } from '../lib/mockData.js';

const STUDENTS = [
  ['Trần Thị Mai', 'MSSV 2511 0312 · QTKD K11A'], ['Lê Ngọc Linh', 'MSSV 2511 0275 · QTKD K11A'], ['Phạm Thu Hà', 'MSSV 2511 0391 · QTKD K11A'],
  ['Vũ Khánh Vy', 'MSSV 2511 0158 · QTKD K11A'], ['Đỗ Minh Thảo', 'MSSV 2511 0204 · QTKD K11A'], ['Bùi Phương Ngân', 'MSSV 2511 0447 · QTKD K11A'],
  ['Hoàng Gia Hân', 'MSSV 2511 0129 · QTKD K11A'], ['Ngô Thanh Huyền', 'MSSV 2511 0363 · QTKD K11A'],
];
const T = (a) => a.map((x) => (Array.isArray(x) ? x : [x, '']));

export const KINDS = {
  student: { icon: 'User', person: true, items: STUDENTS },
  course: { icon: 'BookOpen', items: [['Kinh tế vĩ mô', 'KTE102 · 3 tín chỉ · HK2'], ['Thống kê ứng dụng', 'STA202 · 3 tín chỉ · HK2'], ['Quản trị nhân lực', 'HRM220 · 3 tín chỉ · HK2'], ['Marketing căn bản', 'MKT110 · 3 tín chỉ · HK2'], ['Tiếng Anh chuyên ngành', 'ENG215 · 2 tín chỉ · HK2'], ['Giới và Phát triển', 'GEN201 · 2 tín chỉ · HK2']] },
  elective: { icon: 'BookPlus', items: [['Excel cho phân tích dữ liệu', 'Học phần bổ trợ · 2 tín chỉ'], ['Kỹ năng viết học thuật', 'Học phần tự chọn · 2 tín chỉ'], ['Kinh tế học hành vi', 'Học phần tự chọn · 3 tín chỉ'], ['Phân tích báo cáo tài chính', 'Học phần tự chọn · 3 tín chỉ'], ['Kỹ năng thuyết trình', 'Học phần bổ trợ · 1 tín chỉ']] },
  material: { icon: 'PlayCircle', items: [['Video: Cung, cầu và giá cân bằng', 'Kinh tế vi mô · Bài 3 · 12 phút'], ['Bài đọc: Độ co giãn của cầu theo giá', 'Kinh tế vi mô · Bài 4 · 8 trang'], ['Video: Thặng dư tiêu dùng và sản xuất', 'Kinh tế vi mô · Bài 5 · 15 phút'], ['Slide: Chi phí sản xuất ngắn hạn', 'Kinh tế vi mô · Bài 6 · 24 trang'], ['Bài tập tương tác: Tính độ co giãn', 'Kinh tế vi mô · Bài 4 · 10 câu'], ['Video: Thị trường cạnh tranh hoàn hảo', 'Kinh tế vi mô · Bài 7 · 18 phút']] },
  example: { icon: 'Lightbulb', items: [['Thặng dư tiêu dùng khi mua vé xem hòa nhạc', 'Bài 5 Kinh tế vi mô · Lĩnh vực: Giải trí'], ['Độ co giãn của cầu với giá cà phê mang đi', 'Bài 4 Kinh tế vi mô · Lĩnh vực: Ẩm thực'], ['Chi phí cơ hội khi chọn đi làm thêm buổi tối', 'Bài 1 Kinh tế vi mô · Lĩnh vực: Việc làm'], ['Giá trần với giá thuê phòng trọ sinh viên', 'Bài 5 Kinh tế vi mô · Lĩnh vực: Nhà ở'], ['Cung – cầu phòng khách sạn mùa du lịch', 'Bài 3 Kinh tế vi mô · Lĩnh vực: Du lịch']] },
  quiz: { icon: 'ListChecks', items: [['Quiz Bài 3 — Cung, cầu và giá cân bằng', '15 câu · 12 trắc nghiệm, 3 điền khuyết'], ['Quiz Bài 4 — Độ co giãn', '10 câu · trắc nghiệm'], ['Quiz Bài 5 — Thặng dư', '12 câu · 10 trắc nghiệm, 2 tự luận ngắn'], ['Quiz ôn tập giữa kỳ', '30 câu · trắc nghiệm']] },
  exam: { icon: 'FileText', items: [['Đề 01 — Kiểm tra giữa kỳ KTE101', '30 câu · 45 phút'], ['Đề 02 — Kiểm tra giữa kỳ KTE101', '30 câu · 45 phút'], ['Đề 03 — Kiểm tra giữa kỳ KTE101', '30 câu · 45 phút'], ['Đề 04 — Kiểm tra giữa kỳ KTE101', '30 câu · 45 phút']] },
  essayq: { icon: 'FileQuestion', items: [['Phân tích tác động của giá trần lên thị trường nhà thuê', 'Chủ đề: Can thiệp của chính phủ'], ['Đánh giá hiệu quả của thuế đối với hàng hóa có cầu kém co giãn', 'Chủ đề: Thuế và phúc lợi'], ['So sánh cạnh tranh hoàn hảo và độc quyền dưới góc độ phúc lợi xã hội', 'Chủ đề: Cấu trúc thị trường'], ['Đề xuất chính sách giảm ngoại ứng tiêu cực từ rác thải nhựa', 'Chủ đề: Ngoại ứng']] },
  question: { icon: 'FileQuestion', items: [['Yếu tố nào làm dịch chuyển đường cầu sang phải?', 'Trắc nghiệm · Bài 3'], ['Nêu công thức tính độ co giãn của cầu theo giá.', 'Điền khuyết · Bài 4'], ['Khi giá tăng 10%, lượng cầu giảm 20% thì cầu co giãn thế nào?', 'Trắc nghiệm · Bài 4'], ['Thặng dư tiêu dùng được biểu diễn bởi phần diện tích nào?', 'Trắc nghiệm · Bài 5'], ['Phân biệt chi phí cố định và chi phí biến đổi.', 'Tự luận ngắn · Bài 6']] },
  code: { icon: 'Code', items: [['Lần nộp 3 — Bài 4: Hàm và đệ quy', 'Python 3.12 · 05/12/2026 21:14'], ['Lần nộp 2 — Bài 4: Hàm và đệ quy', 'Python 3.12 · 05/12/2026 20:02'], ['Lần nộp 1 — Bài 4: Hàm và đệ quy', 'Python 3.12 · 04/12/2026 22:47'], ['Lần nộp 1 — Bài 3: Vòng lặp', 'Python 3.12 · 28/11/2026 19:30']] },
  essay: { icon: 'FileText', person: true, items: STUDENTS.map(([n, s]) => [n, `Bài tự luận giữa kỳ KTE101 · ${s.split(' · ')[0]}`]) },
  answer: { icon: 'MessageSquareText', person: true, items: STUDENTS.map(([n]) => [n, 'Câu 4: Thế nào là cầu co giãn đơn vị?']) },
  chat: { icon: 'MessagesSquare', items: [['Thặng dư tiêu dùng là gì?', 'Kinh tế vi mô'], ['Cách tính độ co giãn chéo của cầu?', 'Kinh tế vi mô'], ['Khi nào nên dùng kiểm định t?', 'Thống kê ứng dụng'], ['Hạn nộp bài tập lớn môn Marketing?', 'Marketing căn bản'], ['Sự khác nhau giữa GDP và GNP?', 'Kinh tế vĩ mô']] },
  method: { icon: 'Sparkles', items: [['Học ngắt quãng Pomodoro 25/5', 'Phù hợp khi khó duy trì tập trung'], ['Ôn tập giãn cách theo lịch', 'Phù hợp với môn nhiều khái niệm'], ['Kỹ thuật Feynman — tự giảng lại', 'Phù hợp khi hiểu chưa sâu'], ['Sơ đồ tư duy theo chương', 'Phù hợp khi cần hệ thống kiến thức'], ['Tự kiểm tra bằng thẻ ghi nhớ', 'Phù hợp trước kỳ thi']] },
  feedback: { icon: 'MessageSquareText', items: [['Cần nêu rõ giả định trước khi tính độ co giãn', 'Bài tập Bài 4 · Câu 2'], ['Đồ thị thiếu nhãn trục và đơn vị', 'Bài tập Bài 3 · Câu 1'], ['Lập luận đúng nhưng chưa có ví dụ minh họa', 'Bài tập Bài 5 · Câu 3'], ['Tính đúng kết quả, trình bày gọn', 'Bài tập Bài 4 · Câu 1']] },
  error: { icon: 'CircleAlert', items: [['Nhầm dấu khi tính độ co giãn', 'Kinh tế vi mô · Bài 4'], ['Bỏ sót điều kiện cân bằng thị trường', 'Kinh tế vi mô · Bài 3'], ['Đọc sai trục trên đồ thị cung – cầu', 'Kinh tế vi mô · Bài 3'], ['Thiếu đơn vị trong kết quả tính toán', 'Thống kê ứng dụng · Chương 2']] },
  outline: { icon: 'ScrollText', items: [['Đề cương chi tiết — Kinh tế vi mô (KTE101)', '3 tín chỉ · 15 tuần · Khoa Kinh tế'], ['Đề cương chi tiết — Kinh tế học hành vi', '3 tín chỉ · 15 tuần · Khoa Kinh tế'], ['Đề cương chi tiết — Thống kê ứng dụng (STA202)', '3 tín chỉ · 15 tuần · Khoa Kinh tế']] },
  report: { icon: 'FileBarChart', items: [['Báo cáo điểm danh & kết quả học tập — KTE101 nhóm 02', 'HK1 2026–2027 · 48 sinh viên'], ['Báo cáo điểm danh & kết quả học tập — KTE101 nhóm 05', 'HK1 2026–2027 · 52 sinh viên'], ['Báo cáo điểm danh & kết quả học tập — STA202 nhóm 01', 'HK1 2026–2027 · 45 sinh viên']] },
  classReport: { icon: 'FileBarChart', items: [['Báo cáo định kỳ tháng 11 — QTKD K11A', 'Gửi phòng Công tác sinh viên'], ['Báo cáo định kỳ tháng 10 — QTKD K11A', 'Gửi phòng Công tác sinh viên'], ['Báo cáo định kỳ tháng 9 — QTKD K11A', 'Gửi phòng Công tác sinh viên']] },
  sumReport: { icon: 'FileBarChart', items: [['Báo cáo tổng hợp học tập – rèn luyện HK1', 'QTKD K11A · Gửi Khoa Kinh tế'], ['Báo cáo tình hình chuyên cần tháng 11', 'QTKD K11A · Gửi phòng Đào tạo'], ['Báo cáo sinh viên cần hỗ trợ', 'QTKD K11A · Gửi phòng Công tác sinh viên']] },
  classKpi: { icon: 'Gauge', items: [['Điểm trung bình lớp', 'KTE101 nhóm 02', '7,2'], ['Tỷ lệ chuyên cần', 'KTE101 nhóm 02', '92%'], ['Hoàn thành bài tập', 'KTE101 nhóm 02', '86%'], ['Tỷ lệ qua môn dự kiến', 'KTE101 nhóm 02', '94%']] },
  advKpi: { icon: 'Gauge', items: [['Tín chỉ tích lũy trung bình', 'QTKD K11A', '38,5'], ['Điểm trung bình học kỳ', 'QTKD K11A', '3,12'], ['Điểm rèn luyện trung bình', 'QTKD K11A', '82'], ['Sinh viên đúng tiến độ', 'QTKD K11A', '89%']] },
  classTrend: { icon: 'TrendingUp', items: [['QTKD K11A', '48 sinh viên', '+0,3'], ['QTKD K11B', '51 sinh viên', '+0,1'], ['QTKD K11C', '46 sinh viên', '−0,2'], ['QTKD K11D', '50 sinh viên', '+0,4']] },
  skill: { icon: 'Target', items: [['Phân tích dữ liệu', 'Chuẩn đầu ra PLO3'], ['Viết học thuật', 'Chuẩn đầu ra PLO5'], ['Thuyết trình', 'Chuẩn đầu ra PLO6'], ['Tư duy phản biện', 'Chuẩn đầu ra PLO2'], ['Tiếng Anh chuyên ngành', 'Chuẩn đầu ra PLO7']] },
  intervention: { icon: 'HeartHandshake', items: [['Gặp tư vấn trực tiếp 1-1', 'Thời lượng 30 phút · trong tuần'], ['Tham gia nhóm học tập đồng đẳng', 'Môn Thống kê ứng dụng'], ['Lớp phụ đạo buổi tối', 'Môn Kinh tế vi mô · 4 buổi'], ['Giới thiệu dịch vụ tư vấn tâm lý', 'Trung tâm Hỗ trợ sinh viên'], ['Giảm khối lượng tín chỉ kỳ tới', 'Từ 21 xuống 16 tín chỉ']] },
  activity: { icon: 'Users', items: [['CLB Kinh tế trẻ', 'Câu lạc bộ · sinh hoạt thứ Năm'], ['Khóa bổ trợ Excel cho phân tích dữ liệu', 'Khóa bổ trợ · 6 buổi'], ['CLB Tiếng Anh', 'Câu lạc bộ · sinh hoạt thứ Ba'], ['Nhóm nghiên cứu Giới & Phát triển', 'Hoạt động học thuật'], ['Cuộc thi Ý tưởng khởi nghiệp 2027', 'Hoạt động ngoại khóa']] },
  lecture: { icon: 'Presentation', items: [['Bài 3 — Cung, cầu và giá cân bằng', 'Bài giảng · 28 slide · 4 ví dụ · 6 bài tập'], ['Bài 4 — Độ co giãn của cầu và cung', 'Bài giảng · 24 slide · 3 ví dụ · 5 bài tập'], ['Bài 5 — Thặng dư và phúc lợi', 'Bài giảng · 22 slide · 3 ví dụ · 4 bài tập']] },
  comment: { icon: 'MessageSquareText', person: true, items: STUDENTS.map(([n]) => [n, 'Bài tập Bài 4 · mức tham gia: 9/10 buổi']) },
  gvChat: { icon: 'MessagesSquare', items: [['Gợi ý hoạt động mở đầu cho Bài 5', 'Soạn giảng'], ['Gợi ý đề kiểm tra 15 phút Bài 4', 'Tạo đề'], ['Chuẩn đầu ra cho học phần Kinh tế học hành vi', 'Chuẩn đầu ra'], ['Cách tổ chức thảo luận nhóm 50 sinh viên', 'Soạn giảng']] },
  situation: { icon: 'MessagesSquare', items: [['Sinh viên nghỉ học 3 buổi liên tiếp không phép', 'Nghỉ học · QTKD K11A'], ['Mâu thuẫn trong nhóm làm bài tập lớn', 'Quan hệ nhóm · QTKD K11A'], ['Sinh viên sử dụng tài liệu trong giờ kiểm tra', 'Vi phạm · QTKD K11A'], ['Sinh viên xin rút bớt học phần sau hạn', 'Học vụ · QTKD K11A']] },
  regQ: { icon: 'Scale', items: [['Điều kiện để được đăng ký học vượt?', 'Quy chế đào tạo · Điều 12'], ['Thủ tục xin bảo lưu kết quả học tập', 'Học vụ · Điều 18'], ['Điểm rèn luyện bao nhiêu thì được xét học bổng?', 'Quy chế học bổng · Điều 5'], ['Cách tính điểm trung bình tích lũy', 'Quy chế đào tạo · Điều 22']] },
  doc: { icon: 'BookMarked', items: [['Giáo trình Kinh tế vi mô', 'N. V. Ngọc · 2023 · Sách · Tiếng Việt'], ['Microeconomics, 9th ed.', 'R. Pindyck · 2022 · Sách · English'], ['Bình đẳng giới trong thị trường lao động Việt Nam', 'Viện KHXH · 2024 · Bài báo · Tiếng Việt'], ['Thống kê ứng dụng trong khoa học xã hội', 'Đ. V. Hùng · 2021 · Giáo trình · Tiếng Việt'], ['Behavioral Economics: A Primer', 'R. Thaler · 2020 · Sách · English'], ['Gender and Development: A Practical Guide', 'J. Momsen · 2019 · Sách · English']] },
  openRes: { icon: 'Globe', items: [['MIT OpenCourseWare — Principles of Microeconomics', 'Bài giảng mở · Video + bài đọc'], ['OpenStax — Introduction to Sociology 3e', 'Giáo trình mở · PDF'], ['Khan Academy — Thống kê và xác suất', 'Video · 84 bài'], ['Bài giảng mở — Luật Dân sự cơ bản', 'Video · 12 bài'], ['Social Work Practice — Open University', 'Khóa học mở · 8 tuần']] },
  media: { icon: 'PlayCircle', items: [['Cung – cầu trong 10 phút', 'Video · 10 phút · Tiếng Việt'], ['Principles of Microeconomics — Lecture 4', 'Bài giảng mở · 48 phút · English'], ['Podcast: Kinh tế học đời thường — Tập 12', 'Âm thanh · 25 phút'], ['Mô phỏng tương tác: Thị trường cạnh tranh', 'Mô phỏng · HTML5'], ['Infographic: Độ co giãn của cầu', 'Hình ảnh · 1 trang']] },
  mooc: { icon: 'Globe', items: [['Microeconomics: The Power of Markets — Coursera', 'University of Pennsylvania · 5 tuần'], ['Data Analysis with Python — Coursera', 'IBM · 6 tuần'], ['Introduction to Gender Studies — edX', 'Universiteit Leiden · 6 tuần'], ['Excel Skills for Business — Coursera', 'Macquarie University · 6 tuần'], ['Kinh tế học nhập môn — Học viện mở', 'Học viện mở · 8 tuần']] },
  readTopic: { icon: 'BookOpen', items: [['Kinh tế học', 'Chủ đề đọc nhiều nhất'], ['Giới & Phát triển', 'Chủ đề quan tâm'], ['Thống kê – Dữ liệu', 'Chủ đề quan tâm'], ['Quản trị nhân lực', 'Chủ đề mới'], ['Đọc buổi tối 20h–23h', 'Thói quen đọc']] },
  query: { icon: 'Search', items: [['tác động của bình đẳng giới tới thị trường lao động', 'Hôm nay 09:12'], ['cách tính độ co giãn của cầu', 'Hôm qua 21:40'], ['gender pay gap Vietnam', '04/12/2026'], ['tài liệu ôn thi kinh tế vi mô', '02/12/2026']] },
  keyword: { icon: 'Tag', items: [['độ co giãn của cầu', 'Gợi ý liên quan'], ['thặng dư tiêu dùng', 'Gợi ý liên quan'], ['price elasticity of demand', 'Gợi ý liên quan · English'], ['giá cân bằng thị trường', 'Gợi ý liên quan'], ['cầu kém co giãn', 'Gợi ý liên quan']] },
  snippet: { icon: 'TextQuote', items: [['“Độ co giãn của cầu theo giá đo lường mức phản ứng của lượng cầu…”', 'Giáo trình Kinh tế vi mô · tr. 87'], ['“Khi |E| > 1, cầu co giãn; tổng doanh thu giảm khi giá tăng…”', 'Bài giảng Bài 4 · slide 12'], ['“Price elasticity of demand measures the responsiveness…”', 'Microeconomics, 9th ed. · p. 34'], ['“Hàng thiết yếu thường có cầu kém co giãn…”', 'Bài đọc Bài 4 · tr. 3']] },
  libQ: { icon: 'MessageCircleQuestion', items: [['Thư viện có giáo trình Kinh tế vi mô bản điện tử không?', 'Gửi 09:05 hôm nay'], ['Độ co giãn của cầu khác độ dốc đường cầu thế nào?', 'Gửi 21:40 hôm qua'], ['Làm sao gia hạn sách đã mượn?', 'Gửi 04/12/2026'], ['Có tài liệu tiếng Anh về gender pay gap không?', 'Gửi 02/12/2026']] },
  rating: { icon: 'Star', items: [['Câu trả lời: Độ co giãn của cầu khác độ dốc…', 'Gửi 21:52 hôm qua'], ['Câu trả lời: Gia hạn sách đã mượn', 'Gửi 04/12/2026'], ['Câu trả lời: Giáo trình Kinh tế vi mô bản điện tử', 'Gửi 03/12/2026']] },
  qaFail: { icon: 'CircleAlert', items: [['Thủ tục gia hạn mượn sách quá hạn?', 'Nguồn hiện tại: Sổ tay thư viện 2024'], ['Phí cấp lại thẻ thư viện là bao nhiêu?', 'Nguồn hiện tại: Quy định thư viện 2023'], ['Giờ mở cửa thư viện dịp lễ?', 'Nguồn hiện tại: Thông báo cũ'], ['Cách truy cập cơ sở dữ liệu ProQuest?', 'Nguồn hiện tại: Hướng dẫn 2022']] },
  kb: { icon: 'Database', items: [['Quy định sử dụng thư viện 2026', 'PDF · 18 trang'], ['Sổ tay sinh viên 2026–2027', 'PDF · 64 trang'], ['Hướng dẫn tra cứu cơ sở dữ liệu điện tử', 'PDF · 12 trang'], ['Câu hỏi thường gặp về mượn – trả', 'Trang web · 32 mục'], ['Danh mục giáo trình theo chương trình đào tạo', 'Bảng tính · 1.240 dòng']] },
  usage: { icon: 'BookMarked', items: [['Giáo trình Kinh tế vi mô', 'Sách · Tiếng Việt'], ['Microeconomics, 9th ed.', 'Sách · English'], ['Thống kê ứng dụng trong khoa học xã hội', 'Giáo trình · Tiếng Việt'], ['Bình đẳng giới trong thị trường lao động Việt Nam', 'Bài báo · Tiếng Việt'], ['Behavioral Economics: A Primer', 'Sách · English']] },
  pattern: { icon: 'Activity', items: [['Đọc tập trung trước kỳ thi 2 tuần', 'Mẫu hành vi theo mùa'], ['Đọc buổi tối 20h–23h', 'Mẫu hành vi theo giờ'], ['Mượn sách giấy sau khi đọc bản điện tử', 'Mẫu hành vi kết hợp'], ['Chỉ đọc tóm tắt, ít mở toàn văn', 'Mẫu hành vi đọc lướt']] },
  userGroup: { icon: 'Users', items: [['Nhóm đọc chuyên sâu', 'Đọc toàn văn, mượn đều đặn'], ['Nhóm đọc trước kỳ thi', 'Hoạt động tăng mạnh mùa thi'], ['Nhóm đọc tài liệu tiếng Anh', 'Ưu tiên tài liệu ngoại văn'], ['Nhóm ít hoạt động', 'Dưới 2 lượt truy cập/tháng']] },
  libKpi: { icon: 'Gauge', items: [['Lượt truy cập tài liệu số', 'Tháng 11/2026', '48.920'], ['Lượt mượn sách giấy', 'Tháng 11/2026', '6.315'], ['Người dùng hoạt động', 'Tháng 11/2026', '9.842'], ['Tỷ lệ tài liệu được sử dụng', 'Tháng 11/2026', '61%']] },
  recModel: { icon: 'Gauge', items: [['Độ chính xác top-10', 'Mô hình gợi ý v3.2', '78%'], ['Tỷ lệ mở gợi ý', 'Mô hình gợi ý v3.2', '34%'], ['Tỷ lệ mượn từ gợi ý', 'Mô hình gợi ý v3.2', '12%'], ['Độ phủ danh mục', 'Mô hình gợi ý v3.2', '57%']] },
  perf: { icon: 'Gauge', items: [['Thời gian phản hồi trung bình', '7 ngày gần nhất', '0,42 giây'], ['Thời gian phản hồi P95', '7 ngày gần nhất', '1,10 giây'], ['Truy vấn đồng thời cao nhất', 'Khung 20h–21h', '312'], ['Số tài liệu đã đánh chỉ mục', 'Lần gần nhất 03:00', '86.412']] },
  currChange: { icon: 'GitCompare', items: [['KTE101 — bổ sung chương Kinh tế học hành vi', 'Đề cương cập nhật 01/12/2026'], ['STA202 — thay giáo trình chính', 'Đề cương cập nhật 28/11/2026'], ['GEN201 — đổi tên thành Giới, Phát triển và Chính sách', 'Môn học cập nhật 25/11/2026'], ['HRM220 — thêm chuẩn đầu ra PLO8', 'Đề cương cập nhật 20/11/2026']] },
  courseFit: { icon: 'BookOpen', items: [['Kinh tế vi mô', 'KTE101 · 42 học liệu'], ['Thống kê ứng dụng', 'STA202 · 35 học liệu'], ['Quản trị nhân lực', 'HRM220 · 28 học liệu'], ['Giới và Phát triển', 'GEN201 · 31 học liệu'], ['Marketing căn bản', 'MKT110 · 26 học liệu']] },
  indicator: { icon: 'Gauge', items: [['Lượt mượn trung bình/tháng', 'Nhóm: Lưu thông', '6.120'], ['Tỷ lệ tài liệu được sử dụng', 'Nhóm: Hiệu quả kho', '61%'], ['Học liệu trên mỗi học phần', 'Nhóm: Bao phủ', '9,4'], ['Chi phí trên mỗi lượt sử dụng', 'Nhóm: Đầu tư', '18.500 đ']] },
  dataSource: { icon: 'Database', items: [['Hệ thống quản lý thư viện', 'Đồng bộ 02:00 hôm nay'], ['Cổng đào tạo', 'Đồng bộ 02:10 hôm nay'], ['Hệ thống học tập trực tuyến', 'Đồng bộ 02:20 hôm nay'], ['Kho tài liệu số', 'Đồng bộ 02:30 hôm nay'], ['Cổng khóa học mở', 'Đồng bộ 01/12/2026']] },
  template: { icon: 'LayoutTemplate', items: [['Báo cáo sử dụng tài nguyên hằng tháng', 'Mẫu định kỳ · 8 chỉ số'], ['Báo cáo phát triển nguồn học liệu theo kỳ', 'Mẫu định kỳ · 12 chỉ số'], ['Báo cáo hiệu quả đầu tư tài liệu theo năm', 'Mẫu định kỳ · 10 chỉ số'], ['Báo cáo nhanh lưu thông tài liệu', 'Mẫu tùy chỉnh · 5 chỉ số']] },
};

const pad = (n) => String(n).padStart(2, '0');
export const FORMATS = {
  pct: (r) => `${r.int(62, 97)}%`,
  pctLow: (r) => `${r.int(4, 38)}%`,
  num: (r) => r.int(18, 960).toLocaleString('vi-VN'),
  times: (r) => `${r.int(1, 9)} lần`,
  minutes: (r) => `${r.int(25, 140)} phút`,
  score10: (r) => (r.int(55, 97) / 10).toFixed(1).replace('.', ','),
  credits: (r) => `${r.int(14, 21)} tín chỉ`,
  time: (r) => `${pad(r.int(1, 5))}/12 · ${pad(r.int(7, 22))}:${pad(r.int(0, 59))}`,
  stars: (r) => `${r.int(3, 5)}/5 sao`,
  delta: (r) => `${r.next() > 0.3 ? '+' : '−'}${r.int(3, 42)}%`,
  rank: (_r, i) => `#${i + 1}`,
  fixed: (_r, _i, item) => item[2],
};

/** STT → cấu hình mẫu. */
export const UC_SAMPLE = {
  266: { k: 'course', m: ['Mức phù hợp', 'pct'] },
  267: { k: 'student', m: ['Khuyến nghị', 'credits'] },
  268: { k: 'elective', m: ['Mức phù hợp', 'pct'] },
  269: { k: 'student', m: ['Mức năng lực', ['Cơ bản', 'Trung bình', 'Khá', 'Nâng cao']] },
  270: { k: 'material', m: ['Trình độ', ['Cơ bản', 'Trung bình', 'Nâng cao']] },
  271: { k: 'example', m: ['Bài học', ['Đang hiển thị', 'Đã xem']] },
  '271a': { k: 'example', m: ['Trạng thái', ['Chờ duyệt', 'Chờ duyệt', 'Đã duyệt', 'Từ chối']] },
  272: { k: 'quiz', m: ['Trạng thái', ['Bản nháp', 'Đã xuất bản']] },
  273: { k: 'exam', m: ['Trạng thái', ['Chờ duyệt', 'Đã duyệt']] },
  274: { k: 'essayq', m: ['Độ khó', ['Vận dụng', 'Phân tích', 'Đánh giá']] },
  287: { k: 'code', m: ['Điểm', 'score10'] },
  291: { k: 'essay', m: ['Điểm AI đề xuất', 'score10'] },
  294: { k: 'student', m: ['Đã xem thực tế', 'pct'] },
  295: { k: 'chat', m: ['Thời gian', 'time'] },
  296: { k: 'chat', m: ['Thời gian', 'time'] },
  297: { k: 'method', m: ['Mức phù hợp', 'pct'] },
  298: { k: 'answer', m: ['Độ tin cậy', 'pct'] },
  299: { k: 'feedback', m: ['Lần làm bài', ['Lần 1', 'Lần 2', 'Lần 3']] },
  300: { k: 'error', m: ['Tần suất', 'times'] },
  301: { k: 'outline', m: ['Trạng thái', ['Bản nháp', 'Đã duyệt', 'Đã ban hành']] },
  302: { k: 'report', m: ['Trạng thái', ['Bản nháp', 'Chính thức', 'Đã gửi']] },
  306: { k: 'classKpi', m: ['Giá trị', 'fixed'] },
  307: { k: 'student', m: ['Lượt tham gia/tuần', 'num'] },
  308: { k: 'student', m: ['Trung bình/ngày', 'minutes'] },
  309: { k: 'student', m: ['Rời màn hình', 'times'] },
  310: { k: 'student', m: ['Mức cảnh báo', ['Nhẹ', 'Trung bình', 'Cao']] },
  311: { k: 'student', m: ['Xác suất hoàn thành', 'pct'] },
  312: { k: 'student', m: ['Mức nguy cơ', ['Cao', 'Trung bình', 'Thấp']] },
  313: { k: 'intervention', m: ['Mức phù hợp', 'pct'] },
  314: { k: 'skill', m: ['Mức đạt', 'pct'] },
  315: { k: 'skill', m: ['Ưu tiên cải thiện', ['Cao', 'Trung bình', 'Thấp']] },
  316: { k: 'material', m: ['Kỹ năng', ['Phân tích dữ liệu', 'Viết học thuật', 'Tư duy phản biện']] },
  317: { k: 'lecture', m: ['Trạng thái', ['Bản nháp', 'Đã xuất bản']] },
  318: { k: 'question', m: ['Trạng thái', ['Chờ duyệt', 'Đã duyệt']] },
  319: { k: 'comment', m: ['Trạng thái', ['Gợi ý mới', 'Đã gửi']] },
  320: { k: 'essay', m: ['Tỷ lệ trùng lặp', 'pctLow'] },
  321: { k: 'student', m: ['Chuyên cần', 'pct'] },
  322: { k: 'student', m: ['Loại cảnh báo', ['Nguy cơ rớt môn', 'Nghỉ học nhiều', 'Gặp khó khăn']] },
  323: { k: 'student', m: ['Kế hoạch hỗ trợ', ['Gợi ý mới', 'Đang thực hiện', 'Hoàn thành']] },
  324: { k: 'classReport', m: ['Trạng thái', ['Bản nháp', 'Đã duyệt', 'Đã gửi']] },
  325: { k: 'gvChat', m: ['Thời gian', 'time'] },
  326: { k: 'situation', m: ['Trạng thái', ['Đang xử lý', 'Đã xử lý']] },
  327: { k: 'regQ', m: ['Trạng thái', ['Đã trả lời', 'Đã chuyển tiếp']] },
  328: { k: 'advKpi', m: ['Giá trị', 'fixed'] },
  329: { k: 'classTrend', m: ['Xu hướng điểm', 'fixed'] },
  330: { k: 'sumReport', m: ['Trạng thái', ['Bản nháp', 'Đã duyệt', 'Đã gửi']] },
  331: { k: 'material', m: ['Mức phù hợp', 'pct'] },
  332: { k: 'student', m: ['Lộ trình', ['Đề xuất', 'Đã duyệt']] },
  333: { k: 'activity', m: ['Mức phù hợp', 'pct'] },
  355: { k: 'doc', m: ['Mức phù hợp', 'pct'] },
  356: { k: 'doc', m: ['Giai đoạn', ['Tuần 1–4', 'Tuần 5–8', 'Tuần 9–12']] },
  357: { k: 'doc', m: ['Mức phù hợp', 'pct'] },
  358: { k: 'recModel', m: ['Giá trị', 'fixed'] },
  361: { k: 'openRes', m: ['Điểm phù hợp', 'pct'] },
  362: { k: 'media', m: ['Mức phù hợp', 'pct'] },
  363: { k: 'mooc', m: ['Mức phù hợp', 'pct'] },
  367: { k: 'readTopic', m: ['Tỷ trọng', 'pct'] },
  368: { k: 'doc', m: ['Mức phù hợp', 'pct'] },
  369: { k: 'usage', m: ['Lượt quan tâm', 'num'] },
  370: { k: 'recModel', m: ['Giá trị', 'fixed'] },
  371: { k: 'query', m: ['Kết quả', 'num'] },
  372: { k: 'doc', m: ['Độ liên quan', 'pct'] },
  373: { k: 'doc', m: ['Ngôn ngữ gốc', ['Tiếng Việt', 'English']] },
  374: { k: 'doc', m: ['Điểm liên quan', 'pct'] },
  375: { k: 'keyword', m: ['Lượt tìm', 'num'] },
  376: { k: 'doc', m: ['Chương', ['Chương 3', 'Chương 4', 'Chương 5']] },
  377: { k: 'perf', m: ['Giá trị', 'fixed'] },
  378: { k: 'libQ', m: ['Trạng thái', ['Đã trả lời', 'Đang xử lý']] },
  379: { k: 'libQ', m: ['Chủ đề nhận diện', ['Mượn – trả', 'Kinh tế học', 'Tài liệu số']] },
  380: { k: 'snippet', m: ['Độ liên quan', 'pct'] },
  381: { k: 'libQ', m: ['Nguồn trích dẫn', ['2 nguồn', '3 nguồn', '4 nguồn']] },
  382: { k: 'rating', m: ['Đánh giá', 'stars'] },
  383: { k: 'qaFail', m: ['Lượt chưa đạt', 'num'] },
  384: { k: 'kb', m: ['Nhãn', ['Quy định', 'Hướng dẫn', 'Danh mục']] },
  385: { k: 'usage', m: ['Lượt xem', 'num'] },
  386: { k: 'pattern', m: ['Tỷ lệ người dùng', 'pct'] },
  387: { k: 'usage', m: ['Thay đổi', 'delta'] },
  388: { k: 'userGroup', m: ['Thành viên', 'num'] },
  389: { k: 'libKpi', m: ['Giá trị', 'fixed'] },
  390: { k: 'doc', m: ['Chủ đề', ['Kinh tế học', 'Thống kê', 'Giới & Phát triển']] },
  391: { k: 'doc', m: ['Điểm phù hợp', 'pct'] },
  392: { k: 'doc', m: ['Hạng', 'rank'] },
  393: { k: 'currChange', m: ['Trạng thái', ['Chờ đánh giá lại', 'Đã đánh giá lại']] },
  394: { k: 'courseFit', m: ['Tỷ lệ phù hợp', 'pct'] },
  395: { k: 'indicator', m: ['Giá trị', 'fixed'] },
  396: { k: 'dataSource', m: ['Bản ghi', 'num'] },
  397: { k: 'template', m: ['Kỳ báo cáo', ['Tháng', 'Học kỳ', 'Năm']] },
  398: { k: 'template', m: ['Cập nhật', 'time'] },
};

const TONE_BY_LABEL = [
  [/đã duyệt|đã xuất bản|đã ban hành|chính thức|hoàn thành|đã xử lý|đã trả lời|đã gửi|đã đánh giá lại|thấp|nhẹ/i, 'mint'],
  [/chờ|bản nháp|đang|gợi ý mới|đề xuất|trung bình/i, 'sun'],
  [/từ chối|cao|nguy cơ|nghỉ học|khó khăn/i, 'brand'],
];
export function toneOf(label) {
  const hit = TONE_BY_LABEL.find(([re]) => re.test(label));
  return hit ? hit[1] : 'ink';
}

/** Danh sách hàng mẫu cho một use case: [{title, sub, value, badge, person}] */
export function sampleRows(uc, n = 5, salt = '') {
  const spec = UC_SAMPLE[uc.stt] || { k: 'doc', m: ['Mức phù hợp', 'pct'] };
  const kind = KINDS[spec.k];
  const r = rng(`${uc.stt}|${salt}`);
  const [, fmt] = spec.m;
  return T(kind.items).slice(0, n).map((item, i) => {
    const badge = Array.isArray(fmt);
    const value = badge ? fmt[(i + r.int(0, 2)) % fmt.length] : FORMATS[fmt](r, i, item);
    return { title: item[0], sub: item[1], value, badge, person: !!kind.person, icon: kind.icon };
  });
}

export function sampleSpec(uc) {
  const spec = UC_SAMPLE[uc.stt] || { k: 'doc', m: ['Mức phù hợp', 'pct'] };
  return { ...spec, kind: KINDS[spec.k], label: spec.m[0] };
}
