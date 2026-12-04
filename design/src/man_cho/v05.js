// 5 · Arcade neon: nền tím đêm, mặt trời sọc, sàn lưới chạy về phía người xem, chữ đèn neon chập chờn, Ninja đeo tai nghe, viền sáng chạy quanh khung luật.
const { D, range, site, rules, gold, app, cd } = require('./chung');

exports.name = 'Arcade neon';
exports.note = 'Kiểu máy chơi game thập niên 80: sàn lưới chạy về phía người xem, mặt trời sọc, chữ neon chập chờn, cột nhạc nhảy, vệt sáng chạy quanh khung luật.';
exports.css = `
@property --v5a{syntax:'<angle>';inherits:false;initial-value:0deg}
#v5{background:linear-gradient(180deg,#0a0522 0%,#1c0f4d 38%,#3a1466 52%,#0b2c45 100%);color:#f2f6ff}
#v5 .sun{position:absolute;left:230px;top:500px;width:620px;height:620px;border-radius:50%;background:linear-gradient(180deg,#ffe66b 0%,#ff9a5c 38%,#ff3fa4 70%,#b23cff 100%);-webkit-mask:linear-gradient(180deg,#000 0 46%,transparent 46%),repeating-linear-gradient(180deg,#000 0 20px,transparent 20px 34px);mask:linear-gradient(180deg,#000 0 46%,transparent 46%),repeating-linear-gradient(180deg,#000 0 20px,transparent 20px 34px);filter:drop-shadow(0 0 60px rgba(255,63,164,.6));animation:v5sun 4s ease-in-out infinite alternate}
@keyframes v5sun{to{transform:translateY(-16px) scale(1.03)}}
#v5 .grid{position:absolute;left:-540px;top:905px;width:2160px;height:1500px;background:linear-gradient(rgba(46,230,214,.95) 4px,transparent 4px) 0 0/120px 120px,linear-gradient(90deg,rgba(255,63,164,.9) 4px,transparent 4px) 0 0/120px 120px;transform:perspective(760px) rotateX(63deg);transform-origin:50% 0;-webkit-mask:linear-gradient(180deg,transparent 0,#000 22%);mask:linear-gradient(180deg,transparent 0,#000 22%);animation:v5grid 1.1s linear infinite}
@keyframes v5grid{to{background-position:0 120px,0 0}}
#v5 .scan{position:absolute;inset:0;z-index:40;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(0,0,0,.2) 0 2px,transparent 2px 6px);animation:v5scan 6s linear infinite}
@keyframes v5scan{0%,100%{opacity:.75}48%{opacity:.75}50%{opacity:.35}52%{opacity:.75}}
#v5 .site{background:rgba(10,6,34,.8);border:2px solid #2ee6d6;box-shadow:0 0 20px rgba(46,230,214,.6)}#v5 .site .nm b{color:#fff}#v5 .site .nm span{color:#b9c6ee}#v5 .site .live{background:rgba(255,63,164,.2);color:#fff}
#v5 .hd{position:absolute;left:0;right:0;top:288px;text-align:center;z-index:8}
#v5 .tag{font-size:30px;font-weight:700;letter-spacing:.22em;color:#ffe66b;text-shadow:0 0 14px rgba(255,230,107,.9);animation:v5blink 1s steps(2,jump-none) infinite}
@keyframes v5blink{50%{opacity:.25}}
#v5 h1{font-size:190px;font-weight:800;font-style:italic;line-height:1.05;color:#fff;animation:v5neon 4.5s linear infinite}
@keyframes v5neon{0%,100%{text-shadow:-5px 0 0 #ff3fa4,5px 0 0 #2ee6d6,0 0 34px #2ee6d6,0 0 90px #2ee6d6;opacity:1}6%{opacity:.5;text-shadow:none}8%{opacity:1;text-shadow:-5px 0 0 #ff3fa4,5px 0 0 #2ee6d6,0 0 34px #2ee6d6}10%{opacity:.6}12%{opacity:1}55%{text-shadow:5px 0 0 #ff3fa4,-5px 0 0 #2ee6d6,0 0 44px #ff3fa4,0 0 110px #ff3fa4}}
#v5 .nj{position:absolute;left:96px;top:590px;width:340px;height:288px;z-index:7;animation:v5nj 2.4s ease-in-out infinite}
@keyframes v5nj{0%,100%{transform:translateY(0) rotate(-3deg);filter:drop-shadow(-9px 0 0 rgba(255,63,164,.75)) drop-shadow(9px 0 0 rgba(46,230,214,.75))}50%{transform:translateY(-22px) rotate(3deg);filter:drop-shadow(9px 0 0 rgba(255,63,164,.75)) drop-shadow(-9px 0 0 rgba(46,230,214,.75))}}
#v5 .eq{position:absolute;left:96px;top:838px;width:340px;height:70px;display:flex;align-items:flex-end;justify-content:center;gap:10px;z-index:6}
#v5 .eq i{width:22px;height:70px;border-radius:6px;background:linear-gradient(180deg,#ff3fa4,#2ee6d6);transform-origin:50% 100%;animation:v5eq var(--d) ease-in-out var(--t) infinite alternate}
@keyframes v5eq{from{transform:scaleY(.15)}to{transform:scaleY(1)}}
#v5 .cab{position:absolute;left:560px;top:560px;width:440px;height:340px;border-radius:30px;border:5px solid #ff3fa4;background:rgba(10,6,34,.72);box-shadow:0 0 30px rgba(255,63,164,.8),inset 0 0 30px rgba(255,63,164,.25);text-align:center;z-index:7;animation:v5cab 1.6s ease-in-out infinite alternate}
@keyframes v5cab{to{box-shadow:0 0 54px rgba(255,63,164,1),inset 0 0 44px rgba(255,63,164,.4)}}
#v5 .cab em{display:block;font-style:normal;font-size:26px;font-weight:700;letter-spacing:.2em;color:#2ee6d6;margin-top:22px}
#v5 .cd{font-family:ui-monospace,"SF Mono",Menlo,monospace;font-size:190px;font-weight:700;line-height:1.02;color:#ffe66b;text-shadow:0 0 22px rgba(255,230,107,.9),0 0 60px rgba(255,154,92,.7)}
#v5 .cd.chg{animation:v5tick .4s steps(4)}
@keyframes v5tick{0%{transform:translate(8px,-6px);opacity:.3}50%{transform:translate(-6px,4px);opacity:1}100%{transform:none}}
#v5 .seg{display:grid;grid-template-columns:repeat(10,1fr);gap:8px 6px;margin:6px 34px 0}
#v5 .seg i{height:14px;border-radius:3px;background:#2ee6d6;box-shadow:0 0 10px #2ee6d6;opacity:clamp(.12,calc(var(--n,20) - var(--i)),1)}
#v5.urgent .cd{color:#ff6b7a;text-shadow:0 0 26px #ff2e4d,0 0 70px #ff2e4d}#v5.urgent .seg i{background:#ff6b7a;box-shadow:0 0 10px #ff2e4d}#v5.urgent .cab{animation-duration:.35s}
#v5 .rules{bottom:590px;background:rgba(10,6,34,.84);border:3px solid rgba(46,230,214,.55);box-shadow:0 0 30px rgba(46,230,214,.5)}
#v5 .rules::before{content:'';position:absolute;inset:-3px;border-radius:inherit;padding:5px;background:conic-gradient(from var(--v5a),transparent 0 72%,#2ee6d6 84%,#fff 94%,#ff3fa4 100%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:v5run 3.2s linear infinite}
@keyframes v5run{to{--v5a:360deg}}
#v5 .rules .r{animation:v5on .7s steps(1) calc(.4s + var(--i)*.18s) both}
@keyframes v5on{0%{opacity:0}20%{opacity:1}40%{opacity:.2}60%{opacity:1}80%{opacity:.5}100%{opacity:1}}
#v5 .rules .ic{background:rgba(255,63,164,.16);color:#ff7ac3;border:2px solid rgba(255,63,164,.6);animation:v5ic 2.4s ease-in-out calc(var(--i)*.3s) infinite}
@keyframes v5ic{50%{box-shadow:0 0 18px rgba(255,63,164,.9)}}
#v5 .rules b{color:#ffe66b}
#v5 .goldw{bottom:460px}#v5 .gt{color:#ffe66b;text-shadow:0 0 12px rgba(255,230,107,.7)}
#v5 .gold .g{background:rgba(10,6,34,.84);border:2px solid #ff3fa4;border-radius:14px;animation:v5chip 1.8s ease-in-out calc(var(--i)*.3s) infinite alternate}
@keyframes v5chip{to{box-shadow:0 0 22px rgba(255,63,164,.8)}}
#v5 .gold .rk{border-radius:8px;background:#2ee6d6;color:#0a0522}#v5 .g1 .rk{background:#ffe66b}#v5 .gold .pt{color:#ffe66b;font-family:ui-monospace,Menlo,monospace}
#v5 .app{background:rgba(10,6,34,.84);border:2px solid #2ee6d6;border-radius:18px;box-shadow:0 0 20px rgba(46,230,214,.5)}#v5 .app .t1{color:#b9c6ee}#v5 .app .t2 b{color:#2ee6d6}
`;
exports.html = `
<i class="sun"></i><i class="grid"></i>
${site()}
<div class="hd"><div class="tag">LƯỢT ${D.luot} · SẴN SÀNG?</div><h1>${D.game.name}</h1></div>
<i class="mi listen nj"></i>
<div class="eq">${range(11, (i) => `<i style="--d:${(.25 + (i * 37 % 10) / 22).toFixed(2)}s;--t:-${(i * .13).toFixed(2)}s"></i>`)}</div>
<div class="cab"><em>BẮT ĐẦU SAU</em>${cd({ pad: 2 })}<div class="seg">${range(20, (i) => `<i style="--i:${i}"></i>`)}</div></div>
${rules()}${gold()}${app()}
<i class="scan"></i>
`;
