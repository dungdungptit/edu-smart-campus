// Tạo danh sách chụp ảnh cho từng use case (1 ảnh / dòng bảng dự toán).
// Dùng: node scripts/uc-jobs.mjs <jobs.json>   rồi   node scripts/capture.mjs http://localhost:5173 <thư mục ảnh> <jobs.json>
// Mỗi ảnh: trang use case, đăng nhập đúng vai trò, mở sẵn thao tác tiêu biểu (nút đầu tiên) ở trạng thái đã thực hiện.
import { readFileSync, writeFileSync } from 'node:fs';
import { classifyAction } from '../src/config/transactionTypes.js';

const groups = JSON.parse(readFileSync(new URL('../src/data/usecases.json', import.meta.url), 'utf8'));
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').split('-').slice(0, 8).join('-');

const jobs = [];
groups.forEach((g, gi) => g.usecases.forEach((u, fi) => {
  const ti = Math.max(0, u.tx.findIndex((t) => !classifyAction(t.action).view));
  jobs.push({
    name: `${u.stt}_${slug(u.name)}`,
    stt: u.stt,
    hash: `#/${u.role}/g/${gi}/f/${fi}/t/${ti}/kq`,
    width: 1440, height: 900, fit: true, format: 'jpeg', wait: 1500,
  });
}));
writeFileSync(process.argv[2], JSON.stringify(jobs, null, 1));
console.log(`${jobs.length} ảnh`);
