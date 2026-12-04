// 10 · Truyện tranh: nền vàng chấm bi, tia nổ xoay, chữ viền đen nảy như thạch, bong bóng "SẴN SÀNG?" bật ra, số đếm trong hình nổ đập theo từng giây, khung luật viền đen đổ bóng lệch.
const { D, range, rnd, site, rules, gold, app, cd, chars } = require('./chung');

// hình nổ răng cưa: n đỉnh, bán kính trong r (%)
const boom = (n, r) => 'polygon(' + [...Array(n * 2)].map((_, i) => { const a = Math.PI * i / n - Math.PI / 2, R = i % 2 ? r : 50; return `${(50 + R * Math.cos(a)).toFixed(1)}% ${(50 + R * Math.sin(a)).toFixed(1)}%`; }).join(',') + ')';
const INK = '#10201e';

exports.name = 'Truyện tranh';
exports.note = 'Màu mạnh kiểu pop-art: nền vàng chấm bi trôi, tia nổ xoay, tên game viền đen nảy như thạch, bong bóng "SẴN SÀNG?" bật ra, số đếm trong hình nổ đập theo từng giây, vạch tốc độ lao qua.';
exports.css = `
#v10{background:#ffd23f;color:${INK}}
#v10 .dots{position:absolute;inset:0;background:radial-gradient(circle,#f7a033 0 6px,transparent 6.5px) 0 0/36px 36px;-webkit-mask:radial-gradient(90% 60% at 50% 36%,transparent 26%,#000 86%);mask:radial-gradient(90% 60% at 50% 36%,transparent 26%,#000 86%);animation:v10dots 3s linear infinite}
@keyframes v10dots{to{background-position:36px 36px}}
#v10 .burst{position:absolute;left:-460px;top:-580px;width:2000px;height:2000px;border-radius:50%;background:repeating-conic-gradient(rgba(255,255,255,.62) 0 8deg,transparent 8deg 18deg);-webkit-mask:radial-gradient(circle,#000 0 12%,transparent 46%);mask:radial-gradient(circle,#000 0 12%,transparent 46%);animation:v10rot 30s linear infinite}
@keyframes v10rot{to{transform:rotate(360deg)}}
#v10 .sl{position:absolute;left:0;height:var(--h);width:var(--w);border-radius:8px;background:${INK};opacity:.28;animation:v10sl var(--d) linear var(--t) infinite}
@keyframes v10sl{from{transform:translateX(1180px)}to{transform:translateX(-520px)}}
#v10 .site{border:5px solid ${INK};box-shadow:9px 9px 0 ${INK}}
#v10 h1{position:absolute;left:0;right:0;top:330px;text-align:center;font-size:214px;font-weight:800;font-style:italic;line-height:1;color:#fff;-webkit-text-stroke:16px ${INK};paint-order:stroke fill;text-shadow:13px 13px 0 #1c7a6c;transform:rotate(-4deg);z-index:8}
#v10 h1 .ch{display:inline-block;transform-origin:50% 100%;animation:v10jel 1.6s cubic-bezier(.3,1.6,.5,1) calc(var(--i)*.14s) infinite}
@keyframes v10jel{0%,60%,100%{transform:scale(1,1)}12%{transform:scale(1.22,.74)}26%{transform:scale(.84,1.2) translateY(-22px)}40%{transform:scale(1.08,.94)}}
#v10 .pow{position:absolute;display:grid;place-items:center;z-index:9;animation:v10pow 4.4s cubic-bezier(.3,1.7,.5,1) var(--t) infinite}
#v10 .pow::before,#v10 .pow::after{content:'';position:absolute;inset:0;clip-path:${boom(14, 37)}}
#v10 .pow::before{background:${INK};inset:-10px}#v10 .pow::after{background:var(--c)}
#v10 .pow b{position:relative;z-index:1;font-size:34px;font-style:italic;font-weight:800;color:#fff;text-align:center;line-height:1.05;transform:rotate(var(--r))}
@keyframes v10pow{0%,4%{transform:scale(0) rotate(-30deg)}12%,74%{transform:scale(1) rotate(0)}40%{transform:scale(1.08) rotate(3deg)}82%,100%{transform:scale(0) rotate(20deg)}}
#v10 .nj{position:absolute;left:120px;top:640px;width:340px;height:290px;background-position:50% 100%;transform-origin:50% 100%;z-index:7;filter:drop-shadow(8px 8px 0 rgba(16,32,30,.35));animation:v10nj 3.4s cubic-bezier(.3,1.5,.5,1) infinite}
@keyframes v10nj{0%{transform:translateX(-560px) skewX(24deg)}9%{transform:translateX(26px) skewX(-10deg)}15%,80%{transform:none}48%{transform:translateY(-16px) rotate(-3deg)}90%,100%{transform:translateX(1150px) skewX(24deg)}}
#v10 .bm{position:absolute;left:580px;top:520px;width:410px;height:410px;z-index:7}
#v10 .bm i{position:absolute;inset:0;clip-path:${boom(16, 39)};animation:v10rot 24s linear infinite}
#v10 .bm i.k{background:${INK};inset:-14px}#v10 .bm i.w{background:#fff}#v10 .bm i.y{inset:34px;background:#fff3b0;animation-direction:reverse;animation-duration:16s}
#v10 .bm .nb{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
#v10 .cd{font-size:178px;font-weight:800;font-style:italic;color:${INK}}
#v10 .nb span{font-size:30px;font-weight:800;font-style:italic;color:#fff;background:${INK};border-radius:8px;padding:2px 16px;transform:rotate(-4deg)}
#v10.beat .bm{animation:v10hit .5s cubic-bezier(.3,1.8,.5,1)}
@keyframes v10hit{0%{transform:scale(1.22) rotate(5deg)}100%{transform:none}}
#v10.urgent .cd{color:#d92d20}#v10.urgent .bm i.y{background:#ffd6d2}
#v10 .rules{bottom:596px;background:#fff;border:6px solid ${INK};border-radius:26px;box-shadow:14px 14px 0 ${INK};animation:v10pan 4s ease-in-out infinite alternate}
@keyframes v10pan{from{transform:rotate(-.7deg)}to{transform:rotate(.7deg)}}
#v10 .rules .r{animation:v10slam .45s cubic-bezier(.3,1.6,.5,1) calc(.5s + var(--i)*.13s) both}
@keyframes v10slam{from{opacity:0;transform:scale(1.5) rotate(-4deg)}to{opacity:1;transform:none}}
#v10 .rules .ic{background:#48bcaa;border:3px solid ${INK};border-radius:14px;color:${INK};box-shadow:4px 4px 0 ${INK};animation:v10ic 4s ease-in-out calc(1.2s + var(--i)*.8s) infinite}
@keyframes v10ic{0%,14%,100%{transform:none;background:#48bcaa}7%{transform:scale(1.3) rotate(-14deg);background:#ffd23f}}
#v10 .rules b{font-weight:800;background:linear-gradient(transparent 56%,#ffe58a 56%)}
#v10 .goldw{bottom:466px}#v10 .gt{color:${INK}}
#v10 .gold{gap:20px}
#v10 .gold .g{background:#fff;border:4px solid ${INK};border-radius:18px;box-shadow:7px 7px 0 ${INK};animation:v10chip 1.8s cubic-bezier(.3,1.6,.5,1) calc(var(--i)*.25s) infinite}
@keyframes v10chip{0%,70%,100%{transform:none}82%{transform:translateY(-12px) rotate(-3deg)}}
#v10 .gold .rk{border:3px solid ${INK};background:#fff}#v10 .g1 .rk{background:#ffd23f}#v10 .g2 .rk{background:#d5dedc}#v10 .g3 .rk{background:#f0a96e}#v10 .gold .pt{color:#d92d20;font-weight:800}
#v10 .app{background:#48bcaa;border:6px solid ${INK};border-radius:26px;box-shadow:10px 10px 0 ${INK};height:118px}#v10 .app .t2 b{color:#fff;font-weight:800}
`;
exports.html = `
<i class="dots"></i><i class="burst"></i>
${range(10, (i) => `<i class="sl" style="top:${Math.round(560 + rnd(i, 2) * 360)}px;--w:${Math.round(160 + rnd(i, 4) * 320)}px;--h:${Math.round(5 + rnd(i, 6) * 8)}px;--d:${(.7 + rnd(i, 8) * .9).toFixed(2)}s;--t:-${(rnd(i, 3) * 2).toFixed(2)}s"></i>`)}
${site()}
<h1>${chars(D.game.name.toUpperCase() + '!')}</h1>
<div class="pow" style="left:44px;top:268px;width:270px;height:170px;--c:#f0626e;--r:-8deg;--t:0s"><b>LƯỢT ${D.luot}!</b></div>
<div class="pow" style="left:56px;top:548px;width:300px;height:160px;--c:#1c7a6c;--r:-5deg;--t:-2.2s"><b>SẴN SÀNG?</b></div>
<i class="mi hero nj"></i>
<div class="bm"><i class="k"></i><i class="w"></i><i class="y"></i><div class="nb">${cd()}<span>GIÂY!</span></div></div>
${rules()}${gold()}${app()}
`;
