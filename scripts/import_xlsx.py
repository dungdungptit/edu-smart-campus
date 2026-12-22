"""Đọc sheet "1.UC" của file dự toán (xlsx) → src/data/usecases.json.

Dùng: python scripts/import_xlsx.py <duong_dan_file.xlsx>

Chỉ lấy các dòng phần AI (Mã PM = PM2.5 / PM2.6 / PM2.7). Mỗi dòng cột G có dạng
"- <Vai trò> thực hiện <thao tác>. Hệ thống <kết quả>." → tách thành {action, result}.
"""
import json
import re
import sys
from pathlib import Path

import openpyxl

ROLE_KEYS = {
    'Sinh viên': 'sv',
    'Giảng viên': 'gv',
    'Cố vấn học tập': 'cv',
    'Thủ thư': 'tt',
    'Quản trị viên': 'qt',
}
LINE = re.compile(r'^-\s*(.+?) thực hiện (.+?)\.\s*Hệ thống (.+?)\.?\s*$')


def main(src: str) -> None:
    ws = openpyxl.load_workbook(src, read_only=True, data_only=True)['1.UC']
    groups = []
    for row in ws.iter_rows(min_row=5, values_only=True):
        stt, pm, group, name, _note, _plan, gd, _n, desc, *_ = row
        if pm not in ('PM2.5', 'PM2.6', 'PM2.7'):
            continue
        tx, roles = [], set()
        for line in str(gd).splitlines():
            if not line.strip():
                continue
            m = LINE.match(line.strip())
            if not m:
                raise SystemExit(f'Không tách được giao dịch (STT {stt}): {line}')
            roles.add(m.group(1))
            tx.append({'action': m.group(2), 'result': m.group(3)})
        if len(roles) != 1 or roles - ROLE_KEYS.keys():
            raise SystemExit(f'STT {stt}: cần đúng 1 vai trò hợp lệ, có {roles}')
        stt = str(stt).removesuffix('.0')
        if not groups or groups[-1]['name'] != group:
            groups.append({'name': group, 'usecases': []})
        groups[-1]['usecases'].append({
            'stt': stt,
            'name': name.strip(),
            'overview': (desc or '').strip(),
            'role': ROLE_KEYS[roles.pop()],
            'tx': tx,
        })
    out = Path(__file__).resolve().parent.parent / 'src' / 'data' / 'usecases.json'
    out.parent.mkdir(exist_ok=True)
    out.write_text(json.dumps(groups, ensure_ascii=False, indent=1), encoding='utf-8')
    n = sum(len(g['usecases']) for g in groups)
    print(f'{len(groups)} nhóm, {n} use case → {out}')


if __name__ == '__main__':
    main(sys.argv[1])
