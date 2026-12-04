// 1 · Bầu trời: nền trời sáng, mây trôi, phi cơ giấy bay qua để lại vệt, vòng đếm là mặt trời toả tia.
const { D, rnd, range, site, rules, gold, app, cd, ring, chars } = require('./chung');

const P1 = 'M-80 640 C 240 420, 560 800, 1160 470', P2 = 'M1160 1040 C 800 880, 380 1150, -80 930';
const plane = '<svg viewBox="0 0 64 48"><path d="M2 22L62 2 40 46 28 30z" fill="#fff"/><path d="M28 30L62 2 22 26z" fill="#d6efe9"/><path d="M28 30l-2 14 8-8z" fill="#b9e2d9"/></svg>';
const clouds = [ // [ảnh, top, rộng, thời gian trôi (s), lệch (s), độ mờ]
  ['may2', 250, 460, 78, -10, .95], ['may3', 430, 260, 55, -30, .8], ['may1', 690, 520, 92, -60, .9], ['may3', 900, 300, 64, -8, .7],
  ['may2', 1180, 420, 84, -44, .75], ['may1', 1560, 760, 110, -20, 1], ['may2', 1650, 700, 96, -70, 1], ['may1', 1740, 820, 120, -95, 1],
];
const letters = ['A', 'B', 'C', 'D', 'A', 'C', 'B', 'D'];

exports.name = 'Bầu trời';
exports.note = 'Trời sáng, mây trôi, phi cơ giấy bay để lại vệt. Vòng đếm là mặt trời toả tia, tên game nhấp nhô từng chữ.';
exports.css = `
#v1{background:linear-gradient(180deg,#7fd0ee 0%,#bdeaf3 34%,#e6f9f3 66%,#fff 100%)}
#v1 .cl{position:absolute;left:0;animation:v1drift var(--d) linear var(--t) infinite;opacity:var(--o)}
#v1 .cl b{display:block;animation:v1bob 5s ease-in-out var(--t) infinite alternate}
@keyframes v1drift{from{transform:translateX(-860px)}to{transform:translateX(1160px)}}
@keyframes v1bob{from{transform:translateY(-10px)}to{transform:translateY(12px)}}
#v1 .sky{position:absolute;inset:0;width:1080px;height:1920px}
#v1 .tr{fill:none;stroke:#fff;stroke-width:6;stroke-linecap:round;stroke-dasharray:20 200;opacity:.85;animation:v1trail var(--d) linear var(--t) infinite}
@keyframes v1trail{from{stroke-dashoffset:20}to{stroke-dashoffset:-80}}
#v1 .pl{position:absolute;left:0;top:0;width:84px;height:62px;margin:-31px 0 0 -42px;offset-rotate:auto;animation:v1fly var(--d) linear var(--t) infinite;filter:drop-shadow(0 8px 10px rgba(28,122,108,.25))}
#v1 .pl svg{width:100%;height:100%;display:block}
@keyframes v1fly{from{offset-distance:0%}to{offset-distance:100%}}
#v1 .lt{position:absolute;width:var(--s);height:var(--s);border-radius:50%;background:rgba(255,255,255,.7);color:#48bcaa;font-weight:700;font-size:calc(var(--s)*.5);display:grid;place-items:center;animation:v1float var(--d) ease-in-out var(--t) infinite alternate}
@keyframes v1float{from{transform:translate(-14px,24px) rotate(-10deg)}to{transform:translate(16px,-30px) rotate(12deg)}}
#v1 .hd{position:absolute;left:0;right:0;top:286px;text-align:center;z-index:8}
#v1 .tag{display:inline-block;font-size:28px;font-weight:600;color:#1c7a6c;background:rgba(255,255,255,.85);border-radius:40px;padding:8px 26px;animation:v1in .6s .1s both}
#v1 h1{font-family:'Migii Serif',serif;font-size:190px;line-height:1.05;color:#1c7a6c;text-shadow:0 6px 0 #fff,0 18px 34px rgba(28,122,108,.28)}
#v1 h1 .ch{display:inline-block;animation:v1wave 2.4s ease-in-out calc(var(--i)*.16s) infinite}
@keyframes v1wave{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(-26px) rotate(-4deg)}60%{transform:translateY(6px) rotate(2deg)}}
#v1 .sub{font-size:36px;font-weight:600;color:#0f4f46;margin-top:-6px;animation:v1in .6s .3s both}
@keyframes v1in{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
#v1 .nj{position:absolute;left:64px;top:560px;width:420px;height:360px;z-index:7;animation:v1nj 3.6s ease-in-out infinite}
#v1 .nj .hero{position:absolute;left:44px;top:0;width:312px;height:342px}
#v1 .nj .seat{position:absolute;left:0;top:236px;width:420px;height:150px}
@keyframes v1nj{0%,100%{transform:translateY(0) rotate(-1.5deg)}50%{transform:translateY(-22px) rotate(1.5deg)}}
#v1 .sunw{position:absolute;left:580px;top:536px;width:380px;height:380px;z-index:7}
#v1 .rays{position:absolute;inset:-150px;border-radius:50%;background:repeating-conic-gradient(rgba(255,220,120,.75) 0 7deg,transparent 7deg 20deg);-webkit-mask:radial-gradient(circle,#000 0 34%,transparent 66%);mask:radial-gradient(circle,#000 0 34%,transparent 66%);animation:v1spin 40s linear infinite}
#v1 .rays.r2{inset:-90px;background:repeating-conic-gradient(rgba(255,255,255,.8) 0 3deg,transparent 3deg 15deg);animation-duration:26s;animation-direction:reverse}
@keyframes v1spin{to{transform:rotate(360deg)}}
#v1 .disk{position:absolute;inset:40px;border-radius:50%;background:radial-gradient(circle at 35% 28%,#fff 0,#fff8dc 60%,#ffe9a6 100%);box-shadow:0 0 70px 20px rgba(255,214,102,.6);animation:v1glow 2s ease-in-out infinite alternate}
@keyframes v1glow{to{box-shadow:0 0 110px 44px rgba(255,214,102,.75)}}
#v1 .ring{position:absolute;left:40px;top:40px}
#v1 .rb{stroke:rgba(247,160,51,.22)}#v1 .rp{stroke:#f7a033;transition:stroke .4s}
#v1 .num{position:absolute;inset:40px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
#v1 .cd{font-size:150px;font-weight:700;color:#0f4f46}
#v1 .num span{font-size:28px;font-weight:600;color:#8a5a12;margin-top:2px}
#v1.beat .cd{animation:v1tick .5s cubic-bezier(.3,1.7,.5,1)}
@keyframes v1tick{from{transform:scale(1.28)}to{transform:scale(1)}}
#v1.urgent .cd{color:#e5484d}#v1.urgent .rp{stroke:#e5484d}#v1.urgent .rays{animation-duration:8s}
#v1 .rules{bottom:590px;background:rgba(255,255,255,.88);border:3px solid #fff;box-shadow:0 18px 44px rgba(28,122,108,.16)}
#v1 .rules .r{animation:v1in .6s calc(.5s + var(--i)*.12s) both}
#v1 .rules .ic{background:#e3f4f0;color:#1c7a6c;animation:v1pop 6s calc(1.5s + var(--i)*1.2s) infinite}
@keyframes v1pop{0%,10%,100%{transform:none}4%{transform:scale(1.3) rotate(-12deg)}7%{transform:scale(.94) rotate(6deg)}}
#v1 .rules b{color:#1c7a6c}
#v1 .goldw{bottom:460px}#v1 .gt{color:#1c7a6c}
#v1 .gold .g{background:#fff;box-shadow:0 8px 22px rgba(28,122,108,.12);animation:v1chip 3.2s ease-in-out calc(var(--i)*.4s) infinite}
@keyframes v1chip{50%{transform:translateY(-8px)}}
#v1 .g1 .rk{background:#ffc93c;color:#6b4a00}#v1 .g2 .rk{background:#d5dedc;color:#3b524e}#v1 .g3 .rk{background:#eab78f;color:#6b3a12}
#v1 .gold .pt{color:#1c7a6c}
#v1 .app{background:#fff;box-shadow:0 8px 22px rgba(28,122,108,.12)}#v1 .app .t1{color:#506762}#v1 .app .t2 b{color:#1c7a6c}
`;
exports.html = `
${clouds.map(([m, top, w, d, t, o]) => `<i class="cl" style="top:${top}px;--d:${d}s;--t:${t}s;--o:${o}"><b class="mi ${m}" style="width:${w}px;height:${Math.round(w * .52)}px"></b></i>`).join('')}
<svg class="sky" viewBox="0 0 1080 1920"><path class="tr" pathLength="100" d="${P1}" style="--d:11s;--t:-2s"/><path class="tr" pathLength="100" d="${P2}" style="--d:14s;--t:-9s"/></svg>
<i class="pl" style="offset-path:path('${P1}');--d:11s;--t:-2s">${plane}</i><i class="pl" style="offset-path:path('${P2}');--d:14s;--t:-9s">${plane}</i>
${range(8, (i) => `<i class="lt" style="left:${Math.round(40 + rnd(i, 3) * 960)}px;top:${Math.round(300 + rnd(i, 5) * 1150)}px;--s:${Math.round(46 + rnd(i, 7) * 40)}px;--d:${(4 + rnd(i, 9) * 4).toFixed(1)}s;--t:-${(rnd(i, 2) * 6).toFixed(1)}s">${letters[i]}</i>`)}
${site()}
<div class="hd"><div class="tag">Lượt ${D.luot} · sắp bắt đầu</div><h1>${chars(D.game.name)}</h1><div class="sub">${D.game.sub}</div></div>
<div class="nj"><i class="mi hero"></i><i class="mi may3 seat"></i></div>
<div class="sunw"><i class="rays"></i><i class="rays r2"></i><i class="disk"></i>${ring(300, 16)}<div class="num">${cd()}<span>giây nữa bắt đầu</span></div></div>
${rules()}${gold()}${app()}
`;
