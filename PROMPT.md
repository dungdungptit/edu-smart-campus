# Prompt bàn giao cho Claude Code — Dựng lại giao diện "EduSmart Campus"

## 1. Bối cảnh dự án

Đây là một phần việc trong dự án **dự toán phần mềm** cho Học viện Phụ nữ Việt Nam (HVPN): xây dựng danh mục các trường hợp sử dụng (use case) ứng dụng AI trong phần mềm quản lý đào tạo, chia theo 3 phân hệ:

- **PM2.5** — Hệ thống hỗ trợ học tập cho sinh viên (31 use case)
- **PM2.6** — Hệ thống hỗ trợ giảng viên / cố vấn học tập (17 use case)
- **PM2.7** — Hệ thống thư viện số / quản lý học liệu (39 use case)

Tổng cộng: **87 trường hợp sử dụng**, gộp vào **26 nhóm chức năng**.

Mục tiêu của bước hiện tại: dựng một **giao diện minh hoạ (mockup) trông như ứng dụng thật** để trình bày toàn bộ danh mục này một cách trực quan, dễ duyệt — phục vụ thuyết trình/duyệt nội bộ trước khi code sản phẩm thật. Nay cần nhờ Claude Code dựng lại bản này **chuẩn chỉnh và đẹp hơn** bằng code thật (framework/component hoá), thay vì 1 file HTML tĩnh như bản demo ban đầu.

## 2. Các link liên quan

- **Google Sheet dữ liệu gốc** — "Chi tiết 83 trường hợp sử dụng AI - PM HVPN" (đã mở rộng lên 87 dòng):
  `https://docs.google.com/spreadsheets/d/1yQMPsUTX2E-EWwccAIu0cFQTx8tARfCAWuDFu_X45Fg/edit`
  - Tab tính: `Trang tính1`
  - Cột: `STT, Mã PM, Nhóm chức năng, Tên trường hợp sử dụng, Note, Dự kiến thực hiện, Giao dịch, Số giao dịch, Mô tả`

- **Mockup giao diện hiện tại** (bản demo cần làm lại đẹp hơn) — "EduSmart Campus":
  `https://claude.ai/artifact/1s8esPYyhTz5Ztcg1WFcJk`
  - Là 1 file HTML/CSS/JS thuần, không framework, dữ liệu nhúng sẵn dạng JSON trong thẻ `<script type="application/json">`.
  - File tham khảo đính kèm: `current_mockup.html`

- **Dữ liệu đã trích xuất, có cấu trúc sẵn** (dùng để code lại, khỏi phải đọc lại Google Sheet):
  - File đính kèm: `data.json` — mảng 26 nhóm, mỗi nhóm có `name` và `usecases: [{name, overview, trans: [...]}]` (87 use case, mỗi use case có danh sách giao dịch dạng chuỗi).

## 3. Các yêu cầu nội dung/văn phong đã thống nhất (PHẢI giữ nguyên)

1. **Văn phong cột "Dự kiến thực hiện"** (nếu có hiển thị lại trường này ở đâu): ngắn gọn, xúc tích, **không hứa chắc chắn, không dùng từ "ngay"**. Các mẫu câu đã dùng: "Làm được.", "Làm được với...", "Làm được nếu...", "Có thể làm được.", "Cần dữ liệu/gán nhãn...", "Cần thêm dữ liệu/thí điểm...".
2. **Giao dịch** của mỗi use case là một **danh sách** các thao tác cụ thể (3-6 thao tác/use case) — khi hiển thị lên UI, mỗi giao dịch nên là **một thành phần giao diện thật** (nút hành động, hàng danh sách có icon, chip bộ lọc...), không phải một dòng text mô tả suông.

## 4. Yêu cầu giao diện (PHẢI giữ nguyên tinh thần, có thể nâng cấp kỹ thuật)

- **Tuyệt đối không hiển thị**:
  - Nhãn độ khó (Dễ / Trung bình / Khó) hay bất kỳ màu sắc/badge nào thể hiện độ khó.
  - Mã phân hệ `PM2.5 / PM2.6 / PM2.7`.
  - Chữ "mockup", "demo", hoặc bất kỳ từ ngữ nào gợi ý đây là bản dựng thử/catalog tính năng — giao diện phải trông như **một ứng dụng thật đang vận hành**, không phải tài liệu catalog.
- **Cấu trúc điều hướng bắt buộc**: `Nhóm chức năng` (điều hướng cấp 1, sidebar) → `Tên trường hợp sử dụng` (các khối/tính năng trong nhóm) → `Giao dịch` (hiển thị như control UI thật bên trong từng tính năng).
- **Độ chi tiết**: hiển thị **đầy đủ** toàn bộ 26 nhóm, 87 tính năng và toàn bộ giao dịch của từng tính năng — không được rút gọn/ẩn bớt để "cho gọn".
- **Ngôn ngữ**: toàn bộ giao diện bằng tiếng Việt.
- **Phong cách hình ảnh**: trang trọng, thanh lịch, phù hợp một tổ chức giáo dục (không phải phong cách startup/SaaS sặc sỡ). Bản demo gần nhất đã áp dụng:
  - Tông màu đỏ mận/maroon (`#7a1530`) + vàng gold (`#b8922f`) trên nền kem ấm (`#f7f4ee`), thay cho tông xanh indigo ban đầu.
  - Font serif (Georgia) cho tiêu đề trang/tên module, giữ sans-serif cho nội dung để dễ đọc.
  - Một dải màu vàng mảnh (gold strip) chạy ngang đầu trang, logo dạng huy hiệu tròn viền vàng.
  - Thẻ tính năng có viền trái màu vàng, bo góc vừa phải (không bo tròn quá mềm kiểu consumer app).
  - **Tên thương hiệu hiển thị trong UI giữ nguyên là "EduSmart Campus"** — đây là tên gọi minh hoạ, không đổi thành tên học viện thật trong bản demo này.

## 5. Việc cần Claude Code làm

Dựng lại giao diện này bằng code thật, chuẩn chỉnh và đẹp hơn bản demo HTML tĩnh hiện tại. Gợi ý cụ thể:

1. **Chọn stack**: Next.js/React + Tailwind (khuyến nghị) hoặc stack bạn đang dùng cho dự án — miễn có component hoá, dễ bảo trì, dễ mở rộng thêm nhóm/use case sau này.
2. **Tách dữ liệu khỏi code**: đọc `data.json` thay vì nhúng cứng JSON trong HTML như bản demo.
3. **Tách phần phân loại giao dịch → icon/kiểu UI** (hiện bản demo dùng chuỗi if/else theo tiền tố động từ tiếng Việt như "Xem", "Thêm", "Sửa", "Duyệt", "Xuất"...) thành một file cấu hình/mapping riêng, dễ chỉnh sửa và mở rộng thêm từ khoá.
4. **Cải tiến UX** so với bản demo:
   - Thêm trạng thái loading/empty state khi chuyển nhóm.
   - Breadcrumb rõ ràng hơn, có thể thêm trang "Tổng quan" hiển thị số liệu toàn hệ thống (26 nhóm / 87 tính năng / tổng số giao dịch).
   - Responsive tốt hơn trên mobile: bản demo hiện **ẩn hẳn sidebar** dưới 900px — nên thay bằng menu dạng drawer/hamburger thay vì ẩn mất điều hướng.
   - Animation/transition mượt hơn khi mở/đóng từng khối tính năng.
5. **Giữ nguyên toàn bộ nội dung** (tên nhóm, tên use case, danh sách giao dịch, mô tả) lấy từ `data.json` — không tự ý rút gọn hay diễn giải lại nội dung tiếng Việt.

## 6. File đính kèm trong gói bàn giao này

- `data.json` — dữ liệu có cấu trúc, 26 nhóm × 87 use case, dùng trực tiếp để code lại.
- `current_mockup.html` — bản demo HTML/CSS/JS hiện tại, để tham khảo cấu trúc/logic phân loại giao dịch và bảng màu đã chọn.
