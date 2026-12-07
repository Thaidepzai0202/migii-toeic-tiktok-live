#!/usr/bin/env node
// 10 phương án CHUYỂN CẢNH CÓ APP Migii TOEIC (người dùng yêu cầu 07/12/2026): mỗi lần đổi màn, lúc lớp chuyển cảnh che kín thì hiện app để mời tải,
// nhẹ nhàng. 5 bản cho Bầu trời (mây), 5 bản cho Đại dương (bong bóng).
//
//   node design/src/man_chuyen/chup.js     → chụp nền: màn chờ + màn hỏi thật của từng bộ (design/out/man-chuyen/*.png), chạy một lần
//   node design/src/man_chuyen_10.js       → design/out/man-chuyen-10.html
//
// Mỗi khung: hai ảnh màn thật làm nền + lớp chuyển cảnh thật của bộ giao diện (skins/*.js trCss, trHtml) có chèn khối app của bản đó, chạy lặp
// (đổi qua lại hai màn đúng lúc che kín). Ô "Hiện tại" là chuyển cảnh đang dùng, không có app, để so nhịp.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const K = require('./man_ket/chung'); // FONT, esc
const THEMES = { troi: require('../../skins/troi'), bien: require('../../skins/bien') };
const SETS = [['troi', 'Bầu trời', ['t1', 't2', 't3', 't4', 't5']], ['bien', 'Đại dương', ['b1', 'b2', 'b3', 'b4', 'b5']]];
const FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;600;700;800;900&family=Dancing+Script:wght@700&display=swap" rel="stylesheet">';
const BASE = `*{box-sizing:border-box;margin:0;padding:0}html,body{margin:0;overflow:hidden;background:#000}
.f{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:"Avenir Next","Be Vietnam Pro",-apple-system,"Segoe UI",sans-serif;color:#10201e;line-height:1.25}
.f i,.f em{font-style:normal}
.nen{position:absolute;inset:0;width:1080px;height:1920px;display:block}.nen.b{opacity:0}.alt .nen.a{opacity:0}.alt .nen.b{opacity:1}`;
const LOOP = (T, S) => `const L = document.querySelector('.skintr'); const run = () => { L.classList.remove('go'); void L.offsetWidth; L.classList.add('go');
  setTimeout(() => document.body.classList.toggle('alt'), ${Math.round(S * 1000)}); setTimeout(() => L.classList.remove('go'), ${Math.round(T * 1000)}); };
setTimeout(run, 700); setInterval(run, ${Math.round(T * 1000) + 1800});`;
const doc = (th, v) => {
  const T = THEMES[th], tr = T.trHtml(), i = tr.lastIndexOf('</div>');
  return `<!doctype html><html lang="vi"><head><meta charset="utf-8"><base href="../../public/">${FONTS}<style>${K.FONT}${BASE}${T.trCss}${v.css || ''}</style></head>
<body><div class="f"><img class="nen a" src="../design/out/man-chuyen/${th}-cho.png" alt=""><img class="nen b" src="../design/out/man-chuyen/${th}-hoi.png" alt="">${tr.slice(0, i)}${v.html || ''}</div></div><script>${LOOP(v.total, v.swap)}</script></body></html>`;
};

const CELLS = [];
for (const [th, thName, ids] of SETS) {
  CELLS.push({ id: `${th}-0`, th, thName, n: 'Hiện tại', name: 'Chuyển cảnh đang dùng', note: `Chưa có app. Che kín chỉ khoảng 0,7 giây, tổng ${THEMES[th].tr.total / 1000} giây.`, doc: doc(th, { total: THEMES[th].tr.total / 1000, swap: THEMES[th].tr.swap / 1000 }), cur: true });
  ids.forEach((id, k) => {
    const f = path.join(__dirname, 'man_chuyen', `${id}.js`);
    if (!fs.existsSync(f)) return;
    const v = require(f);
    CELLS.push({ id, th, thName, n: String(k + 1), name: v.name, note: `${v.note} Tổng ${String(v.total).replace('.', ',')} giây.`, doc: doc(th, v) });
  });
}

const S = 0.3, BW = Math.round(1080 * S), BH = Math.round(1920 * S);
const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Chuyển cảnh có app · 10 phương án</title>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;600;700;800&display=swap" rel="stylesheet">
<style>
html{background:#eef4f2}
body{margin:0;font-family:"Avenir Next","Be Vietnam Pro",-apple-system,"Segoe UI",sans-serif;color:#10201e;padding:28px 28px 70px}
.h{max-width:2200px;margin:0 auto 18px}.h h2{font-size:28px;font-weight:700;margin:0}.h p{font-size:16px;color:#506762;margin:6px 0 0;line-height:1.55}
.sec{max-width:2200px;margin:26px auto 8px;font-size:24px;font-weight:800;display:flex;align-items:center;gap:12px}.sec i{width:16px;height:16px;border-radius:50%;display:block}
.grid{display:grid;grid-template-columns:repeat(auto-fill,${BW}px);gap:30px 22px;justify-content:center;max-width:2200px;margin:0 auto}
.cell{cursor:pointer}
.cap{font-size:18px;font-weight:700;margin-bottom:4px;display:flex;align-items:center}.cap span{flex:none;display:inline-grid;place-items:center;min-width:30px;height:30px;padding:0 9px;border-radius:15px;background:#1c7a6c;color:#fff;margin-right:8px;font-size:15px}
.cell.cur .cap span{background:#7a8d89}
.note{font-size:13.5px;color:#506762;line-height:1.4;height:96px;margin-bottom:8px;overflow:hidden}
.box{width:${BW}px;height:${BH}px;border-radius:14px;overflow:hidden;box-shadow:0 6px 24px rgba(16,32,30,.14);position:relative;background:#dfe9e6}
.box iframe,#lbStage iframe{width:1080px;height:1920px;border:0;display:block;transform-origin:0 0;pointer-events:none}
.box iframe{transform:scale(${S})}
.cell:hover .box{box-shadow:0 0 0 4px #48bcaa,0 6px 24px rgba(16,32,30,.14)}
#lb{position:fixed;inset:0;background:#0e1614;z-index:1000;display:none;flex-direction:column}#lb.on{display:flex}
#lb .bar{height:60px;flex:none;display:flex;align-items:center;gap:14px;color:#cfe3de;font-size:16px;padding:0 20px}
#lb .bar b{color:#fff;font-size:18px}#lb .bar .sp{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#lb button{font:inherit;font-weight:600;color:#8fe6d6;background:#1b2a27;border:0;border-radius:10px;padding:9px 16px;cursor:pointer}#lb button:hover{background:#243a35}
#lbStage{flex:1;display:flex;justify-content:center;overflow:hidden;padding-bottom:12px}#lbStage .box{box-shadow:none;border-radius:18px}
</style></head><body>
<div class="h"><h2>Chuyển cảnh có app Migii TOEIC: 5 phương án cho mỗi giao diện</h2>
<p>Mỗi khung chạy lặp đúng chuyển cảnh của game, đổi qua lại giữa màn chờ và màn câu hỏi thật. Lúc lớp mây / bong bóng che kín thì app hiện ra mời tải.
Ô đầu mỗi hàng là chuyển cảnh đang dùng (chưa có app) để so. Các bản mới dài hơn khoảng 1 giây để kịp đọc tên app.
<b>Bấm vào một khung để xem cỡ lớn</b> (← → chuyển bản, Esc đóng).</p></div>
${SETS.map(([th, thName]) => `<div class="sec"><i style="background:${th === 'troi' ? '#3d9df2' : '#1f9a8d'}"></i>${thName}</div><div class="grid">${CELLS.map((c, i) => c.th !== th ? '' : `<div class="cell${c.cur ? ' cur' : ''}" data-i="${i}"><div class="cap"><span>${c.n}</span>${K.esc(c.name)}</div><div class="note">${K.esc(c.note)}</div><div class="box" data-i="${i}"></div></div>`).join('')}</div>`).join('')}
<div id="lb"><div class="bar"><button id="lbPrev">← trước</button><div class="sp"><b id="lbName"></b> <span id="lbNote"></span></div><button id="lbNext">sau →</button><button id="lbClose">Đóng (Esc)</button></div><div id="lbStage"></div></div>
<script type="application/json" id="data">${JSON.stringify(CELLS.map((c) => ({ id: c.id, th: c.thName, n: c.n, name: c.name, note: c.note, doc: c.doc, cur: !!c.cur }))).replace(/</g, '\\u003c')}</script>
<script>
const C = JSON.parse(document.getElementById('data').textContent);
const frame = (i) => { const f = document.createElement('iframe'); f.setAttribute('scrolling', 'no'); f.srcdoc = C[i].doc; return f; };
let paused = false;
const boxes = [...document.querySelectorAll('.grid .box')];
const io = new IntersectionObserver((es) => es.forEach((e) => { const b = e.target, f = b.querySelector('iframe'); if (e.isIntersecting && !paused) { if (!f) b.appendChild(frame(+b.dataset.i)); } else if (f) f.remove(); }), { rootMargin: '200px' });
boxes.forEach((b) => io.observe(b));
const lb = document.getElementById('lb'), stage = document.getElementById('lbStage');
let cur = -1;
function fit() { const b = stage.querySelector('.box'); if (!b) return; const s = Math.min((stage.clientHeight - 10) / 1920, (stage.clientWidth - 40) / 1080); b.style.width = 1080 * s + 'px'; b.style.height = 1920 * s + 'px'; b.querySelector('iframe').style.transform = 'scale(' + s + ')'; }
function open(i) { cur = (i + C.length) % C.length; paused = true; boxes.forEach((b) => b.querySelector('iframe')?.remove()); stage.innerHTML = '<div class="box"></div>'; stage.firstChild.appendChild(frame(cur));
  const c = C[cur]; document.getElementById('lbName').textContent = c.th + ' · ' + (c.cur ? 'Hiện tại' : c.n + '. ' + c.name); document.getElementById('lbNote').textContent = c.note; lb.classList.add('on'); fit(); history.replaceState(null, '', '#' + c.id); }
function close() { if (cur < 0) return; cur = -1; lb.classList.remove('on'); stage.innerHTML = ''; paused = false; history.replaceState(null, '', '#'); boxes.forEach((b) => { io.unobserve(b); io.observe(b); }); }
document.querySelectorAll('.cell').forEach((c) => c.onclick = () => open(+c.dataset.i));
document.getElementById('lbPrev').onclick = () => open(cur - 1);
document.getElementById('lbNext').onclick = () => open(cur + 1);
document.getElementById('lbClose').onclick = close;
addEventListener('resize', () => cur >= 0 && fit());
addEventListener('keydown', (e) => { if (cur < 0) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') open(cur - 1); if (e.key === 'ArrowRight') open(cur + 1); });
if (location.hash.slice(1)) { const i = C.findIndex((c) => c.id === location.hash.slice(1)); if (i >= 0) open(i); }
</script></body></html>`;
const out = path.join(ROOT, 'design', 'out', 'man-chuyen-10.html');
fs.writeFileSync(out, html);
console.log(`Đã ghi ${path.relative(ROOT, out)} (${CELLS.filter((c) => !c.cur).length} bản, ${(html.length / 1024 / 1024).toFixed(1)} MB)`);
