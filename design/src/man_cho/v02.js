// 2 · Sân khấu: nền tối, rèm nhung, đèn rọi quét, bảng tên viền bóng đèn chạy, pháo giấy rơi.
const { D, rnd, range, site, rules, gold, app, cd } = require('./chung');

// bóng đèn chạy quanh bảng tên (rộng 880, cao 230): đi một vòng theo chu vi
const BW = 880, BH = 230, STEP = 46;
const bulbs = (() => {
  const pts = [];
  for (let x = 0; x <= BW; x += STEP) pts.push([x, 0]);
  for (let y = STEP; y < BH; y += STEP) pts.push([BW, y]);
  for (let x = BW; x >= 0; x -= STEP) pts.push([x, BH]);
  for (let y = BH - STEP; y > 0; y -= STEP) pts.push([0, y]);
  return pts.map(([x, y], i) => `<i style="left:${x}px;top:${y}px;--i:${i}"></i>`).join('');
})();
const CONF = ['#ffd66b', '#48bcaa', '#fff', '#f0626e', '#8fe6d6'];

exports.name = 'Sân khấu đèn rọi';
exports.note = 'Nền tối kiểu gameshow: rèm nhung, ba đèn rọi quét qua lại, bảng tên viền bóng đèn chạy, pháo giấy rơi, hàng đèn tắt dần theo giây.';
exports.css = `
#v2{background:radial-gradient(120% 60% at 50% 34%,#17685c 0%,#0b332e 46%,#041211 100%);color:#eafaf6}
#v2 .beam{position:absolute;top:-80px;width:520px;height:1500px;margin-left:-260px;transform-origin:50% 0;clip-path:polygon(44% 0,56% 0,100% 100%,0 100%);background:linear-gradient(180deg,rgba(255,255,255,.5),rgba(255,244,200,.12) 60%,transparent);mix-blend-mode:screen;animation:v2beam var(--d) ease-in-out var(--t) infinite alternate}
@keyframes v2beam{from{transform:rotate(var(--a))}to{transform:rotate(var(--b))}}
#v2 .cur{position:absolute;top:0;width:150px;height:1920px;background:repeating-linear-gradient(90deg,#0a2a26 0 16px,#12453e 16px 34px,#0c342f 34px 50px);box-shadow:0 0 60px rgba(0,0,0,.6);animation:v2sway 6s ease-in-out infinite alternate}
#v2 .cur.l{left:-40px;transform-origin:0 0}#v2 .cur.r{right:-40px;transform-origin:100% 0;animation-delay:-3s}
@keyframes v2sway{from{transform:skewX(-1.2deg)}to{transform:skewX(1.2deg)}}
#v2 .cf{position:absolute;top:-60px;width:var(--s);height:calc(var(--s)*.5);background:var(--c);border-radius:3px;animation:v2fall var(--d) linear var(--t) infinite}
@keyframes v2fall{from{transform:translate(0,0) rotate(0)}to{transform:translate(var(--x),2040px) rotate(900deg)}}
#v2 .site{background:rgba(4,18,17,.72);border:2px solid rgba(255,214,107,.5)}#v2 .site .nm b{color:#ffd66b}#v2 .site .nm span{color:#cfe3de}#v2 .site .live{background:rgba(255,255,255,.1);color:#fff}
#v2 .lbl{position:absolute;left:0;right:0;top:284px;text-align:center;font-size:30px;font-weight:700;letter-spacing:.3em;color:#ffd66b;animation:v2blink 1.6s steps(2,jump-none) infinite}
@keyframes v2blink{50%{opacity:.45}}
#v2 .board{position:absolute;left:100px;top:340px;width:${BW}px;height:${BH}px;border-radius:30px;background:linear-gradient(180deg,#0e3f39,#071f1c);box-shadow:0 0 0 6px #b8860b,0 0 0 12px #5a3f05,0 30px 60px rgba(0,0,0,.5);z-index:6;animation:v2drop .9s cubic-bezier(.3,1.5,.5,1) both}
@keyframes v2drop{from{transform:translateY(-420px) rotate(-5deg)}to{transform:none}}
#v2 .board i{position:absolute;width:20px;height:20px;margin:-10px;border-radius:50%;background:#fff3c4;box-shadow:0 0 14px 5px rgba(255,214,107,.9);animation:v2bulb 1.2s linear calc(var(--i)*-.075s) infinite}
@keyframes v2bulb{0%,40%{opacity:1}50%,90%{opacity:.18;box-shadow:none}100%{opacity:1}}
#v2 h1{position:absolute;inset:0;display:grid;place-items:center;font-family:'Migii Serif',serif;font-size:150px;line-height:1;background:linear-gradient(100deg,#b8860b 0%,#ffe89a 25%,#fff8dc 40%,#f1c232 55%,#b8860b 80%,#ffe89a 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:v2shine 3.2s linear infinite;filter:drop-shadow(0 6px 0 rgba(0,0,0,.45))}
@keyframes v2shine{from{background-position:220% 0}to{background-position:0 0}}
#v2 .floor{position:absolute;left:60px;top:800px;width:460px;height:120px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,244,200,.75),rgba(255,244,200,.18) 60%,transparent);animation:v2floor 1.2s ease-in-out infinite alternate}
@keyframes v2floor{to{transform:scale(1.08);opacity:.75}}
#v2 .nj{position:absolute;left:110px;top:590px;width:360px;height:316px;transform-origin:50% 100%;animation:v2jump 1.2s cubic-bezier(.4,0,.6,1) infinite;z-index:7}
@keyframes v2jump{0%,100%{transform:translateY(0) scale(1.06,.94)}18%{transform:translateY(-10px) scale(.95,1.05)}50%{transform:translateY(-54px) scale(1,1)}82%{transform:translateY(-10px) scale(.97,1.03)}}
#v2 .cdw{position:absolute;left:560px;top:560px;width:440px;text-align:center;z-index:7}
#v2 .cd{font-size:210px;font-weight:700;line-height:1;color:#ffe89a;text-shadow:0 0 30px rgba(255,214,107,.8),0 8px 0 #5a3f05}
#v2 .cd.chg{animation:v2tick .5s cubic-bezier(.3,1.7,.5,1)}
@keyframes v2tick{from{transform:scale(1.35) rotate(-6deg)}to{transform:none}}
#v2 .cdw span{display:block;font-size:30px;font-weight:600;color:#cfe3de;margin-top:-6px}
#v2 .dots{display:grid;grid-template-columns:repeat(10,1fr);gap:10px 0;margin:12px 24px 0;justify-items:center}
#v2 .dots i{width:22px;height:22px;border-radius:50%;background:#ffd66b;box-shadow:0 0 12px 3px rgba(255,214,107,.8);opacity:clamp(.14,calc(var(--n,20) - var(--i)),1);transition:opacity .3s}
#v2.urgent .cd{color:#ff8a80;text-shadow:0 0 34px rgba(229,72,77,.9),0 8px 0 #5a0c0e}#v2.urgent .dots i{background:#ff8a80;box-shadow:0 0 12px 3px rgba(229,72,77,.8)}
#v2 .rules{bottom:590px;background:rgba(4,18,17,.74);border:2px solid rgba(255,214,107,.45);overflow:hidden}
#v2 .rules::after{content:'';position:absolute;top:0;bottom:0;left:0;width:240px;background:linear-gradient(100deg,transparent,rgba(255,244,200,.22),transparent);animation:v2sweep 5s ease-in-out infinite}
@keyframes v2sweep{0%,55%{transform:translateX(-300px)}100%{transform:translateX(1100px)}}
#v2 .rules .r{animation:v2in .6s calc(.6s + var(--i)*.12s) both}
@keyframes v2in{from{opacity:0;transform:translateX(-60px)}to{opacity:1;transform:none}}
#v2 .rules .ic{background:rgba(255,214,107,.16);color:#ffd66b}#v2 .rules b{color:#ffd66b}
#v2 .goldw{bottom:460px}#v2 .gt{color:#ffd66b}
#v2 .gold .g{background:rgba(4,18,17,.74);border:2px solid rgba(255,255,255,.16);animation:v2chip 2.4s ease-in-out calc(var(--i)*.3s) infinite}
@keyframes v2chip{50%{border-color:rgba(255,214,107,.8);box-shadow:0 0 22px rgba(255,214,107,.35)}}
#v2 .g1 .rk{background:#ffc93c;color:#4a3200}#v2 .g2 .rk{background:#d5dedc;color:#27403b}#v2 .g3 .rk{background:#eab78f;color:#5a2f0c}#v2 .gold .pt{color:#ffd66b}
#v2 .app{background:linear-gradient(100deg,rgba(255,214,107,.22),rgba(72,188,170,.2));border:2px solid rgba(255,214,107,.5)}#v2 .app .t1{color:#cfe3de}#v2 .app .t2 b{color:#ffd66b}
`;
exports.html = `
<i class="beam" style="left:150px;--a:-6deg;--b:22deg;--d:4.2s;--t:-1s"></i><i class="beam" style="left:540px;--a:-16deg;--b:16deg;--d:5.4s;--t:-3s"></i><i class="beam" style="left:930px;--a:-22deg;--b:6deg;--d:4.8s;--t:-2s"></i>
<i class="cur l"></i><i class="cur r"></i>
${range(34, (i) => `<i class="cf" style="left:${Math.round(rnd(i, 2) * 1080)}px;--s:${Math.round(14 + rnd(i, 4) * 16)}px;--c:${CONF[i % CONF.length]};--x:${Math.round(rnd(i, 6) * 240 - 120)}px;--d:${(7 + rnd(i, 8) * 7).toFixed(1)}s;--t:-${(rnd(i, 3) * 14).toFixed(1)}s"></i>`)}
${site()}
<div class="lbl">LƯỢT ${D.luot} · TIẾP THEO</div>
<div class="board">${bulbs}<h1>${D.game.name}</h1></div>
<i class="floor"></i><i class="mi cup nj"></i>
<div class="cdw">${cd()}<span>giây nữa bắt đầu</span><div class="dots">${range(20, (i) => `<i style="--i:${i}"></i>`)}</div></div>
${rules()}${gold()}${app()}
`;
