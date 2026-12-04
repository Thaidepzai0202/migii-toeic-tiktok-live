// 3 · Phóng tên lửa: trời đêm đầy sao, Ninja ngồi trong tên lửa đang rung, khói phụt, bảng đếm kiểu trạm điều khiển. Hết giờ thì tên lửa bay lên.
const { D, rnd, range, site, rules, gold, app, cd, ring, chars } = require('./chung');

exports.name = 'Phóng tên lửa';
exports.note = 'Trời đêm, sao nhấp nháy, sao băng. Ninja ngồi trong tên lửa rung bần bật, khói phụt hai bên; 5 giây cuối rung mạnh, hết giờ tên lửa bay vút lên.';
exports.css = `
#v3{background:linear-gradient(180deg,#070b26 0%,#101f55 42%,#0d4a66 78%,#12806f 100%);color:#e6fbff}
#v3 .st{position:absolute;width:var(--s);height:var(--s);border-radius:50%;background:#fff;animation:v3tw var(--d) ease-in-out var(--t) infinite alternate}
@keyframes v3tw{from{opacity:.15;transform:scale(.6)}to{opacity:1;transform:scale(1.2)}}
#v3 .sh{position:absolute;width:240px;height:4px;border-radius:4px;background:linear-gradient(90deg,#fff,rgba(255,255,255,0));transform-origin:0 50%;rotate:152deg;animation:v3shoot var(--d) linear var(--t) infinite}
@keyframes v3shoot{0%{translate:0 0;opacity:0}2%{opacity:1}11%{translate:-860px 458px;opacity:0}100%{translate:-860px 458px;opacity:0}}
#v3 .earth{position:absolute;left:-460px;top:1610px;width:2000px;height:2000px;border-radius:50%;background:radial-gradient(circle at 50% 0,#7ef0dd 0,#1c7a6c 12%,#0b2b4f 40%);box-shadow:0 -20px 120px rgba(126,240,221,.55);animation:v3earth 5s ease-in-out infinite alternate}
@keyframes v3earth{to{box-shadow:0 -30px 170px rgba(126,240,221,.8)}}
#v3 .site{background:rgba(7,14,40,.7);border:2px solid rgba(126,240,221,.55)}#v3 .site .nm b{color:#7ef0dd}#v3 .site .nm span{color:#c5e6ee}#v3 .site .live{background:rgba(255,255,255,.1);color:#fff}
#v3 .hd{position:absolute;left:0;right:0;top:290px;text-align:center;z-index:8}
#v3 .tag{font-size:28px;font-weight:700;letter-spacing:.24em;color:#7ef0dd;animation:v3blink 1.4s steps(2,jump-none) infinite}
@keyframes v3blink{50%{opacity:.4}}
#v3 h1{font-size:176px;font-weight:800;line-height:1.08;color:#fff;letter-spacing:.02em;animation:v3glow 2.2s ease-in-out infinite alternate}
@keyframes v3glow{from{text-shadow:0 0 18px rgba(126,240,221,.7),0 0 60px rgba(46,230,214,.4)}to{text-shadow:0 0 30px rgba(126,240,221,1),0 0 110px rgba(46,230,214,.8)}}
#v3 h1 .ch{display:inline-block;animation:v3ch 3s ease-in-out calc(var(--i)*.2s) infinite}
@keyframes v3ch{50%{transform:translateY(-14px)}}
#v3 .padl{position:absolute;left:70px;top:898px;width:430px;height:14px;border-radius:8px;background:#7ef0dd;box-shadow:0 0 34px 6px rgba(126,240,221,.8);z-index:5}
#v3 .pf{position:absolute;left:265px;top:850px;width:70px;height:70px;margin:-35px;border-radius:50%;background:rgba(230,251,255,.75);animation:v3puff 1.5s ease-out calc(var(--i)*-.19s) infinite;z-index:6}
@keyframes v3puff{from{transform:translate(0,0) scale(.4);opacity:.9}to{transform:translate(var(--x),var(--y)) scale(2.6);opacity:0}}
#v3 .rkt{position:absolute;left:180px;top:522px;width:210px;height:360px;z-index:7;animation:v3shake .16s linear infinite}
@keyframes v3shake{0%,100%{transform:translate(0,0)}25%{transform:translate(2px,-2px)}50%{transform:translate(-2px,1px)}75%{transform:translate(1px,2px)}}
#v3.urgent .rkt{animation:v3shake2 .1s linear infinite}
@keyframes v3shake2{0%,100%{transform:translate(0,0) rotate(0)}25%{transform:translate(6px,-5px) rotate(.8deg)}50%{transform:translate(-6px,3px) rotate(-.8deg)}75%{transform:translate(4px,6px) rotate(.4deg)}}
#v3.go .rkt{animation:v3launch 2.3s cubic-bezier(.55,0,.9,.35) forwards}
@keyframes v3launch{to{transform:translateY(-1700px)}}
#v3 .body{position:absolute;left:0;top:0;width:210px;height:300px;border-radius:50% 50% 16% 16% / 64% 64% 10% 10%;background:linear-gradient(90deg,#cfe1df,#fff 42%,#bfd3d0);overflow:hidden}
#v3 .nose{position:absolute;left:0;right:0;top:0;height:92px;background:linear-gradient(90deg,#e58a1c,#ffc46b 45%,#e58a1c)}
#v3 .stripe{position:absolute;left:0;right:0;bottom:26px;height:26px;background:#1c7a6c}
#v3 .win{position:absolute;left:39px;top:104px;width:132px;height:132px;border-radius:50%;border:12px solid #1c7a6c;background-color:#bfeaf3;background-size:118%;background-position:50% 60%;animation:v3win 2.6s ease-in-out infinite}
@keyframes v3win{50%{background-position:50% 30%}}
#v3 .fin{position:absolute;top:196px;width:70px;height:124px;background:#0f4f46}
#v3 .fin.l{left:-50px;clip-path:polygon(100% 0,100% 100%,0 100%)}#v3 .fin.r{right:-50px;clip-path:polygon(0 0,100% 100%,0 100%)}
#v3 .fl{position:absolute;left:55px;top:286px;width:100px;height:190px;border-radius:50% 50% 50% 50% / 26% 26% 74% 74%;background:linear-gradient(180deg,#fffbe0 0,#ffd66b 26%,#f7a033 56%,rgba(229,72,77,0) 100%);transform-origin:50% 0;animation:v3flame .11s ease-in-out infinite alternate}
#v3 .fl.in{left:80px;width:50px;height:120px;background:linear-gradient(180deg,#fff,#bff6ff 50%,rgba(255,255,255,0));animation-duration:.08s}
@keyframes v3flame{from{transform:scale(.86,.82)}to{transform:scale(1.08,1.14)}}
#v3.urgent .fl{height:250px}
#v3 .hud{position:absolute;left:580px;top:538px;width:380px;height:380px;z-index:7}
#v3 .dash{position:absolute;inset:-14px;border-radius:50%;border:4px dashed rgba(126,240,221,.55);animation:v3spin 14s linear infinite}
#v3 .dash.d2{inset:34px;border:2px dotted rgba(255,255,255,.4);animation-duration:9s;animation-direction:reverse}
@keyframes v3spin{to{transform:rotate(360deg)}}
#v3 .radar{position:absolute;inset:14px;border-radius:50%;background:conic-gradient(from 0deg,rgba(126,240,221,.42),rgba(126,240,221,0) 28%);animation:v3spin 2.8s linear infinite}
#v3 .ring{position:absolute;left:10px;top:10px}#v3 .rb{stroke:rgba(126,240,221,.18)}#v3 .rp{stroke:#7ef0dd;filter:drop-shadow(0 0 8px #7ef0dd)}
#v3 .num{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
#v3 .num em{font-style:normal;font-size:30px;font-weight:700;letter-spacing:.2em;color:#7ef0dd}
#v3 .cd{font-family:ui-monospace,"SF Mono",Menlo,monospace;font-size:160px;font-weight:700;color:#fff;text-shadow:0 0 26px rgba(126,240,221,.9)}
#v3 .cd.chg{animation:v3tick .45s ease-out}
@keyframes v3tick{from{transform:scale(1.3);opacity:.4}to{transform:none;opacity:1}}
#v3 .num span{font-size:26px;font-weight:600;color:#c5e6ee;margin-top:4px}
#v3.urgent .cd{color:#ffb4a8;text-shadow:0 0 30px rgba(229,72,77,1)}#v3.urgent .rp{stroke:#ff8a80;filter:drop-shadow(0 0 8px #ff8a80)}#v3.urgent .radar{animation-duration:1s}
#v3 .rules{bottom:590px;background:rgba(7,14,40,.7);border:2px solid rgba(126,240,221,.6);border-radius:20px;overflow:hidden}
#v3 .rules::before{content:'';position:absolute;inset:10px;border-radius:10px;background:linear-gradient(#7ef0dd,#7ef0dd) 0 0/34px 3px,linear-gradient(#7ef0dd,#7ef0dd) 0 0/3px 34px,linear-gradient(#7ef0dd,#7ef0dd) 100% 100%/34px 3px,linear-gradient(#7ef0dd,#7ef0dd) 100% 100%/3px 34px;background-repeat:no-repeat;opacity:.9}
#v3 .rules::after{content:'';position:absolute;left:0;right:0;top:0;height:90px;background:linear-gradient(180deg,transparent,rgba(126,240,221,.2),transparent);animation:v3scan 3.6s linear infinite}
@keyframes v3scan{from{transform:translateY(-100px)}to{transform:translateY(480px)}}
#v3 .rules .r{animation:v3type .7s steps(18) calc(.5s + var(--i)*.28s) both}
@keyframes v3type{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
#v3 .rules .ic{background:rgba(126,240,221,.14);color:#7ef0dd;border-radius:10px}#v3 .rules b{color:#7ef0dd}
#v3 .goldw{bottom:460px}#v3 .gt{color:#7ef0dd}
#v3 .gold .g{background:rgba(7,14,40,.7);border:2px solid rgba(126,240,221,.4);border-radius:16px;animation:v3chip 2.6s ease-in-out calc(var(--i)*.35s) infinite}
@keyframes v3chip{50%{border-color:#7ef0dd;box-shadow:0 0 22px rgba(126,240,221,.5)}}
#v3 .gold .rk{background:rgba(126,240,221,.2);color:#7ef0dd}#v3 .g1 .rk{background:#ffc93c;color:#4a3200}#v3 .gold .pt{color:#7ef0dd}
#v3 .app{background:rgba(7,14,40,.7);border:2px solid rgba(126,240,221,.4);border-radius:20px}#v3 .app .t1{color:#c5e6ee}#v3 .app .t2 b{color:#7ef0dd}
`;
exports.html = `
${range(80, (i) => `<i class="st" style="left:${Math.round(rnd(i, 2) * 1080)}px;top:${Math.round(rnd(i, 4) * 1620)}px;--s:${(2 + rnd(i, 6) * 5).toFixed(1)}px;--d:${(1 + rnd(i, 8) * 2.5).toFixed(1)}s;--t:-${(rnd(i, 3) * 3).toFixed(1)}s"></i>`)}
<i class="sh" style="left:1000px;top:330px;--d:7s;--t:-1s"></i><i class="sh" style="left:1180px;top:780px;--d:9s;--t:-5s"></i><i class="sh" style="left:820px;top:1080px;--d:11s;--t:-8s"></i>
<i class="earth"></i>
${site()}
<div class="hd"><div class="tag">LƯỢT ${D.luot} · CHUẨN BỊ CẤT CÁNH</div><h1>${chars(D.game.name)}</h1></div>
${range(8, (i) => `<i class="pf" style="--i:${i};--x:${(i % 2 ? 1 : -1) * Math.round(90 + rnd(i, 5) * 130)}px;--y:${Math.round(10 + rnd(i, 7) * 40)}px"></i>`)}
<i class="padl"></i>
<div class="rkt"><i class="fl"></i><i class="fl in"></i><i class="fin l"></i><i class="fin r"></i><div class="body"><i class="nose"></i><i class="win mi head"></i><i class="stripe"></i></div></div>
<div class="hud"><i class="radar"></i><i class="dash"></i><i class="dash d2"></i>${ring(360, 12)}<div class="num"><em>T–</em>${cd({ pad: 2 })}<span>giây nữa cất cánh</span></div></div>
${rules()}${gold()}${app()}
`;
