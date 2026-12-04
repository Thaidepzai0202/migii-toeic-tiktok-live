// Sổ các từ đã dùng trong video đố từ vựng, để bài mới không lặp lại từ cũ.
//   node gia-su/thu-chua-bai/dung/8-tu-da-dung.js            quét mọi quiz-*.json → ghi lại tu-da-dung.json, báo từ trùng giữa các bài
//   node gia-su/thu-chua-bai/dung/8-tu-da-dung.js <từ>...    hỏi nhanh: từ này (Việt hoặc Anh) đã dùng ở bài nào chưa
// Phần máy ghi (ghi đè mỗi lần chạy): "tu", "gay_nham" của từng bài và mục "tat_ca".
// Phần người ghi (giữ nguyên): "trang_thai", "ngay_dang", "link" của từng bài; "tranh_them", "giong_doc_meo", "de_danh".
const fs = require('fs');
const path = require('path');
const GOC = path.join(__dirname, '..');
const SO = path.join(GOC, 'tu-da-dung.json');
const cu = fs.existsSync(SO) ? JSON.parse(fs.readFileSync(SO, 'utf8')) : {};
const chuan = (s) => s.trim().toLowerCase().normalize('NFC');

const video = {};
const noi = new Map(); // từ (đã chuẩn hoá) → [bài]
const ghi = (tu, bai) => { const k = chuan(tu); noi.set(k, [...(noi.get(k) || []), bai]); };
for (const f of fs.readdirSync(GOC).filter((f) => /^quiz-.*\.json$/.test(f)).sort()) {
  const ten = f.replace(/\.json$/, '');
  const cau = JSON.parse(fs.readFileSync(path.join(GOC, f), 'utf8')).buoc.filter((b) => b.q).map((b) => b.q);
  const tu = {}, gayNham = [];
  for (const q of cau) {
    tu[q.vi] = q.pa[q.dung]; ghi(q.vi, ten);
    q.pa.forEach((p, k) => { ghi(p, ten); if (k !== q.dung) gayNham.push(p); });
  }
  const c = (cu.video || {})[ten] || {};
  video[ten] = { trang_thai: c.trang_thai || 'chưa đăng', ...(c.ngay_dang ? { ngay_dang: c.ngay_dang } : {}), ...(c.link ? { link: c.link } : {}), tu, gay_nham: gayNham };
}

const hoi = process.argv.slice(2);
if (hoi.length) {
  for (const t of hoi) {
    const o = noi.get(chuan(t)), tranh = (cu.tranh_them || []).filter((m) => m.tu.map(chuan).includes(chuan(t)));
    console.log(`${t}: ${o ? `ĐÃ DÙNG ở ${o.join(', ')}` : 'chưa dùng'}${tranh.length ? `; nằm trong danh sách tránh (${tranh[0].ly_do})` : ''}`);
  }
  process.exit(0);
}

const tatCa = { vi: [], en_dap_an: [], en_gay_nham: [] };
for (const v of Object.values(video)) { tatCa.vi.push(...Object.keys(v.tu)); tatCa.en_dap_an.push(...Object.values(v.tu)); tatCa.en_gay_nham.push(...v.gay_nham); }
for (const k of Object.keys(tatCa)) tatCa[k] = [...new Set(tatCa[k])].sort((a, b) => a.localeCompare(b, 'vi'));
fs.writeFileSync(SO, JSON.stringify({
  ghi_chu: 'Sổ từ đã dùng trong video đố từ vựng. Chạy lại: node gia-su/thu-chua-bai/dung/8-tu-da-dung.js (mục "tu", "gay_nham", "tat_ca" do máy ghi; các mục còn lại sửa tay).',
  video,
  tat_ca: tatCa,
  tranh_them: cu.tranh_them || [],
  giong_doc_meo: cu.giong_doc_meo || { ghi_chu: '', tu: [] },
  de_danh: cu.de_danh || { ghi_chu: '', tu: {} },
}, null, 2) + '\n');

const trung = [...noi].filter(([, o]) => o.length > 1);
console.log(`tu-da-dung.json: ${Object.keys(video).length} bài, ${tatCa.vi.length} từ tiếng Việt, ${tatCa.en_dap_an.length + tatCa.en_gay_nham.length} từ tiếng Anh`);
if (trung.length) { console.log('⚠️  Từ trùng giữa các bài:'); trung.forEach(([t, o]) => console.log(`   ${t}: ${o.join(', ')}`)); process.exitCode = 1; }
else console.log('Không có từ nào trùng giữa các bài.');
