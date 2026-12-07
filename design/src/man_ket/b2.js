// Đại dương 2 · Rương báu: rương gỗ viền vàng dưới đáy biển mở nắp, ánh vàng toả lên, xu vàng văng ra; ba đồng xu lớn vàng / bạc / đồng mang Top 3
// bay lên rồi xoay lật, tên người tặng quà trên hạt ngọc trai ánh xà cừ, số liệu trên ba viên ngọc. Chữ cảm ơn ánh vàng.
const { D, LV, cu, STATS, cta, MEDAL, range, rnd, esc, chars } = require('./chung');

const COIN = [[1, 540, 506, 236, 1.5], [2, 230, 574, 186, 1.7], [3, 850, 574, 186, 1.9]]; // [hạng, tâm x, trên, cỡ, giây bay ra]
exports.name = 'Rương báu';
exports.note = 'Rương báu dưới đáy biển mở nắp, ánh vàng toả lên, xu vàng văng ra; ba đồng xu vàng / bạc / đồng mang Top 3 bay lên rồi xoay lật. Người tặng quà trên hạt ngọc trai, số liệu trên ba viên ngọc.';
exports.css = `
.dim{position:absolute;inset:0;background:radial-gradient(70% 40% at 50% 52%,rgba(255,210,90,.28),transparent 70%),linear-gradient(180deg,rgba(3,40,45,.35),rgba(3,40,45,.1) 40%,rgba(3,40,45,.4));z-index:1}
.ttl{position:absolute;left:0;right:0;top:276px;text-align:center;z-index:8}
.ttl h1{font-family:'Migii Serif',serif;font-size:106px;line-height:1.04;color:transparent;background:linear-gradient(120deg,#8a6508 0%,#d9a520 20%,#fff1a8 34%,#e3b62c 50%,#9a7209 66%,#ffe07a 82%,#c9971a 100%);background-size:240% 100%;-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 5px 0 #0a4f55) drop-shadow(0 0 18px rgba(255,210,90,.55));animation:kIn .8s .1s both,b2Foil 3.6s linear 1s infinite}
@keyframes b2Foil{from{background-position:240% 0}to{background-position:0 0}}
.ttl h2{font-size:46px;font-weight:800;color:#fff;margin-top:2px;text-shadow:0 4px 0 rgba(10,79,85,.6)}
.ttl p{display:inline-block;margin-top:10px;font-size:26px;font-weight:700;color:#fff;background:rgba(255,255,255,.2);border:2px solid rgba(255,255,255,.6);border-radius:40px;padding:6px 24px}
/* rương */
.ch{position:absolute;left:340px;top:884px;width:400px;height:176px;z-index:7;perspective:900px;animation:kIn .8s .3s both}
.ch .bd{position:absolute;inset:0;border-radius:14px 14px 22px 22px;background:linear-gradient(90deg,transparent 0 12%,#e3b62c 12% 16%,transparent 16% 84%,#e3b62c 84% 88%,transparent 88%),repeating-linear-gradient(180deg,#8a5a2b 0 38px,#6b421c 38px 42px),#8a5a2b;box-shadow:inset 0 -14px 20px rgba(0,0,0,.35),0 20px 30px rgba(3,30,34,.5),0 0 0 5px #c9971a}
.ch .lk{position:absolute;left:50%;top:22px;width:56px;height:66px;margin-left:-28px;border-radius:10px 10px 22px 22px;background:linear-gradient(180deg,#fff1a8,#e3b62c 50%,#9a7209);box-shadow:0 4px 8px rgba(0,0,0,.35)}
.ch .lk::after{content:'';position:absolute;left:50%;top:22px;width:14px;height:24px;margin-left:-7px;border-radius:7px 7px 3px 3px;background:#3a2408}
.ch .ld{position:absolute;left:-6px;right:-6px;top:-78px;height:84px;border-radius:120px 120px 10px 10px / 70px 70px 10px 10px;transform-origin:50% 100%;
  background:linear-gradient(90deg,transparent 0 12%,#e3b62c 12% 16%,transparent 16% 84%,#e3b62c 84% 88%,transparent 88%),linear-gradient(180deg,#a36f3c,#6b421c);box-shadow:0 0 0 5px #c9971a,inset 0 10px 16px rgba(255,255,255,.18);
  animation:b2Lid .9s cubic-bezier(.3,1.5,.5,1) 1s both}
@keyframes b2Lid{from{transform:rotateX(0)}to{transform:rotateX(-118deg)}}
.ch .gold{position:absolute;left:24px;right:24px;top:-26px;height:48px;border-radius:50%;background:radial-gradient(60% 70% at 50% 40%,#fff6c8,#f1c232 50%,#b8860b);box-shadow:0 0 50px 20px rgba(255,210,90,.6);opacity:0;animation:kIn .6s 1.2s both}
.beam{position:absolute;left:300px;top:380px;width:480px;height:540px;z-index:6;background:linear-gradient(0deg,rgba(255,225,120,.85),rgba(255,225,120,.25) 50%,transparent);clip-path:polygon(32% 100%,68% 100%,100% 0,0 0);opacity:0;animation:b2Beam 1s ease-out 1.2s forwards,b2Flick 2.2s ease-in-out 2.2s infinite alternate}
@keyframes b2Beam{to{opacity:.75}}
@keyframes b2Flick{from{opacity:.55}to{opacity:.85}}
.spk{position:absolute;width:var(--s);height:var(--s);background:#fff3b0;clip-path:polygon(50% 0,58% 42%,100% 50%,58% 58%,50% 100%,42% 58%,0 50%,42% 42%);z-index:7;opacity:0;animation:b2Spk var(--d) ease-in-out var(--t) infinite}
@keyframes b2Spk{0%,100%{transform:scale(0) rotate(0);opacity:0}50%{transform:scale(1) rotate(45deg);opacity:1}}
/* xu nhỏ văng ra */
.cn{position:absolute;left:540px;top:880px;z-index:7;opacity:0}
.cn b{display:block;width:var(--s);height:calc(var(--s)*.9);margin:calc(var(--s)/-2);border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff6c8,#f1c232 55%,#b8860b);box-shadow:0 0 10px rgba(255,210,90,.8)}
.cn{animation:b2Cx var(--d) linear var(--t) both}.cn b{animation:b2Cy var(--d) linear var(--t) both,b2Flip .4s linear infinite}
@keyframes b2Cx{0%{transform:translateX(0);opacity:1}90%{opacity:1}100%{transform:translateX(var(--x));opacity:0}}
@keyframes b2Cy{0%{transform:translateY(0);animation-timing-function:cubic-bezier(.2,.7,.4,1)}45%{transform:translateY(var(--y));animation-timing-function:cubic-bezier(.6,0,.9,.5)}100%{transform:translateY(300px)}}
@keyframes b2Flip{50%{scale:.25 1}}
/* ba đồng xu lớn */
.big{position:absolute;width:var(--s);margin-left:calc(var(--s)/-2);text-align:center;z-index:8;animation:b2Out 1.1s cubic-bezier(.2,.9,.3,1.2) var(--t) both}
@keyframes b2Out{from{opacity:0;transform:translate(calc(540px - var(--x)),calc(880px - var(--y))) scale(.2)}to{opacity:1;transform:none}}
.big .cf{position:relative;width:var(--s);height:var(--s);border-radius:50%;display:grid;place-items:center;background:var(--mg);box-shadow:inset 0 0 0 10px rgba(255,255,255,.35),inset 0 -14px 24px rgba(0,0,0,.25),0 0 40px rgba(255,220,120,.55),0 16px 26px rgba(3,30,34,.45);animation:b2Spin 4s ease-in-out calc(var(--t) + 1.1s) infinite}
.big .cf::before{content:'';position:absolute;inset:16%;border-radius:50%;border:4px dashed rgba(255,255,255,.55)}
.big .cf b{font-family:'Migii Serif',serif;font-size:calc(var(--s)*.42);color:#fff;text-shadow:0 4px 0 rgba(0,0,0,.25)}
@keyframes b2Spin{0%,70%,100%{transform:none}82%{transform:scaleX(.1)}94%{transform:scaleX(1)}}
.big .rb{display:inline-block;margin-top:10px;padding:6px 22px 8px;border-radius:14px;background:#0f4f46;box-shadow:0 0 0 3px #e3b62c,0 8px 14px rgba(3,30,34,.4);max-width:300px}
.big .rb b{display:block;font-size:31px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.big .rb span{font-size:23px;font-weight:700;color:#ffe07a}
/* ngọc trai */
.gh{position:absolute;left:0;right:0;top:1086px;text-align:center;font-size:30px;font-weight:800;color:#ffe07a;text-shadow:0 3px 0 rgba(10,79,85,.6);z-index:8}
.prl{position:absolute;left:46px;right:46px;top:1136px;display:flex;flex-wrap:wrap;justify-content:center;gap:12px;z-index:8}
.prl span{position:relative;overflow:hidden;font-size:26px;font-weight:800;color:#0f4f46;border-radius:30px;padding:7px 24px;background:radial-gradient(80% 120% at 30% 20%,#fff,#f3ecff 40%,#d9f5ef 75%,#c3e6f5);box-shadow:inset 0 -4px 8px rgba(0,80,80,.15),0 6px 12px rgba(3,30,34,.3);animation:kPop .6s cubic-bezier(.3,1.7,.5,1) var(--t) both}
.prl span::after{content:'';position:absolute;top:0;bottom:0;left:0;width:40px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.9),transparent);animation:b2Sh 3s ease-in-out calc(var(--i)*.3s + 2s) infinite}
@keyframes b2Sh{0%,60%{transform:translateX(-60px) skewX(-18deg)}100%{transform:translateX(260px) skewX(-18deg)}}
/* ba viên ngọc */
.stats{position:absolute;left:56px;right:56px;top:1270px;display:flex;justify-content:space-between;z-index:8}
.gem{width:304px;height:144px;border-radius:30px;text-align:center;padding-top:62px;position:relative;background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.55);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);animation:kIn .8s var(--t) both}
.gem i{position:absolute;left:50%;top:-30px;width:76px;height:76px;margin-left:-38px;clip-path:polygon(50% 0,100% 38%,50% 100%,0 38%);background:linear-gradient(135deg,#fff 0,var(--c) 40%,var(--d) 100%);filter:drop-shadow(0 0 12px var(--c));animation:b2Gem 2s ease-in-out infinite alternate}
@keyframes b2Gem{to{transform:translateY(-6px) rotate(8deg)}}
.gem b{display:block;font-size:50px;line-height:1;color:#fff;text-shadow:0 3px 0 rgba(10,79,85,.5)}.gem span{font-size:22px;font-weight:700;color:#e6fffa}
.cta{position:absolute;left:56px;right:56px;top:1440px;height:150px;background:rgba(255,255,255,.95);border-radius:40px;display:flex;align-items:center;gap:24px;padding:0 30px;box-shadow:0 0 0 3px #e3b62c,0 14px 30px rgba(3,50,54,.35);z-index:8}
.cta img{width:94px;height:94px;border-radius:24px;flex:none}
.cta .t1{font-size:38px;font-weight:800;color:#0f4f46}.cta .t1 b{color:#b8860b}.cta .t2{font-size:24px;color:#506762;margin-top:4px}.cta .t2 b{color:#1c7a6c}
`;
exports.html = `
<i class="dim"></i>
<i class="beam"></i>
${range(16, (i) => `<i class="spk" style="left:${Math.round(260 + rnd(i, 2) * 560)}px;top:${Math.round(420 + rnd(i, 4) * 520)}px;--s:${Math.round(18 + rnd(i, 6) * 30)}px;--d:${(1.6 + rnd(i, 8) * 2).toFixed(1)}s;--t:${(1.4 + rnd(i, 3) * 3).toFixed(1)}s"></i>`)}
<div class="ttl"><h1>Cảm ơn mọi người!</h1><h2 class="in" style="--t:.5s">đã chơi cùng Migii TOEIC</h2><p class="in" style="--t:.8s">Phiên live hôm nay đến đây là hết rồi</p></div>
<div class="ch"><i class="ld"></i><i class="gold"></i><i class="bd"></i><i class="lk"></i></div>
${range(22, (i) => `<i class="cn" style="--x:${Math.round(rnd(i, 3) * 900 - 450)}px;--y:-${Math.round(260 + rnd(i, 5) * 420)}px;--s:${Math.round(22 + rnd(i, 7) * 22)}px;--d:${(1.3 + rnd(i, 9) * .6).toFixed(2)}s;--t:${(1.2 + rnd(i, 11) * .9).toFixed(2)}s"><b></b></i>`)}
${COIN.map(([r, x, y, s, t]) => { const p = D.top[r - 1]; return `<div class="big" style="left:${x}px;top:${y}px;--x:${x}px;--y:${y}px;--s:${s}px;--t:${t}s;--mg:${MEDAL[r - 1]}"><div class="cf"><b>${r}</b></div><div class="rb"><b>${esc(p.name)}</b><span>${p.score} điểm</span></div></div>`; }).join('')}
<div class="gh in" style="--t:2.4s">💝 Cảm ơn những bạn đã tặng quà</div>
<div class="prl">${D.gifters.map((g, i) => `<span style="--t:${(2.6 + i * .12).toFixed(2)}s;--i:${i}">${esc(g)}</span>`).join('')}</div>
<div class="stats">${STATS.map(([n, l], i) => `<div class="gem" style="--t:${(3.1 + i * .15).toFixed(2)}s;--c:${['#5ef0c8', '#6ab8ff', '#d48cff'][i]};--d:${['#0f8a6a', '#1d5fb8', '#7a2fb8'][i]}"><i></i>${cu(n, 3.3 + i * .15)}<span>${l}</span></div>`).join('')}</div>
${cta(3.6)}
`;
