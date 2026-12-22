/** 5 tài khoản đăng nhập — mỗi vai trò một tài khoản. Khoá `key` khớp trường `role` trong usecases.json. */
export const ROLES = [
  { key: 'sv', label: 'Sinh viên', name: 'Nguyễn Ngọc Anh', unit: 'Lớp QTKD K11A · MSSV 2511 0428', initials: 'NA', icon: 'GraduationCap' },
  { key: 'gv', label: 'Giảng viên', name: 'TS. Nguyễn Thu Hằng', unit: 'Khoa Kinh tế · Bộ môn Kinh tế học', initials: 'TH', icon: 'Presentation' },
  { key: 'cv', label: 'Cố vấn học tập', name: 'ThS. Lê Minh Châu', unit: 'Cố vấn lớp QTKD K11A', initials: 'MC', icon: 'Users' },
  { key: 'tt', label: 'Thủ thư', name: 'Phạm Thu Trang', unit: 'Trung tâm Thông tin – Thư viện', initials: 'TT', icon: 'Library' },
  { key: 'qt', label: 'Quản trị viên', name: 'Hoàng Đức Minh', unit: 'Phòng Quản trị hệ thống', initials: 'ĐM', icon: 'ShieldCheck' },
];

export const ROLE = Object.fromEntries(ROLES.map((r) => [r.key, r]));
