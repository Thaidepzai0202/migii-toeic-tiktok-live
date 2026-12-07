#!/usr/bin/env node
// 10 phương án MÀN CẢM ƠN cuối phiên (#outro): 5 bản cho bộ Bầu trời, 5 bản cho bộ Đại dương (người dùng yêu cầu 07/12/2026: "vẽ 5 bản khác nhau
// mỗi giao diện để tôi chọn").
//
//   node design/src/man_ket_10.js        → design/out/man-ket-10.html (mở thẳng bằng trình duyệt; phải nằm trong design/out/ vì ảnh trỏ tới public/)
//
// Mỗi bản: design/src/man_ket/<t1…t5 | b1…b5>.js trả về { name, note, css, html }. Bản nào cũng đủ thông tin màn cảm ơn đang có: lời cảm ơn,
// "Phiên live hôm nay đến đây là hết rồi", 3 người điểm cao nhất hôm nay, người tặng quà, số câu / người chơi / lượt đúng, giờ hẹn phiên sau, mời ôn từ
// trong app + follow kênh. Nền là lớp nền động thật của bộ giao diện (skins/*.js). Ô "Hiện tại" là ảnh chụp game thật
// (design/out/man-ket/hien-tai-<troi|bien>.png, có thì hiện). Người dùng chốt bản nào thì port vào renderOutro (public/index.html) + skins/.
const fs = require('fs');
const path = require('path');
const K = require('./man_ket/chung');
const THEMES = { troi: require('../../skins/troi'), bien: require('../../skins/bien') };

const SETS = [['troi', 'Bầu trời', ['t1', 't2', 't3', 't4', 't5']], ['bien', 'Đại dương', ['b1', 'b2', 'b3', 'b4', 'b5']]];
// Trang mở từ ổ đĩa: hình dùng làm mask (tượng Nữ thần Tự do) phải nhúng thẳng, file rời bị chặn.
const LIB_DATA = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(K.ROOT, 'public', 'img', 'nen', 'tuong-tu-do.svg')).toString('base64');
const nhung = (css) => css.split('img/nen/tuong-tu-do.svg').join(LIB_DATA);
const SITE = {
  troi: '.site{box-shadow:0 10px 30px rgba(13,60,120,.18)}.site .nm b{color:#1565c0}.site .live{color:#1565c0;background:#d4e8fd}',
  bien: '.site{box-shadow:0 10px 30px rgba(3,50,54,.35)}.site .nm b{color:#1c7a6c}.site .live{color:#1c7a6c;background:#e3f4f0}',
};
const FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;600;700;800;900&family=Dancing+Script:wght@600;700&display=swap" rel="stylesheet">';
const doc = (th, v) => `<!doctype html><html lang="vi"><head><meta charset="utf-8"><base href="../../public/">${FONTS}<style>${K.FONT}${K.BASE}${nhung(THEMES[th].bgCss)}${SITE[th]}${v.css}</style></head><body><div class="f" id="k">${THEMES[th].bg(v.bg || '')}${K.site()}${v.html}</div><script>${K.COUNT}</script></body></html>`;

const CELLS = [];
for (const [th, thName, ids] of SETS) {
  const cur = path.join(K.ROOT, 'design', 'out', 'man-ket', `hien-tai-${th}.png`);
  if (fs.existsSync(cur)) CELLS.push({ id: `${th}-0`, th, thName, n: 'Hiện tại', name: 'Màn cảm ơn đang dùng', note: 'Ảnh chụp game thật với bộ ' + thName + ', để so.', img: 'data:image/png;base64,' + fs.readFileSync(cur).toString('base64') });
  ids.forEach((id, i) => {
    const f = path.join(__dirname, 'man_ket', `${id}.js`);
    if (!fs.existsSync(f)) return;
    const v = require(f);
    CELLS.push({ id, th, thName, n: String(i + 1), name: v.name, note: v.note, doc: doc(th, v) });
  });
}

const S = 0.3, BW = Math.round(1080 * S), BH = Math.round(1920 * S);
const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Màn cảm ơn · 10 phương án</title>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>
html{background:#eef4f2}
body{margin:0;font-family:"Avenir Next","Be Vietnam Pro",-apple-system,"Segoe UI",sans-serif;color:#10201e;padding:28px 28px 70px}
.h{max-width:2200px;margin:0 auto 18px}.h h2{font-size:28px;font-weight:700;margin:0}.h p{font-size:16px;color:#506762;margin:6px 0 0;line-height:1.55}
.h label{font-size:15px;color:#3b524e;cursor:pointer;user-select:none}
.sec{max-width:2200px;margin:26px auto 8px;font-size:24px;font-weight:800;display:flex;align-items:center;gap:12px}
.sec i{width:16px;height:16px;border-radius:50%;display:block}
.grid{display:grid;grid-template-columns:repeat(auto-fill,${BW}px);gap:30px 22px;justify-content:center;max-width:2200px;margin:0 auto}
.cell{cursor:pointer}
.cap{font-size:18px;font-weight:700;margin-bottom:4px;display:flex;align-items:center}.cap span{flex:none;display:inline-grid;place-items:center;min-width:30px;height:30px;padding:0 9px;border-radius:15px;background:#1c7a6c;color:#fff;margin-right:8px;font-size:15px}
.cell.cur .cap span{background:#7a8d89}
.note{font-size:13.5px;color:#506762;line-height:1.4;height:76px;margin-bottom:8px;overflow:hidden}
.box{width:${BW}px;height:${BH}px;border-radius:14px;overflow:hidden;box-shadow:0 6px 24px rgba(16,32,30,.14);position:relative;background:#dfe9e6}
.box iframe,#lbStage iframe{width:1080px;height:1920px;border:0;display:block;transform-origin:0 0;pointer-events:none}
.box iframe{transform:scale(${S})}
.box img{width:100%;height:100%;display:block}
.cell:hover .box{box-shadow:0 0 0 4px #48bcaa,0 6px 24px rgba(16,32,30,.14)}
.safez{position:absolute;left:0;right:0;z-index:3;pointer-events:none;display:none;background:repeating-linear-gradient(45deg,rgba(229,72,77,.34) 0 8px,rgba(229,72,77,.16) 8px 16px)}
.safez.t{top:0;height:7.8125%}.safez.b{bottom:0;height:16.667%}
body.safe .safez{display:block}
#lb{position:fixed;inset:0;background:#0e1614;z-index:1000;display:none;flex-direction:column}
#lb.on{display:flex}
#lb .bar{height:60px;flex:none;display:flex;align-items:center;gap:14px;color:#cfe3de;font-size:16px;padding:0 20px}
#lb .bar b{color:#fff;font-size:18px}#lb .bar .sp{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#lb button{font:inherit;font-weight:600;color:#8fe6d6;background:#1b2a27;border:0;border-radius:10px;padding:9px 16px;cursor:pointer}#lb button:hover{background:#243a35}
#lbStage{flex:1;display:flex;justify-content:center;overflow:hidden;padding-bottom:12px}
#lbStage .box{box-shadow:none;border-radius:18px}
</style></head><body>
<div class="h"><h2>Màn cảm ơn cuối phiên: 5 phương án cho mỗi giao diện</h2>
<p>Mỗi khung là màn live 1080×1920 thu nhỏ, hiệu ứng chạy thật trên nền động của bộ giao diện. Ô đầu mỗi hàng là màn đang dùng (ảnh chụp game thật) để so.
<b>Bấm vào một khung để xem cỡ lớn</b> (← → chuyển bản, R chạy lại hiệu ứng vào màn, Esc đóng). Dữ liệu là mẫu.<br>
<label><input type="checkbox" id="safe"> Tô vùng bị che trên TikTok (mép trên: thanh tên kênh · phía dưới: khung bình luận)</label></p></div>
${SETS.map(([th, thName]) => `<div class="sec"><i style="background:${th === 'troi' ? '#3d9df2' : '#1f9a8d'}"></i>${thName}</div><div class="grid">${CELLS.map((c, i) => c.th !== th ? '' : `<div class="cell${c.img ? ' cur' : ''}" data-i="${i}"><div class="cap"><span>${c.n}</span>${K.esc(c.name)}</div><div class="note">${K.esc(c.note)}</div><div class="box" data-i="${i}">${c.img ? `<img src="${c.img}" alt="">` : ''}<div class="safez t"></div><div class="safez b"></div></div></div>`).join('')}</div>`).join('')}
<div id="lb"><div class="bar"><button id="lbPrev">← trước</button><div class="sp"><b id="lbName"></b> <span id="lbNote"></span></div><button id="lbRe">↻ Chạy lại</button><button id="lbNext">sau →</button><button id="lbClose">Đóng (Esc)</button></div><div id="lbStage"></div></div>
<script type="application/json" id="data">${JSON.stringify(CELLS.map((c) => ({ id: c.id, th: c.thName, n: c.n, name: c.name, note: c.note, doc: c.doc || null, img: c.img ? true : false }))).replace(/</g, '\\u003c')}</script>
<script>
const C = JSON.parse(document.getElementById('data').textContent);
document.getElementById('safe').onchange = (e) => document.body.classList.toggle('safe', e.target.checked);
const frame = (i) => { const f = document.createElement('iframe'); f.setAttribute('scrolling', 'no'); f.srcdoc = C[i].doc; return f; };
// khung chỉ dựng khi vào tầm nhìn, ra khỏi thì gỡ (mỗi khung là một trang đầy hiệu ứng)
let paused = false;
const boxes = [...document.querySelectorAll('.grid .box')].filter((b) => C[+b.dataset.i].doc);
const io = new IntersectionObserver((es) => es.forEach((e) => { const b = e.target, f = b.querySelector('iframe'); if (e.isIntersecting && !paused) { if (!f) b.prepend(frame(+b.dataset.i)); } else if (f) f.remove(); }), { rootMargin: '200px' });
boxes.forEach((b) => io.observe(b));
const lb = document.getElementById('lb'), stage = document.getElementById('lbStage');
let cur = -1;
function fit() { const b = stage.querySelector('.box'); if (!b) return; const s = Math.min((stage.clientHeight - 10) / 1920, (stage.clientWidth - 40) / 1080); b.style.width = 1080 * s + 'px'; b.style.height = 1920 * s + 'px'; const f = b.querySelector('iframe'); if (f) f.style.transform = 'scale(' + s + ')'; }
function open(i) {
  cur = (i + C.length) % C.length; paused = true; boxes.forEach((b) => b.querySelector('iframe')?.remove());
  const c = C[cur];
  stage.innerHTML = '<div class="box">' + (c.img ? document.querySelector('.box[data-i="' + cur + '"] img').outerHTML : '') + '<div class="safez t"></div><div class="safez b"></div></div>';
  if (c.doc) stage.querySelector('.box').prepend(frame(cur));
  document.getElementById('lbName').textContent = c.th + ' · ' + (c.img ? 'Hiện tại' : c.n + '. ' + c.name); document.getElementById('lbNote').textContent = c.note;
  lb.classList.add('on'); fit(); history.replaceState(null, '', '#' + c.id);
}
function close() { if (cur < 0) return; cur = -1; lb.classList.remove('on'); stage.innerHTML = ''; paused = false; history.replaceState(null, '', '#'); boxes.forEach((b) => { io.unobserve(b); io.observe(b); }); }
document.querySelectorAll('.cell').forEach((c) => c.onclick = () => open(+c.dataset.i));
document.getElementById('lbPrev').onclick = () => open(cur - 1);
document.getElementById('lbNext').onclick = () => open(cur + 1);
document.getElementById('lbRe').onclick = () => open(cur);
document.getElementById('lbClose').onclick = close;
addEventListener('resize', () => cur >= 0 && fit());
addEventListener('keydown', (e) => { if (cur < 0) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') open(cur - 1); if (e.key === 'ArrowRight') open(cur + 1); if (e.key === 'r' || e.key === 'R') open(cur); });
if (location.hash.slice(1)) { const i = C.findIndex((c) => c.id === location.hash.slice(1)); if (i >= 0) open(i); }
</script></body></html>`;

const out = path.join(K.ROOT, 'design', 'out', 'man-ket-10.html');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log(`Đã ghi ${path.relative(K.ROOT, out)} (${CELLS.filter((c) => c.doc).length} bản, ${(html.length / 1024 / 1024).toFixed(1)} MB)`);
