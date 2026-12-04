// Sinh <bài>.data.js cho trang: nội dung <bài>.json + tên file tiếng của từng bước (tiếng Việt .m4a, tiếng Anh .mp3).
//   node gia-su/thu-chua-bai/dung/0-data.js <tên bài> [thư mục con trong am/, mặc định không có]
// Bài mới nên để tiếng trong thư mục con riêng (am/<tên bài>/) để không đè file của bài khác.
const fs = require('fs');
const path = require('path');
const GOC = path.join(__dirname, '..');
const [ten, con = ''] = process.argv.slice(2);
if (!ten) { console.error('Thiếu tên bài'); process.exit(1); }
const bai = JSON.parse(fs.readFileSync(path.join(GOC, `${ten}.json`), 'utf8'));
let thieu = 0;
bai.buoc.forEach((b, i) => {
  b.file = path.posix.join(con, `${String(i).padStart(2, '0')}.${b.l === 'en' ? 'mp3' : 'm4a'}`);
  if (!fs.existsSync(path.join(GOC, 'am', b.file))) { thieu++; console.warn(`⚠️  chưa có tiếng: am/${b.file} (${b.t})`); }
});
fs.writeFileSync(path.join(GOC, `${ten}.data.js`), `// File sinh ra từ ${ten}.json bằng dung/0-data.js: đừng sửa tay.\nwindow.BAI = ${JSON.stringify(bai, null, 1)};\n`);
console.log(`${ten}.data.js: ${bai.buoc.length} bước${thieu ? `, thiếu ${thieu} file tiếng` : ''}`);
