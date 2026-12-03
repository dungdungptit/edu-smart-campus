# EduSmart Campus

Trang web: https://edu-smart-campus.vercel.app — mỗi lần push lên nhánh `main`, Vercel tự build và deploy.

Giao diện nền tảng học tập & thư viện số (React + Vite + Tailwind CSS v4), dựng từ `data.json` (26 nhóm, 87 tính năng, 375 thao tác).

## Chạy

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # xuất bản tĩnh vào dist/
```

## Cấu trúc

- `src/config/transactionTypes.js` — quy tắc phân loại thao tác → kiểu màn hình/icon (sửa từ khoá tại đây)
- `src/lib/mockData.js` — sinh dữ liệu minh hoạ ổn định theo ngữ cảnh
- `src/components/screens/Screens.jsx` — 22 màn thao tác chi tiết (danh sách, báo cáo, duyệt, xuất file, hỏi đáp…)
- `src/components/Pages.jsx` — Trang chủ, trang dịch vụ, panel thao tác
- `scripts/capture.mjs` — chụp màn hình hàng loạt qua Edge/Chrome headless

Đường dẫn trực tiếp: `#/g/<nhóm>/f/<tính năng>/t/<thao tác>` (đánh số từ 0).
