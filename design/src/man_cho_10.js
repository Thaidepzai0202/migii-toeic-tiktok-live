#!/usr/bin/env node
// 10 phương án màn chờ trước khi vào game (#breakScr) để người dùng chọn (04/12/2026: "làm 10 bản khác nhau vào 1 file html, animation nhiều vào").
//
//   node design/src/man_cho_10.js            → design/out/man-cho-10.html (MỘT file, ảnh và font nhúng sẵn, mở thẳng bằng trình duyệt)
//   node design/src/man_cho_10.js 3 7        → chỉ dựng bản 3 và 7 (lúc sửa một bản cho nhanh), ra design/out/man-cho-10-thu.html
//
// Mỗi khung là màn live 1080×1920, nội dung nằm trong y 150–1600 (mép trên bị thanh tên kênh che, phía dưới bị khung bình luận che).
// Dữ liệu là mẫu (man_cho/chung.js), đúng các thông tin màn chờ đang có: tên game sắp chơi, đếm ngược, luật chơi, bảng vàng, thẻ tải app.
// Đồng hồ đếm ngược trên trang xem tự chạy 20 → 0 rồi lặp; 5 giây cuối khung có class "urgent". Không có câu ETS (người dùng đã bỏ).
// Người dùng chốt bản nào thì port bản đó vào public/index.html (renderBreak) + public/theme-light.css.
const fs = require('fs');
const path = require('path');
const C = require('./man_cho/chung');

const pick = process.argv.slice(2).map(Number).filter(Boolean);
const ALL = [...Array(10)].map((_, i) => i + 1).filter((n) => fs.existsSync(path.join(__dirname, 'man_cho', `v${String(n).padStart(2, '0')}.js`)))
  .filter((n) => !pick.length || pick.includes(n))
  .map((n) => ({ n, ...require(`./man_cho/v${String(n).padStart(2, '0')}.js`) }));

const S = 0.34, BW = Math.round(1080 * S), BH = Math.round(1920 * S);
const frame = (v) => `<div class="f" id="v${v.n}">${v.html}</div>`;
const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>10 phương án màn chờ · Migii TOEIC Live</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>${C.BASE}
${ALL.map((v) => v.css).join('\n')}
html{background:#eef4f2}
body{margin:0;font-family:"Avenir Next","Be Vietnam Pro",-apple-system,"Segoe UI",sans-serif;color:#10201e;padding:28px 28px 70px}
.h{max-width:1960px;margin:0 auto 24px}.h h2{font-size:28px;font-weight:700;margin:0}.h p{font-size:16px;color:#506762;margin:6px 0 0;line-height:1.55}
.h label{font-size:15px;color:#3b524e;cursor:pointer;user-select:none}
.grid{display:grid;grid-template-columns:repeat(auto-fill,${BW}px);gap:36px 26px;justify-content:center;max-width:1990px;margin:0 auto}
.cell{cursor:pointer}
.cap{font-size:19px;font-weight:700;margin-bottom:4px;display:flex;align-items:center}.cap span{flex:none;display:inline-grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#1c7a6c;color:#fff;margin-right:8px;font-size:17px}
.note{font-size:14px;color:#506762;line-height:1.4;height:80px;margin-bottom:10px;overflow:hidden}
.box{width:${BW}px;height:${BH}px;border-radius:14px;overflow:hidden;box-shadow:0 6px 24px rgba(16,32,30,.14);position:relative;background:#fff}
.box .f{transform:scale(${S});transform-origin:0 0;position:absolute;left:0;top:0}
.cell:hover .box{box-shadow:0 0 0 4px #48bcaa,0 6px 24px rgba(16,32,30,.14)}
.safez{position:absolute;left:0;right:0;z-index:99;pointer-events:none;display:none;background:repeating-linear-gradient(45deg,rgba(229,72,77,.30) 0 22px,rgba(229,72,77,.14) 22px 44px)}
.safez.t{top:0;height:150px}.safez.b{bottom:0;height:320px}
body.safe .safez{display:block}
#lb{position:fixed;inset:0;background:#0e1614;z-index:1000;display:none;flex-direction:column}
#lb.on{display:flex}
#lb .bar{height:60px;flex:none;display:flex;align-items:center;gap:18px;color:#cfe3de;font-size:16px;padding:0 20px}
#lb .bar b{color:#fff;font-size:18px}#lb .bar .sp{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#lb button{font:inherit;font-weight:600;color:#8fe6d6;background:#1b2a27;border:0;border-radius:10px;padding:9px 16px;cursor:pointer}#lb button:hover{background:#243a35}
#lbStage{flex:1;position:relative;overflow:hidden}
#lbStage .f{position:absolute;left:50%;top:0;transform-origin:0 0}
</style></head><body>
<div class="h"><h2>10 phương án màn chờ trước khi vào game</h2>
<p>Mỗi khung là màn live 1080×1920 thu nhỏ, hiệu ứng chạy thật. <b>Bấm vào một khung để xem cỡ lớn</b> (phím ← → chuyển bản, Esc để đóng).
Đồng hồ tự đếm 20 → 0 rồi lặp lại, 5 giây cuối màn chuyển sang trạng thái gấp. Dữ liệu là mẫu (game Word), đúng các thông tin màn chờ đang có.<br>
<label><input type="checkbox" id="safe"> Tô vùng bị che trên TikTok (mép trên: thanh tên kênh · phía dưới: khung bình luận)</label></p></div>
<div class="grid" id="grid">${ALL.map((v) => `<div class="cell" data-n="${v.n}"><div class="cap"><span>${v.n}</span>${C.esc(v.name)}</div><div class="note">${C.esc(v.note)}</div><div class="box">${frame(v)}</div></div>`).join('')}</div>
<div id="lb"><div class="bar"><button id="lbPrev">← trước</button><div class="sp"><b id="lbName"></b> <span id="lbNote"></span></div><button id="lbNext">sau →</button><button id="lbClose">Đóng (Esc)</button></div><div id="lbStage"></div></div>
<script>
const META = ${JSON.stringify(ALL.map((v) => ({ n: v.n, name: v.name, note: v.note })))};
const frames = [...document.querySelectorAll('.f')], cells = [...document.querySelectorAll('.cell')];
frames.forEach((f) => f.insertAdjacentHTML('beforeend', '<div class="safez t"></div><div class="safez b"></div>'));
document.getElementById('safe').onchange = (e) => document.body.classList.toggle('safe', e.target.checked);

// ---- xem cỡ lớn: chuyển chính khung đó vào lớp phủ (hiệu ứng xuất hiện chạy lại từ đầu), các khung khác tạm dừng cho nhẹ máy
const lb = document.getElementById('lb'), stage = document.getElementById('lbStage');
let cur = -1;
const fit = () => { const f = stage.querySelector('.f'); if (!f) return; const s = Math.min(stage.clientHeight / 1920, stage.clientWidth / 1080); f.style.transform = 'scale(' + s + ')'; f.style.marginLeft = (-540 * s) + 'px'; };
function close() { if (cur < 0) return; const f = stage.querySelector('.f'); f.style.transform = ''; f.style.marginLeft = ''; cells[cur].querySelector('.box').appendChild(f); cur = -1; lb.classList.remove('on'); vis(); }
function open(i) { close(); cur = (i + cells.length) % cells.length; const f = cells[cur].querySelector('.f'); stage.appendChild(f); lb.classList.add('on'); document.getElementById('lbName').textContent = META[cur].n + ' · ' + META[cur].name; document.getElementById('lbNote').textContent = META[cur].note; fit(); vis(); }
cells.forEach((c, i) => c.onclick = () => open(i));
document.getElementById('lbPrev').onclick = () => open(cur - 1);
document.getElementById('lbNext').onclick = () => open(cur + 1);
document.getElementById('lbClose').onclick = close;
addEventListener('resize', fit);
addEventListener('keydown', (e) => { if (cur < 0) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') open(cur - 1); if (e.key === 'ArrowRight') open(cur + 1); });
if (location.hash.slice(1)) { const i = META.findIndex((m) => String(m.n) === location.hash.slice(1)); if (i >= 0) open(i); }

// ---- khung ngoài tầm nhìn thì dừng hiệu ứng
const seen = new Set();
const io = new IntersectionObserver((es) => { es.forEach((e) => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); vis(); }, { rootMargin: '80px' });
cells.forEach((c) => io.observe(c.querySelector('.box')));
function vis() { cells.forEach((c, i) => { const f = frames[i]; f.classList.toggle('off', cur >= 0 ? i !== cur : !seen.has(c.querySelector('.box'))); }); }

// ---- đồng hồ mẫu: 20 → 0, giữ 2,5 giây rồi lặp. Đặt trên khung: --p (0 → 1 liên tục), --n (giây còn lại), class urgent (≤ 5 giây), go (hết giờ), beat (nháy mỗi giây)
const T = ${C.D.giay}, HOLD = 2.5, t0 = performance.now();
let last = null;
(function tick() {
  const e = ((performance.now() - t0) / 1000) % (T + HOLD), left = Math.max(0, Math.ceil(T - e)), go = left <= 0, p = Math.min(1, e / T).toFixed(4);
  const sec = left !== last; last = left;
  frames.forEach((f) => {
    if (f.classList.contains('off') && !sec) return;
    f.style.setProperty('--p', p);
    if (!sec) return;
    f.style.setProperty('--n', left);
    f.classList.toggle('urgent', !go && left <= 5); f.classList.toggle('go', go);
    // data-digit="0|1": chỉ hiện một chữ số (đồng hồ lật từng số); số nào đổi thì có class "chg" để chạy hiệu ứng lật
    f.querySelectorAll('[data-cd]').forEach((el) => {
      let t = go && el.dataset.go ? el.dataset.go : String(left).padStart(+el.dataset.pad || 1, '0');
      if (el.dataset.digit != null) t = String(left).padStart(2, '0')[+el.dataset.digit];
      if (el.textContent === t) return;
      el.textContent = t; el.classList.remove('chg'); void el.offsetWidth; el.classList.add('chg');
    });
    if (f.classList.contains('off')) return;
    f.classList.remove('beat'); void f.offsetWidth; f.classList.add('beat');
  });
  requestAnimationFrame(tick);
})();
</script></body></html>`;

const out = path.join(C.ROOT, 'design', 'out', pick.length ? 'man-cho-10-thu.html' : 'man-cho-10.html');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log(`Đã ghi ${path.relative(C.ROOT, out)} (${ALL.length} bản, ${(html.length / 1024 / 1024).toFixed(1)} MB)`);
