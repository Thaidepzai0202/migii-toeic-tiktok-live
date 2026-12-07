// Bầu trời 4 · Thư cảm ơn: phi cơ giấy bay vào giữa màn rồi mở ra thành lá thư (giấy kẻ dòng, dấu bưu điện), chữ hiện dần như đang viết:
// lời cảm ơn, Top 3 trên ba con tem răng cưa, lời cảm ơn người tặng quà viết tay, số liệu, lời hẹn ký tên Ninja Migii; Ninja ôm cuộn giấy đứng cạnh thư.
const { D, LV, cu, STATS, cta, PLANE, MEDAL, range, rnd, esc } = require('./chung');

exports.name = 'Thư cảm ơn';
exports.note = 'Phi cơ giấy bay vào rồi mở ra thành lá thư, chữ hiện dần như đang viết tay: lời cảm ơn, Top 3 trên ba con tem, người tặng quà, số liệu, lời hẹn ký tên Ninja Migii. Phi cơ giấy bay quanh.';
exports.css = `
.pp{position:absolute;left:0;top:0;width:150px;height:112px;z-index:12;filter:drop-shadow(0 10px 12px rgba(13,60,120,.35));animation:t4Pp 1.3s cubic-bezier(.4,0,.6,1) both}
.pp svg{width:100%;height:100%}
@keyframes t4Pp{0%{transform:translate(-200px,320px) rotate(-10deg) scale(.8)}60%{transform:translate(420px,640px) rotate(8deg) scale(1.3);opacity:1}100%{transform:translate(470px,760px) rotate(0) scale(3.2);opacity:0}}
.lt{position:absolute;left:62px;right:62px;top:282px;height:1130px;z-index:8;perspective:1600px}
.paper{position:absolute;inset:0;border-radius:18px;transform-origin:50% 0;animation:t4Open 1s cubic-bezier(.2,.8,.3,1.1) 1.05s both;
  background:linear-gradient(180deg,rgba(13,60,120,.06),transparent 6% 94%,rgba(13,60,120,.06)),repeating-linear-gradient(180deg,transparent 0 58px,#d4e8fd 58px 60px) 0 34px,linear-gradient(180deg,#fffefa,#f6fbff);
  box-shadow:0 30px 60px rgba(13,60,120,.3),0 0 0 1px rgba(13,60,120,.08);transform:rotate(-1deg)}
.paper::before{content:'';position:absolute;left:0;right:0;top:33%;height:2px;background:linear-gradient(90deg,transparent,rgba(13,60,120,.08),transparent)}
.paper::after{content:'';position:absolute;left:0;right:0;top:66%;height:2px;background:linear-gradient(90deg,transparent,rgba(13,60,120,.08),transparent)}
@keyframes t4Open{0%{opacity:0;transform:rotate(-1deg) rotateX(-88deg) scaleY(.2)}50%{opacity:1}100%{opacity:1;transform:rotate(-1deg)}}
.pm{position:absolute;right:34px;top:24px;width:150px;height:150px;border-radius:50%;border:4px double rgba(21,101,192,.55);display:grid;place-items:center;text-align:center;color:rgba(21,101,192,.7);font-size:17px;font-weight:800;letter-spacing:.06em;line-height:1.2;transform:rotate(14deg)}
.pm::after{content:'';position:absolute;left:-60px;right:-20px;top:50%;height:22px;margin-top:-11px;background:repeating-linear-gradient(180deg,rgba(21,101,192,.35) 0 3px,transparent 3px 7px);z-index:-1}
.cn{position:absolute;inset:0;padding:38px 56px 0;transform:rotate(-1deg)}
.w{opacity:0;clip-path:inset(0 100% 0 0);animation:t4Write var(--d,.9s) steps(24) var(--t) forwards}
@keyframes t4Write{to{opacity:1;clip-path:inset(0 0 0 0)}}
.hand{font-family:'Dancing Script',cursive;font-weight:700;color:#1565c0}
.cn .hi{font-size:66px;line-height:1.1}
.cn h1{font-size:46px;font-weight:800;color:#0d3c78;line-height:1.2;margin-top:6px;max-width:740px}.cn h1 b{color:#1565c0}
.cn .ld{font-size:29px;color:#4b6482;margin-top:6px}
.cn h4{font-size:29px;font-weight:800;color:#0d3c78;margin-top:22px}
.stp{display:flex;justify-content:center;gap:34px;margin-top:14px;height:228px}
.st{position:relative;width:232px;height:212px;padding:12px;background:#fff;filter:drop-shadow(0 8px 10px rgba(13,60,120,.25));
  -webkit-mask:linear-gradient(#000 0 0) center/calc(100% - 20px) calc(100% - 20px) no-repeat,radial-gradient(circle 8px at 12px 12px,transparent 96%,#000) -12px -12px/24px 24px;mask:linear-gradient(#000 0 0) center/calc(100% - 20px) calc(100% - 20px) no-repeat,radial-gradient(circle 8px at 12px 12px,transparent 96%,#000) -12px -12px/24px 24px;
  animation:t4Stamp .55s cubic-bezier(.3,1.6,.5,1) var(--t) both}
.st > div{position:relative;height:100%;border-radius:4px;background:linear-gradient(160deg,#3d9df2,#1565c0);color:#fff;text-align:center;padding-top:14px;overflow:hidden}
.st > div::after{content:'';position:absolute;right:-30px;bottom:-40px;width:130px;height:130px;border-radius:50%;background:rgba(255,255,255,.12)}
.st i{display:block;width:62px;height:62px;margin:0 auto;border-radius:50%;background:var(--mg);font-family:'Migii Serif',serif;font-size:36px;line-height:62px;box-shadow:0 0 0 4px rgba(255,255,255,.85);text-shadow:0 2px 0 rgba(0,0,0,.25)}
.st b{display:block;font-size:29px;margin-top:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 8px}.st span{font-size:22px;font-weight:700;color:#d4e8fd}
@keyframes t4Stamp{from{opacity:0;transform:scale(1.8) rotate(var(--r))}to{opacity:1;transform:rotate(var(--r))}}
.gf{font-size:44px;line-height:1.25;margin-top:16px}
.gf small{font-family:"Avenir Next","Be Vietnam Pro",sans-serif;font-size:29px;font-weight:800;color:#0d3c78;margin-right:8px}
.sr{display:flex;gap:30px;margin-top:20px;font-size:27px;color:#4b6482}.sr div{display:flex;align-items:baseline;gap:8px}.sr b{font-size:44px;color:#1565c0;line-height:1}
.sig{margin-top:22px;font-size:58px;line-height:1.1}.sig small{display:block;font-size:40px;color:#4b6482;text-align:right;margin-right:240px}
.nj{position:absolute;right:14px;top:1196px;width:250px;height:250px;z-index:9;background:url(${LV('ic_score_90_character.png')}) center/contain no-repeat;animation:kIn .8s 4.2s both,t4Bob 2.6s ease-in-out 5s infinite alternate}
@keyframes t4Bob{from{transform:rotate(-4deg)}to{transform:rotate(4deg) translateY(-12px)}}
.fpp{position:absolute;left:0;width:70px;height:52px;z-index:5;opacity:.9;animation:t4Fly var(--d) linear var(--t) infinite}
.fpp svg{width:100%;height:100%}
@keyframes t4Fly{0%{transform:translate(-120px,0) rotate(8deg)}50%{transform:translate(540px,-60px) rotate(-6deg)}100%{transform:translate(1200px,20px) rotate(8deg)}}
.cta{position:absolute;left:56px;right:56px;top:1446px;height:146px;background:#fff;border-radius:40px;display:flex;align-items:center;gap:24px;padding:0 30px;box-shadow:0 14px 30px rgba(13,60,120,.2);z-index:10}
.cta img{width:92px;height:92px;border-radius:24px;flex:none}
.cta .t1{font-size:37px;font-weight:800;color:#0d3c78}.cta .t1 b{color:#1565c0}.cta .t2{font-size:23px;color:#4b6482;margin-top:4px;padding-right:160px}.cta .t2 b{color:#1565c0}
`;
exports.html = `
${range(4, (i) => `<i class="fpp" style="top:${[300, 1250, 700, 1640][i]}px;--d:${[11, 14, 17, 13][i]}s;--t:-${[2, 7, 11, 4][i]}s">${PLANE()}</i>`)}
<i class="pp">${PLANE()}</i>
<div class="lt"><div class="paper"><i class="pm">MIGII TOEIC<br>★ LIVE ★<br>07 · 12</i><div class="cn">
<div class="hand hi w" style="--t:1.8s">Gửi cả nhà thân mến,</div>
<h1 class="w" style="--t:2.4s;--d:1.1s">Cảm ơn mọi người đã chơi cùng <b>Migii TOEIC!</b></h1>
<div class="ld w" style="--t:3.3s">Phiên live hôm nay đến đây là hết rồi.</div>
<h4 class="w" style="--t:3.8s;--d:.6s">Ba bạn xuất sắc nhất hôm nay:</h4>
<div class="stp">${[2, 1, 3].map((r, k) => { const p = D.top[r - 1]; return `<div class="st" style="--t:${(4.2 + k * .25).toFixed(2)}s;--r:${[-4, 2, -2][k]}deg;--mg:${MEDAL[r - 1]}"><div><i>${r}</i><b>${esc(p.name)}</b><span>${p.score} điểm</span></div></div>`; }).join('')}</div>
<div class="gf hand w" style="--t:5.1s;--d:1.3s"><small>Cảm ơn quà của</small>${D.gifters.map(esc).join(', ')} ♥</div>
<div class="sr w" style="--t:6.2s;--d:.8s">${STATS.map(([n, l], i) => `<div>${cu(n, 6.3 + i * .1)}<span>${l}</span></div>`).join('')}</div>
<div class="sig hand w" style="--t:7s;--d:1.1s">Hẹn gặp lại ${D.next}!<small>— Ninja Migii</small></div>
</div></div></div>
<div class="nj"></div>
${cta(4)}
`;
