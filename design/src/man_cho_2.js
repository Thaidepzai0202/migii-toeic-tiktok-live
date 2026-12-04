#!/usr/bin/env node
// So sánh trực tiếp 2 phong cách người dùng chọn từ 10 bản màn chờ (04/12/2026): BẦU TRỜI và ĐẠI DƯƠNG.
// Mỗi phong cách gồm màn chờ + màn chơi (lúc đang hỏi) của từng game kênh dưới 450, đặt cạnh nhau từng cặp.
//
//   node design/src/man_cho/chup.js     → chụp DOM màn chơi thật của 13 game vào design/out/man-choi/ (chạy một lần, hoặc khi game đổi giao diện)
//   node design/src/man_cho_2.js        → design/out/man-cho-2.html
//
// Màn chơi KHÔNG vẽ tay: lấy DOM + CSS thật của game (public/index.html, public/theme-light.css) rồi khoác phong cách lên bằng
//   1) đổi bảng màu (map / rgb của phong cách), 2) lớp nền động chèn vào đầu #stage (.skinbg), 3) vài luật CSS phủ (thẻ câu hỏi, bảng điểm).
// Nhờ vậy bản nào được chốt thì chuyển sang game gần như nguyên xi (xem design/src/README.md).
// Ảnh của game giữ đường dẫn tương đối tới public/ (thẻ <base>), nên file kết quả phải nằm trong design/out/ của repo, không gửi rời được.
const fs = require('fs');
const path = require('path');
const C = require('./man_cho/chung');
const THEMES = [require('./man_cho/s-troi'), require('./man_cho/s-bien')];

const GAMES = [['word', 'Word'], ['emoji', 'Đoán emoji'], ['irrfill', 'Chia động từ'], ['scramble', 'Ghép chữ'], ['startend', 'Start or End'], ['flag', 'Đoán quốc kỳ'], ['irrfind', 'Tìm bất quy tắc'],
  ['bricky', 'Bricky'], ['haitu', 'Hái từ'], ['listenmean', 'Nghe – nghĩa'], ['oneletter', 'Thêm bớt 1 chữ'], ['hunt', 'Săn từ'], ['chain', 'Thế chữ']];
const SNAP = path.join(C.ROOT, 'design', 'out', 'man-choi');
const snaps = GAMES.map(([id, name]) => { const f = path.join(SNAP, id + '.json'); return fs.existsSync(f) ? { id, name, ...JSON.parse(fs.readFileSync(f, 'utf8')) } : null; }).filter(Boolean);
// Màn VỀ ĐÍCH (giao diện lửa #stage.fire) của từng game: chup.js --fire
const fires = GAMES.map(([id, name]) => { const f = path.join(SNAP, id + '-fire.json'); return fs.existsSync(f) ? { id: id + '-fire', name: name + ' · về đích', fire: 1, ...JSON.parse(fs.readFileSync(f, 'utf8')) } : null; }).filter(Boolean);
if (!snaps.length) { console.error('Chưa có ảnh chụp màn chơi: chạy  node design/src/man_cho/chup.js  trước.'); process.exit(1); }

const attrs = (o, extra = '') => Object.entries(o).map(([k, v]) => `${k}="${C.esc(v)}"`).join(' ') + extra;
// Đổi màu dùng chung với game thật (skin.js): recolor = bảng màu chung, recolorFire = riêng giao diện lửa của màn về đích.
const { recolor, recolorFire } = require('../../skin');
const THEME_LIGHT =fs.readFileSync(path.join(C.ROOT, 'public', 'theme-light.css'), 'utf8');
const BASE_TAG = '<base href="../../public/">';
// Trang này mở thẳng từ ổ đĩa (file://): trình duyệt chặn hình dùng làm mask nếu là file ngoài, nên hình tượng Nữ thần Tự do phải nhúng thẳng vào CSS.
// (Game thật chạy qua http nên dùng đường dẫn img/nen/tuong-tu-do.svg bình thường.)
const LIB_DATA = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(C.ROOT, 'public', 'img', 'nen', 'tuong-tu-do.svg')).toString('base64');
const nhung = (css) => css.split('img/nen/tuong-tu-do.svg').join(LIB_DATA);
const head = (t) => { const h = recolor(snaps[0].head.replace(/<link rel="stylesheet" href="theme-light\.css">/, () => `<style>${THEME_LIGHT}</style>`), t); return BASE_TAG + (t.fireRgb ? recolorFire(h, t.fireRgb) : h) + `<style>${nhung(t.bgCss + t.css + (t.trCss || ''))}</style>`; };

// Đồng hồ của màn chơi: ảnh chụp là DOM tĩnh, cho thanh giờ + số giây chạy tiếp rồi lặp để thấy nhịp thật.
const TICK = `<script>(()=>{const b=document.getElementById('bar'),s=document.getElementById('secs');if(!b||!s)return;const n0=parseInt(s.textContent),w0=parseFloat((b.style.transform.match(/[\\d.]+/)||[0])[0]);if(!(n0>0)||!(w0>0))return;const T=Math.max(n0,Math.round(n0/w0));let n=n0;b.style.transition='transform 1s linear';setInterval(()=>{n=n<=0?T:n-1;s.textContent=n;b.style.transform='scaleX('+(n/T)+')';s.classList.toggle('hot',n<=5&&n>0);},1000)})()<\/script>`;
// Đồng hồ của màn chờ: 20 → 0, giữ 2,5 giây rồi lặp. Đặt trên #cho: --p (0 → 1), --n, class urgent (≤ 5 giây), go (hết giờ), beat (mỗi giây).
const CLOCK = `<script>(()=>{const f=document.getElementById('cho'),T=${C.D.giay},HOLD=2.5,t0=performance.now();let last=null;(function tick(){const e=((performance.now()-t0)/1000)%(T+HOLD),left=Math.max(0,Math.ceil(T-e)),go=left<=0;f.style.setProperty('--p',Math.min(1,e/T).toFixed(4));if(left!==last){last=left;f.style.setProperty('--n',left);f.classList.toggle('urgent',!go&&left<=5);f.classList.toggle('go',go);f.querySelectorAll('[data-cd]').forEach((el)=>{const t=go&&el.dataset.go?el.dataset.go:String(left);if(el.textContent===t)return;el.textContent=t;el.classList.remove('chg');void el.offsetWidth;el.classList.add('chg');});f.classList.remove('beat');void f.offsetWidth;f.classList.add('beat');}requestAnimationFrame(tick);})()})()<\/script>`;
const FONT = '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;600;700;800&display=swap" rel="stylesheet">';

const DATA = {
  themes: THEMES.map((t) => ({ id: t.id, name: t.name, note: t.note })),
  head: Object.fromEntries(THEMES.map((t) => [t.id, head(t)])),
  bg: Object.fromEntries(THEMES.map((t) => [t.id, t.bg()])),
  cho: Object.fromEntries(THEMES.map((t) => [t.id, `<!doctype html><html lang="vi"><head><meta charset="utf-8">${BASE_TAG}${FONT}<style>${C.BASE}html,body{margin:0;overflow:hidden}${nhung(t.bgCss + t.cho.css)}</style></head><body><div class="f" id="cho">${t.cho.html}</div>${CLOCK}</body></html>`])),
  scr: [...snaps, ...fires].map((s) => ({ id: s.id, name: s.name, fire: s.fire || 0, html: attrs(s.html), body: attrs(s.bodyAttr), inner: s.body.replace(/<div class="confetti"[^>]*><\/div>/g, '') })),
  tick: TICK,
  // Chuyển cảnh: lớp phủ chạy trong một khung trong suốt đặt chồng lên hai khung nội dung (màn cũ / màn mới), xem phần "chuyển cảnh" ở script dưới
  tr: Object.fromEntries(THEMES.map((t) => [t.id, { ...t.tr, doc: `<!doctype html><html><head><meta charset="utf-8">${BASE_TAG}<style>html,body{margin:0;background:transparent;overflow:hidden}#stage{position:relative;width:1080px;height:1920px;overflow:hidden}${t.trCss}</style></head><body><div id="stage">${t.trHtml()}</div></body></html>` }])),
};

const VIDS = THEMES.map((t) => { const f = path.join(SNAP, `ve-dich-${t.id}.mp4`); return fs.existsSync(f) ? { name: t.name, src: 'data:video/mp4;base64,' + fs.readFileSync(f).toString('base64') } : null; }).filter(Boolean);
const S = 0.34, BW = Math.round(1080 * S), BH = Math.round(1920 * S);
const html = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Bầu trời hay Đại dương · Migii TOEIC Live</title>
<style>
html{background:#eef4f2}
body{margin:0;font-family:"Avenir Next","Be Vietnam Pro",-apple-system,"Segoe UI",sans-serif;color:#10201e;padding:28px 28px 70px}
.h{max-width:1700px;margin:0 auto 22px}.h h2{font-size:28px;font-weight:700;margin:0}.h p{font-size:16px;color:#506762;margin:6px 0 0;line-height:1.55}
.h label{font-size:15px;color:#3b524e;cursor:pointer;user-select:none}
.lg{display:flex;gap:26px;flex-wrap:wrap;margin-top:12px}.lg div{flex:1;min-width:320px;font-size:15px;line-height:1.45;color:#3b524e;background:#fff;border-radius:14px;padding:12px 16px}.lg b{display:block;font-size:17px;color:#10201e}
.grid{display:grid;grid-template-columns:repeat(auto-fill,${BW * 2 + 14}px);gap:34px 40px;justify-content:center;max-width:1700px;margin:0 auto}
.pair{cursor:pointer}
.trw{max-width:1700px;margin:0 auto 26px;background:#fff;border-radius:18px;padding:18px 22px 22px}.trw h3{margin:0;font-size:22px}.trw p{margin:4px 0 14px;font-size:15px;color:#506762;line-height:1.5}
.trw .two{justify-content:center;gap:40px}.trw .col{width:454px}.trw .box{width:454px;height:806px}.trw .box iframe{position:absolute;left:0;top:0;transform:scale(.42)}.trw .box iframe.ov{background:transparent;z-index:2}
.trw button{font:inherit;font-weight:700;color:#fff;background:#1c7a6c;border:0;border-radius:10px;padding:8px 16px;cursor:pointer;margin-left:10px}
.sec{grid-column:1/-1;margin:14px 0 -8px;font-size:24px;font-weight:700;padding-top:14px;border-top:2px solid #cfdcd8}.sec small{display:block;font-size:15px;font-weight:500;color:#506762;margin-top:4px;line-height:1.5}
.cap{font-size:19px;font-weight:700;margin-bottom:8px;display:flex;align-items:center}.cap span{flex:none;display:inline-grid;place-items:center;min-width:32px;height:32px;padding:0 8px;border-radius:16px;background:#1c7a6c;color:#fff;margin-right:8px;font-size:15px}
.two{display:flex;gap:14px}
.col{width:${BW}px}.col small{display:block;font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#506762;margin-bottom:5px}
.box{width:${BW}px;height:${BH}px;border-radius:14px;overflow:hidden;box-shadow:0 6px 24px rgba(16,32,30,.14);position:relative;background:#dfe9e6}
.box iframe,#lb iframe{width:1080px;height:1920px;border:0;display:block;transform-origin:0 0;pointer-events:none;background:#fff}
.box iframe{transform:scale(${S})}
.pair:hover .box{box-shadow:0 0 0 4px #48bcaa,0 6px 24px rgba(16,32,30,.14)}
.safez{position:absolute;left:0;right:0;z-index:3;pointer-events:none;display:none;background:repeating-linear-gradient(45deg,rgba(229,72,77,.34) 0 8px,rgba(229,72,77,.16) 8px 16px)}
.safez.t{top:0;height:7.8125%}.safez.b{bottom:0;height:16.667%}
body.safe .safez{display:block}
#lb{position:fixed;inset:0;background:#0e1614;z-index:1000;display:none;flex-direction:column}
#lb.on{display:flex}
#lb .bar{height:60px;flex:none;display:flex;align-items:center;gap:18px;color:#cfe3de;font-size:16px;padding:0 20px}
#lb .bar b{color:#fff;font-size:18px}#lb .bar .sp{flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#lb button{font:inherit;font-weight:600;color:#8fe6d6;background:#1b2a27;border:0;border-radius:10px;padding:9px 16px;cursor:pointer}#lb button:hover{background:#243a35}
#lbStage{flex:1;display:flex;justify-content:center;gap:28px;overflow:hidden;padding-bottom:12px}
#lbStage .col{width:auto}#lbStage .col small{color:#8fe6d6;text-align:center;font-size:14px;margin-bottom:6px}
#lbStage .box{border-radius:18px;box-shadow:none}
</style></head><body>
<div class="h"><h2>Bầu trời hay Đại dương: màn chờ và màn chơi của từng game</h2>
<p>Mỗi ô là một màn, bên trái <b>Bầu trời</b>, bên phải <b>Đại dương</b>, hiệu ứng chạy thật. <b>Bấm vào một ô để xem hai bản cỡ lớn cạnh nhau</b> (phím ← → chuyển màn, Esc để đóng).
Màn chơi lấy đúng bố cục game đang chạy (dữ liệu của người xem ảo), chỉ thay nền, màu và thẻ; đồng hồ tự chạy rồi lặp.<br>
<a href="#ve-dich" style="color:#1c7a6c;font-weight:700">↓ Xem màn về đích (màn đỏ)</a> &nbsp;·&nbsp; <label><input type="checkbox" id="safe"> Tô vùng bị che trên TikTok (mép trên: thanh tên kênh · phía dưới: khung bình luận)</label></p>
<div class="lg">${THEMES.map((t) => `<div><b>${C.esc(t.name)}</b>${C.esc(t.note)}</div>`).join('')}</div></div>
<div class="trw" id="chuyen-canh"><h3>Hiệu ứng chuyển cảnh <button id="trGo">▶ Chạy lại</button></h3><p><b>Bầu trời:</b> Ninja cưỡi mây bay vào giữa, nhiều đám mây khác nhau từ bốn phía ùa vào che hết phía sau, Ninja bay đi rồi mây tản ra. <b>Đại dương:</b> Ninja đội mũ thợ lặn đi ngang qua, bong bóng kính từ dưới thổi lên nhiều dần, khối nước sủi bọt dâng lên che kín màn rồi chuyển màn. Ninja là ảnh động. Tự chạy lặp lại, đổi qua lại giữa màn chờ và màn chơi.</p><div class="two" id="trTwo"></div></div>
${VIDS.length ? `<div class="trw" id="vao-ve-dich"><h3>Vào màn về đích</h3><p>Quay từ game thật: câu cuối của lượt bắt đầu thì màn chuyển "VỀ ĐÍCH" chạy khoảng 6,5 giây (gấp đôi chuyển cảnh thường), rồi hiện màn chơi về đích. <b>Bầu trời:</b> mây ùa vào rồi đen lại, ngả xanh thành mây giông, mưa, chớp và tia sét, chữ VỀ ĐÍCH hiện trong ánh chớp. <b>Đại dương:</b> núi lửa trồi lên từ đáy biển rồi phun trào (cột dung nham, đá lửa văng, khói tro), dung nham dâng che kín màn, chữ VỀ ĐÍCH nổi trên dung nham rồi dung nham rút xuống. Đồng hồ câu về đích đứng thêm cho tới hết màn chuyển.</p><div class="two">${VIDS.map((v) => `<div class="col"><small>${v.name}</small><div class="box"><video src="${v.src}" autoplay muted loop playsinline style="width:100%;height:100%;display:block"></video></div></div>`).join('')}</div></div>` : ''}
<div class="grid" id="grid"></div>
<div id="lb"><div class="bar"><button id="lbPrev">← trước</button><div class="sp"><b id="lbName"></b></div><button id="lbNext">sau →</button><button id="lbClose">Đóng (Esc)</button></div><div id="lbStage"></div></div>
<script type="application/json" id="data">${JSON.stringify(DATA).replace(/</g, '\\u003c')}</script>
<script>
const D = JSON.parse(document.getElementById('data').textContent);
const SCR = [{ id: 'cho', name: 'Màn chờ' }, ...D.scr];
// Tài liệu của một khung: màn chờ dựng sẵn; màn chơi = <head> đã đổi màu + thân DOM thật, chèn lớp nền vào đầu #stage.
function doc(t, i) {
  if (!i) return D.cho[t];
  const s = SCR[i];
  return '<!doctype html><html ' + s.html + ' data-skin="' + t + '"><head>' + D.head[t] + '</head><body ' + s.body + '>' + s.inner.replace(/<div id="stage"[^>]*>/, (m) => m + D.bg[t]) + D.tick + '</body></html>';
}
const frame = (t, i) => { const f = document.createElement('iframe'); f.setAttribute('scrolling', 'no'); f.srcdoc = doc(t, i); return f; };
const col = (t, i) => '<div class="col"><small>' + D.themes.find((x) => x.id === t).name + '</small><div class="box" data-t="' + t + '" data-i="' + i + '"><div class="safez t"></div><div class="safez b"></div></div></div>';
const SEC = '<div class="sec" id="ve-dich">Màn về đích (màn đỏ của từng game)<small><b>Bầu trời</b> chuyển thành giông bão: mây đen, mưa xiên theo gió, chớp loé và tia sét, bảng màu lửa đổi sang xanh điện. <b>Đại dương</b> chuyển thành dung nham: đáy biển nứt đỏ, hồ dung nham sôi, núi lửa ngầm phun, giọt nước hoá giọt dung nham.</small></div>';
const firstFire = SCR.findIndex((s) => s.fire);
document.getElementById('grid').innerHTML = SCR.map((s, i) => (i === firstFire ? SEC : '') + '<div class="pair" data-i="' + i + '"><div class="cap"><span>' + (!i ? 'Chờ' : s.fire ? 'Về đích' : i) + '</span>' + s.name + '</div><div class="two">' + D.themes.map((t) => col(t.id, i)).join('') + '</div></div>').join('');
document.getElementById('safe').onchange = (e) => document.body.classList.toggle('safe', e.target.checked);

// Khung chỉ dựng khi vào tầm nhìn, ra khỏi thì gỡ (mỗi khung là một trang đầy hiệu ứng, chạy cả 28 cái cùng lúc thì nặng máy).
let paused = false;
// ---- chuyển cảnh: mỗi phong cách một ô, hai khung nội dung (màn đang hiện / màn kế) + một khung phủ trong suốt chạy hiệu ứng.
// Đúng trình tự của game thật: lớp phủ chạy, tới lúc che kín (swap) thì đổi màn, màn mới bay vào (class fly), hết total thì gỡ lớp phủ.
const TSEQ = [0, SCR.findIndex((s) => s.id === 'emoji'), 0, SCR.findIndex((s) => s.id === 'word'), 0, SCR.findIndex((s) => s.id === 'haitu')].map((i) => Math.max(0, i));
const trs = D.themes.map((t) => {
  document.getElementById('trTwo').insertAdjacentHTML('beforeend', '<div class="col"><small>' + t.name + '</small><div class="box" id="tr-' + t.id + '"></div></div>');
  const box = document.getElementById('tr-' + t.id), mk = (i) => { const f = frame(t.id, i); box.appendChild(f); return f; };
  const o = { t: t.id, k: 0, a: mk(TSEQ[0]), b: mk(TSEQ[1]), busy: false };
  o.b.style.visibility = 'hidden';
  o.ov = document.createElement('iframe'); o.ov.className = 'ov'; o.ov.setAttribute('scrolling', 'no'); o.ov.srcdoc = D.tr[t.id].doc; box.appendChild(o.ov);
  return o;
});
function trRun(o) {
  const tr = D.tr[o.t], layer = o.ov.contentDocument?.querySelector('.skintr');
  if (o.busy || !layer) return;
  o.busy = true; layer.classList.remove('go'); void layer.offsetWidth; layer.classList.add('go');
  setTimeout(() => { o.a.style.visibility = 'hidden'; o.b.style.visibility = ''; const st = o.b.contentDocument?.getElementById('stage'); if (st) { st.classList.add('fly'); setTimeout(() => st.classList.remove('fly'), 3400); } }, tr.swap);
  setTimeout(() => { layer.classList.remove('go'); o.k++; const old = o.a; o.a = o.b; o.b = old; old.srcdoc = doc(o.t, TSEQ[(o.k + 1) % TSEQ.length]); o.busy = false; }, tr.total + 400);
}
const trAll = () => trs.forEach(trRun);
document.getElementById('trGo').onclick = trAll;
setTimeout(trAll, 2500); setInterval(trAll, 6500);

const io = new IntersectionObserver((es) => es.forEach((e) => { const b = e.target, f = b.querySelector('iframe'); if (e.isIntersecting && !paused) { if (!f) b.appendChild(frame(b.dataset.t, +b.dataset.i)); } else if (f) f.remove(); }), { rootMargin: '200px' });
const boxes = [...document.querySelectorAll('#grid .box')];
boxes.forEach((b) => io.observe(b));

// ---- xem cỡ lớn: hai phong cách của cùng một màn đặt cạnh nhau
const lb = document.getElementById('lb'), stage = document.getElementById('lbStage');
let cur = -1;
function fit() { const h = stage.clientHeight - 40, w = (stage.clientWidth - 28 * (D.themes.length + 1)) / D.themes.length, s = Math.min(h / 1920, w / 1080); stage.querySelectorAll('.box').forEach((b) => { b.style.width = 1080 * s + 'px'; b.style.height = 1920 * s + 'px'; b.querySelector('iframe').style.transform = 'scale(' + s + ')'; }); }
function open(i) {
  cur = (i + SCR.length) % SCR.length; paused = true; boxes.forEach((b) => b.querySelector('iframe')?.remove());
  stage.innerHTML = D.themes.map((t) => col(t.id, cur)).join(''); stage.querySelectorAll('.box').forEach((b) => b.appendChild(frame(b.dataset.t, cur)));
  document.getElementById('lbName').textContent = (cur && !SCR[cur].fire ? cur + ' · ' : '') + SCR[cur].name; lb.classList.add('on'); fit(); history.replaceState(null, '', '#' + SCR[cur].id);
}
function close() { if (cur < 0) return; cur = -1; lb.classList.remove('on'); stage.innerHTML = ''; paused = false; history.replaceState(null, '', '#'); boxes.forEach((b) => { io.unobserve(b); io.observe(b); }); }
document.querySelectorAll('.pair').forEach((p) => p.onclick = () => open(+p.dataset.i));
document.getElementById('lbPrev').onclick = () => open(cur - 1);
document.getElementById('lbNext').onclick = () => open(cur + 1);
document.getElementById('lbClose').onclick = close;
addEventListener('resize', () => cur >= 0 && fit());
addEventListener('keydown', (e) => { if (cur < 0) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') open(cur - 1); if (e.key === 'ArrowRight') open(cur + 1); });
if (location.hash === '#ve-dich') document.getElementById('ve-dich')?.scrollIntoView();
else if (location.hash.slice(1)) { const i = SCR.findIndex((s) => s.id === location.hash.slice(1)); if (i >= 0) open(i); }
</script></body></html>`;

const out = path.join(C.ROOT, 'design', 'out', 'man-cho-2.html');
fs.writeFileSync(out, html);
console.log(`Đã ghi ${path.relative(C.ROOT, out)} (${THEMES.length} phong cách × ${snaps.length + fires.length + 1} màn, ${(html.length / 1024 / 1024).toFixed(1)} MB)`);
