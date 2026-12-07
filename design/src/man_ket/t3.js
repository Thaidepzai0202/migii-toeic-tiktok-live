// Bầu trời 3 · Sân bay: "Cảm ơn quý khách đã bay cùng Migii TOEIC", bảng giờ bay lật chữ báo chuyến tiếp theo (giờ hẹn phiên sau), Top 3 trên ba vé
// máy bay (hạng = số ghế, có mã vạch), người tặng quà là "hành khách VIP" trên thẻ hành lý đung đưa, phi cơ cất cánh ngang trời.
const { D, LV, cu, STATS, cta, PLANE, MEDAL, range, rnd, esc } = require('./chung');

const ROWS = [['GIỜ BAY', D.next.toUpperCase()], ['HÃNG', 'MIGII TOEIC'], ['TRẠNG THÁI', 'HẸN GẶP LẠI']];
const flap = (t, t0) => [...t].map((c, i) => c === ' ' ? '<i class="sp"></i>' : `<i class="fp" style="--t:${(t0 + i * .06 + rnd(i, t0 * 10) * .15).toFixed(2)}s">${esc(c)}</i>`).join('');
exports.name = 'Sân bay';
exports.note = 'Bảng giờ bay lật chữ báo chuyến tiếp theo (giờ hẹn phiên sau), Top 3 trên ba vé máy bay có số ghế và mã vạch, người tặng quà là "hành khách VIP" trên thẻ hành lý đung đưa, phi cơ cất cánh ngang trời.';
exports.css = `
.ttl{position:absolute;left:70px;top:276px;color:#fff;z-index:8}
.ttl h1{font-family:'Migii Serif',serif;font-size:82px;line-height:1.02;text-shadow:0 6px 0 #1565c0,0 16px 30px rgba(13,60,120,.4)}
.ttl h2{font-size:44px;font-weight:800;margin-top:6px;text-shadow:0 4px 0 rgba(21,101,192,.7)}.ttl h2 b{color:#fff8c2}
.ttl p{display:inline-block;margin-top:12px;font-size:26px;font-weight:700;color:#0d3c78;background:rgba(255,255,255,.9);border-radius:40px;padding:7px 24px}
.nj{position:absolute;right:34px;top:300px;width:190px;height:190px;z-index:8;background:url(${LV('ic_ninja_1.png')}) center/contain no-repeat;transform-origin:50% 90%;animation:kIn .8s .5s both,t3Wave 1.1s ease-in-out 1.3s infinite alternate}
@keyframes t3Wave{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}
/* phi cơ cất cánh */
.jet{position:absolute;left:0;top:0;width:220px;height:166px;z-index:4;opacity:.95;filter:drop-shadow(0 14px 14px rgba(13,60,120,.3));animation:t3Jet 9s cubic-bezier(.5,0,.7,1) 1s infinite}
.jet svg{width:100%;height:100%}
.jet::after{content:'';position:absolute;right:88%;top:52%;width:600px;height:6px;border-radius:6px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.85))}
@keyframes t3Jet{0%{transform:translate(-300px,1100px) rotate(-22deg)}45%,100%{transform:translate(1300px,420px) rotate(-22deg)}}
/* bảng giờ bay */
.board{position:absolute;left:56px;right:56px;top:522px;background:linear-gradient(180deg,#0e2550,#0a1b3c);border-radius:28px;padding:20px 28px 24px;box-shadow:0 0 0 4px #1b3e78,0 22px 44px rgba(5,20,50,.45);z-index:8}
.board h3{display:flex;align-items:center;gap:12px;font-size:26px;font-weight:800;letter-spacing:.14em;color:#9fd0ff;margin-bottom:12px}
.board h3 svg{width:40px;height:30px}
.board h3 em{margin-left:auto;font-size:24px;letter-spacing:.06em;color:#ffd34d;animation:t3Blink 1s steps(2) infinite}
@keyframes t3Blink{50%{opacity:.25}}
.row{display:flex;align-items:center;height:68px;border-top:2px solid rgba(159,208,255,.18)}
.row > span{width:210px;flex:none;font-size:24px;font-weight:700;color:#9fd0ff;letter-spacing:.06em}
.fl{display:flex;gap:4px;perspective:400px}
.fp,.sp{display:block;width:40px;height:54px}
.fp{position:relative;border-radius:6px;background:linear-gradient(180deg,#1c2f55 0 49%,#0a1730 51%);color:#fff;font:800 34px/54px "Be Vietnam Pro",sans-serif;text-align:center;box-shadow:inset 0 -2px 0 rgba(255,255,255,.08);transform-origin:50% 50%;animation:t3Flip .5s cubic-bezier(.3,1.4,.5,1) var(--t) both,t3Re 9s ease-in-out calc(var(--t) + 6s) infinite}
.fp::after{content:'';position:absolute;left:0;right:0;top:50%;height:2px;background:rgba(0,0,0,.55)}
@keyframes t3Flip{0%{transform:rotateX(-90deg);color:transparent}40%{color:#5d7ab0}100%{transform:none;color:#fff}}
@keyframes t3Re{0%,92%,100%{transform:none}96%{transform:rotateX(-80deg)}}
.row.hi .fp{color:#ffd34d}.row.hi .fp{animation-name:t3Flip,t3Re}
/* vé máy bay */
.pass{position:absolute;top:836px;width:306px;height:296px;z-index:8;border-radius:22px;background:#fff;box-shadow:0 18px 34px rgba(13,60,120,.25);overflow:hidden;
  -webkit-mask:radial-gradient(circle 16px at 0 196px,transparent 96%,#000) left/51% 100% no-repeat,radial-gradient(circle 16px at 100% 196px,transparent 96%,#000) right/51% 100% no-repeat;
  mask:radial-gradient(circle 16px at 0 196px,transparent 96%,#000) left/51% 100% no-repeat,radial-gradient(circle 16px at 100% 196px,transparent 96%,#000) right/51% 100% no-repeat;
  animation:t3Pass .8s cubic-bezier(.2,.9,.3,1.15) var(--t) both,t3Sway 3.6s ease-in-out calc(var(--t) + .8s) infinite alternate}
@keyframes t3Pass{from{opacity:0;transform:translateX(700px) rotate(16deg)}to{opacity:1;transform:rotate(var(--r))}}
@keyframes t3Sway{from{transform:rotate(var(--r)) translateY(0)}to{transform:rotate(var(--r)) translateY(-10px)}}
.pass .hd{height:54px;display:flex;align-items:center;justify-content:space-between;padding:0 18px;background:linear-gradient(90deg,#1565c0,#3d9df2);color:#fff;font-size:19px;font-weight:800;letter-spacing:.08em}
.pass .hd svg{width:32px;height:24px}
.pass .bd{padding:12px 18px 0;display:flex;align-items:center;gap:14px}
.pass .seat{flex:none;width:78px;height:78px;border-radius:50%;display:grid;place-items:center;font-family:'Migii Serif',serif;font-size:44px;color:#fff;background:var(--mg);box-shadow:0 6px 12px rgba(13,60,120,.25);text-shadow:0 2px 0 rgba(0,0,0,.25)}
.pass .who{min-width:0}.pass .who small{display:block;font-size:16px;font-weight:700;color:#7890a8;letter-spacing:.08em}
.pass .who b{display:block;font-size:31px;color:#0d3c78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pass .mt{display:flex;justify-content:space-between;padding:6px 18px 0;font-size:17px;font-weight:700;color:#7890a8;letter-spacing:.06em}.pass .mt b{display:block;font-size:26px;color:#1565c0;letter-spacing:0}
.pass .cut{position:absolute;left:18px;right:18px;top:196px;border-top:3px dashed #d4e8fd}
.pass .bc{position:absolute;left:24px;right:24px;bottom:20px;height:56px;background:repeating-linear-gradient(90deg,#0f2238 0 3px,transparent 3px 6px,#0f2238 6px 10px,transparent 10px 12px,#0f2238 12px 13px,transparent 13px 17px)}
.p1{left:387px;top:818px;z-index:9;box-shadow:0 0 0 5px #f1c232,0 18px 34px rgba(13,60,120,.25)}
/* thẻ hành lý */
.vip{position:absolute;left:0;right:0;top:1148px;text-align:center;font-size:29px;font-weight:800;color:#fff;text-shadow:0 3px 0 rgba(21,101,192,.7),0 8px 20px rgba(13,60,120,.35);z-index:8}
.tags{position:absolute;left:40px;right:40px;top:1200px;display:flex;justify-content:space-between;z-index:8}
.tags span{position:relative;display:block;width:156px;height:66px;padding:0 10px 0 34px;border-radius:10px 16px 16px 10px;background:var(--c);display:grid;place-items:center;font-size:23px;font-weight:800;color:#0d3c78;line-height:1.05;text-align:center;
  clip-path:polygon(16px 0,100% 0,100% 100%,16px 100%,0 50%);transform-origin:8px 50%;box-shadow:0 8px 14px rgba(13,60,120,.2);animation:kPop .6s cubic-bezier(.3,1.7,.5,1) var(--t) both,t3Swing calc(1.8s + var(--i)*.2s) ease-in-out calc(var(--t) + .6s) infinite alternate}
.tags span::before{content:'';position:absolute;left:12px;top:50%;width:12px;height:12px;margin-top:-6px;border-radius:50%;background:#1565c0;box-shadow:0 0 0 3px #fff}
.tags span:nth-child(odd){--c:#fff}.tags span:nth-child(even){--c:#ffe9a8}
@keyframes t3Swing{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
/* số liệu: dải biển chỉ dẫn */
.stats{position:absolute;left:56px;right:56px;top:1300px;height:120px;display:flex;align-items:center;background:#0e2550;border-radius:24px;box-shadow:0 0 0 4px #1b3e78,0 16px 30px rgba(5,20,50,.35);z-index:8}
.stats div{flex:1;text-align:center}.stats div + div{border-left:2px solid rgba(159,208,255,.25)}
.stats b{display:block;font-size:52px;line-height:1.05;color:#ffd34d}.stats span{font-size:22px;font-weight:700;color:#9fd0ff}
.cta{position:absolute;left:56px;right:56px;top:1446px;height:146px;background:#fff;border-radius:40px;display:flex;align-items:center;gap:24px;padding:0 30px;box-shadow:0 14px 30px rgba(13,60,120,.2);z-index:8}
.cta img{width:92px;height:92px;border-radius:24px;flex:none}
.cta .t1{font-size:37px;font-weight:800;color:#0d3c78}.cta .t1 b{color:#1565c0}.cta .t2{font-size:23px;color:#4b6482;margin-top:4px}.cta .t2 b{color:#1565c0}
`;
const BIG_PLANE = '<svg viewBox="0 0 220 166"><path d="M8 96 L200 30 Q216 26 212 40 L196 58 L60 118 Z" fill="#fff"/><path d="M98 76 L150 8 L170 12 L138 66 Z" fill="#d6e9fb"/><path d="M84 104 L120 150 L138 148 L118 96 Z" fill="#b5d5f5"/><path d="M22 92 L8 62 L22 60 L44 86 Z" fill="#d6e9fb"/><circle cx="170" cy="44" r="5" fill="#3d9df2"/><circle cx="150" cy="52" r="5" fill="#3d9df2"/><circle cx="130" cy="60" r="5" fill="#3d9df2"/></svg>';
exports.html = `
<i class="jet">${BIG_PLANE}</i>
<div class="ttl"><h1 class="in" style="--t:.1s">Cảm ơn quý khách</h1><h2 class="in" style="--t:.35s">đã bay cùng <b>Migii TOEIC!</b></h2><p class="in" style="--t:.6s">Phiên live hôm nay đến đây là hết rồi</p></div>
<div class="nj"></div>
<div class="board in" style="--t:.7s"><h3>${PLANE('#9fd0ff', '#6aa8ff', '#3d7fd0')}CHUYẾN BAY TIẾP THEO<em>● ĐÚNG GIỜ</em></h3>${ROWS.map(([l, v], r) => `<div class="row${r === 0 ? ' hi' : ''}"><span>${l}</span><div class="fl">${flap(v, 1 + r * .35)}</div></div>`).join('')}</div>
${[[2, 62, -4, 2.1], [1, 387, 0, 2.4], [3, 712, 4, 2.7]].map(([r, l, rot, t]) => { const p = D.top[r - 1]; return `<div class="pass p${r}" style="left:${l}px;--r:${rot}deg;--t:${t}s;--mg:${MEDAL[r - 1]}"><div class="hd">BOARDING PASS${PLANE()}</div><div class="bd"><i class="seat">${r}</i><div class="who"><small>HÀNH KHÁCH</small><b>${esc(p.name)}</b></div></div><div class="mt"><div>GHẾ<b>${r}A</b></div><div>HẠNG<b>Top ${r}</b></div><div>ĐIỂM<b>${p.score}</b></div></div><i class="cut"></i><i class="bc"></i></div>`; }).join('')}
<div class="vip in" style="--t:3s">🎁 Hành khách VIP: cảm ơn những bạn đã tặng quà</div>
<div class="tags">${D.gifters.map((g, i) => `<span style="--t:${(3.2 + i * .12).toFixed(2)}s;--i:${i}">${esc(g)}</span>`).join('')}</div>
<div class="stats in" style="--t:3.5s">${STATS.map(([n, l], i) => `<div>${cu(n, 3.7 + i * .15)}<span>${l}</span></div>`).join('')}</div>
${cta(3.8)}
`;
