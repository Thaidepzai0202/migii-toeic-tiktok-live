// Đại dương 3 · Cá voi: cá voi lớn bơi vào giữa màn, vẫy đuôi, phun nước thành vòi có giọt bắn; Top 3 ngồi trên lưng cá voi (huy hiệu + tên),
// tên người tặng quà trong những con sứa phát sáng nhấp nhô, xúc tu đung đưa; số liệu trong ba bong bóng kính.
const { D, LV, cu, initial, STATS, cta, MEDAL, range, rnd, esc, chars } = require('./chung');

exports.name = 'Cá voi';
exports.note = 'Cá voi lớn bơi vào, vẫy đuôi, phun vòi nước có giọt bắn; Top 3 ngồi trên lưng cá voi. Tên người tặng quà trong những con sứa phát sáng nhấp nhô, xúc tu đung đưa. Số liệu trong ba bong bóng kính.';
exports.css = `
.ttl{position:absolute;left:0;right:0;top:266px;text-align:center;color:#fff;z-index:8}
.ttl h1{font-family:'Migii Serif',serif;font-size:88px;line-height:1.04;text-shadow:0 6px 0 rgba(10,79,85,.6),0 0 40px rgba(255,255,255,.35)}
.ttl h1 .ch{display:inline-block;animation:kIn .7s cubic-bezier(.2,.9,.3,1.3) calc(.1s + var(--i)*.05s) both,b3Ch 3s ease-in-out calc(1s + var(--i)*-.4s) infinite alternate}
@keyframes b3Ch{from{transform:translateY(-8px) rotate(-3deg)}to{transform:translateY(8px) rotate(3deg)}}
.ttl h2{font-size:40px;font-weight:800;text-shadow:0 4px 0 rgba(10,79,85,.6)}.ttl h2 b{color:#fff3b0}
.ttl p{display:inline-block;margin-top:6px;font-size:24px;font-weight:700;background:rgba(255,255,255,.2);border:2px solid rgba(255,255,255,.6);border-radius:40px;padding:5px 22px}
/* cá voi */
.wh{position:absolute;left:150px;top:690px;width:760px;height:330px;z-index:7;animation:b3Swim 2s cubic-bezier(.2,.8,.3,1) .2s both}
.wh > i{position:absolute;inset:0;animation:b3Bob 3.4s ease-in-out 2.2s infinite alternate}
@keyframes b3Swim{from{transform:translateX(1000px)}to{transform:none}}
@keyframes b3Bob{from{transform:translateY(-10px) rotate(-1.5deg)}to{transform:translateY(12px) rotate(1.5deg)}}
.wb{position:absolute;left:120px;top:40px;width:620px;height:270px;border-radius:52% 48% 42% 58% / 62% 58% 42% 38%;background:radial-gradient(60% 50% at 40% 30%,#6cc3e6,#2f8fc4 55%,#1c6496);box-shadow:inset -30px -26px 50px rgba(8,40,70,.4)}
.wb::before{content:'';position:absolute;left:60px;right:40px;bottom:-4px;height:120px;border-radius:0 0 50% 50% / 0 0 100% 100%;background:repeating-linear-gradient(180deg,#f3e6cf 0 14px,#e2cfae 14px 18px)}
.eye{position:absolute;left:600px;top:150px;width:30px;height:34px;border-radius:50%;background:#0d2a3a;box-shadow:inset 6px -6px 0 0 #0d2a3a,inset 10px 8px 0 -4px #fff}
.eye{animation:b3Blink 4s steps(1) 2s infinite}
@keyframes b3Blink{0%,92%,100%{transform:none}94%{transform:scaleY(.1)}}
.blush{position:absolute;left:560px;top:196px;width:44px;height:22px;border-radius:50%;background:rgba(255,140,150,.55)}
.smile{position:absolute;left:620px;top:198px;width:70px;height:34px;border-bottom:5px solid #0d2a3a;border-radius:0 0 50% 50%}
.fin{position:absolute;left:440px;top:230px;width:110px;height:56px;border-radius:50% 50% 50% 50% / 60% 60% 40% 40%;background:#1c6496;transform-origin:10% 20%;animation:b3Fin 1.1s ease-in-out infinite alternate}
@keyframes b3Fin{from{transform:rotate(10deg)}to{transform:rotate(40deg)}}
.tail{position:absolute;left:52px;top:66px;width:170px;height:150px;transform-origin:100% 70%;animation:b3Tail 1.2s ease-in-out infinite alternate}
.tail::before,.tail::after{content:'';position:absolute;width:110px;height:58px;border-radius:50% 10% 50% 50%;background:#2f8fc4}
.tail::before{left:0;top:10px;transform:rotate(-24deg)}.tail::after{left:10px;top:76px;transform:rotate(24deg);border-radius:50% 50% 10% 50%}
@keyframes b3Tail{from{transform:rotate(-12deg)}to{transform:rotate(12deg)}}
/* vòi nước */
.sp{position:absolute;left:548px;top:-84px;width:100px;height:140px;transform-origin:50% 100%;animation:b3Spout 2.6s ease-out 1.6s infinite}
.sp::before{content:'';position:absolute;left:38px;bottom:0;width:24px;height:120px;border-radius:12px;background:linear-gradient(0deg,rgba(255,255,255,.95),rgba(200,250,245,.4))}
.sp::after{content:'';position:absolute;left:0;top:-10px;width:100px;height:60px;border-radius:50%;background:radial-gradient(circle at 30% 40%,#fff 0 20%,transparent 22%),radial-gradient(circle at 70% 40%,#fff 0 18%,transparent 20%),radial-gradient(circle at 50% 70%,#e8fffb 0 25%,transparent 27%)}
@keyframes b3Spout{0%{transform:scaleY(0);opacity:0}15%{transform:scaleY(1.1);opacity:1}55%{transform:scaleY(1);opacity:1}80%,100%{transform:scaleY(.2);opacity:0}}
.dp{position:absolute;left:598px;top:-60px;width:14px;height:18px;border-radius:50% 50% 50% 50% / 62% 62% 38% 38%;background:#e8fffb;opacity:0;animation:b3Drop 2.6s ease-out var(--t) infinite}
@keyframes b3Drop{0%,15%{transform:translate(0,0);opacity:0}20%{opacity:1}60%,100%{transform:translate(var(--x),120px);opacity:0}}
/* Top 3 trên lưng */
.rd{position:absolute;top:var(--y);left:var(--x);width:220px;margin-left:-110px;text-align:center;z-index:2;animation:kPop .7s cubic-bezier(.3,1.7,.5,1) var(--t) both}
.rd .av{position:relative;width:var(--s);height:var(--s);margin:0 auto;border-radius:50%;display:grid;place-items:center;font-size:calc(var(--s)*.44);font-weight:800;color:#fff;background:linear-gradient(160deg,#48bcaa,#1c7a6c);box-shadow:0 0 0 7px var(--m),0 10px 18px rgba(3,30,34,.35);animation:b3Hop 2.4s cubic-bezier(.3,1.6,.5,1) calc(var(--t) + 1s) infinite}
@keyframes b3Hop{0%,72%,100%{transform:none}82%{transform:translateY(-16px)}}
.rd .av em{position:absolute;right:-12px;top:-10px;width:48px;height:48px;border-radius:50%;background:var(--mg);font-family:'Migii Serif',serif;font-size:28px;line-height:48px;color:#fff;box-shadow:0 0 0 4px #fff;font-style:normal}
.rd .pl{display:inline-block;margin-top:8px;background:#fff;border-radius:18px;padding:4px 18px 6px;box-shadow:0 8px 14px rgba(3,30,34,.3);max-width:220px}
.rd .pl b{display:block;font-size:28px;color:#0f4f46;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rd .pl span{font-size:21px;font-weight:700;color:#1c7a6c}
/* sứa */
.gh{position:absolute;left:0;right:0;top:1004px;text-align:center;font-size:30px;font-weight:800;color:#fff;text-shadow:0 3px 0 rgba(10,79,85,.6);z-index:8}
.jl{position:absolute;left:24px;right:24px;top:1052px;display:flex;justify-content:space-around;z-index:8}
.jl > div{position:relative;width:162px;height:176px;animation:kPop .7s cubic-bezier(.3,1.7,.5,1) var(--t) both,b3Jb calc(2.4s + var(--i)*.3s) ease-in-out calc(var(--t) + .7s) infinite alternate}
@keyframes b3Jb{from{transform:translateY(-10px)}to{transform:translateY(12px)}}
.bell{position:absolute;left:0;top:0;width:162px;height:108px;border-radius:50% 50% 22% 22% / 78% 78% 22% 22%;display:grid;place-items:center;padding:16px 8px 0;font-size:24px;font-weight:800;color:#3a1050;text-align:center;line-height:1.1;
  background:radial-gradient(70% 70% at 40% 30%,rgba(255,255,255,.95),var(--c) 60%,var(--d));box-shadow:0 0 26px var(--c),inset 0 -8px 14px rgba(255,255,255,.4);transform-origin:50% 100%;animation:b3Pulse 1.3s ease-in-out infinite alternate}
@keyframes b3Pulse{from{transform:scale(1,1)}to{transform:scale(1.06,.9)}}
.tt{position:absolute;top:98px;width:8px;height:72px;border-radius:4px;background:linear-gradient(180deg,var(--c),transparent);transform-origin:50% 0;animation:b3Tt 1.2s ease-in-out var(--k) infinite alternate}
@keyframes b3Tt{from{transform:rotate(-10deg) skewX(-8deg)}to{transform:rotate(10deg) skewX(8deg)}}
/* số liệu */
.stats{position:absolute;left:56px;right:56px;top:1254px;display:flex;justify-content:space-between;z-index:8}
.bb3{width:300px;height:156px;border-radius:78px;text-align:center;padding-top:32px;border:3px solid rgba(255,255,255,.7);background:radial-gradient(circle at 26% 24%,rgba(255,255,255,.75) 0 7%,rgba(255,255,255,.2) 9% 60%,rgba(255,255,255,.08));animation:kIn .8s var(--t) both,b3Jb calc(2.8s + var(--i)*.4s) ease-in-out calc(var(--t) + .8s) infinite alternate}
.bb3 b{display:block;font-size:52px;line-height:1;color:#fff;text-shadow:0 3px 0 rgba(10,79,85,.55)}.bb3 span{font-size:22px;font-weight:700;color:#e6fffa}
.cta{position:absolute;left:56px;right:56px;top:1440px;height:150px;background:rgba(255,255,255,.95);border-radius:40px;display:flex;align-items:center;gap:24px;padding:0 30px;box-shadow:0 14px 30px rgba(3,50,54,.35);z-index:8}
.cta img{width:94px;height:94px;border-radius:24px;flex:none}
.cta .t1{font-size:38px;font-weight:800;color:#0f4f46}.cta .t1 b{color:#1c7a6c}.cta .t2{font-size:24px;color:#506762;margin-top:4px}.cta .t2 b{color:#1c7a6c}
`;
const JC = [['#ffb3d9', '#d45fa0'], ['#c9b3ff', '#8a5fd4'], ['#a8f0ff', '#3fb3d4'], ['#ffd0a8', '#e08a4a'], ['#b3ffd9', '#3fc48a'], ['#ffc9c9', '#e06a6a']];
exports.html = `
<div class="ttl"><h1>${chars('Cảm ơn mọi người!')}</h1><h2 class="in" style="--t:.6s">đã chơi cùng <b>Migii TOEIC</b></h2><p class="in" style="--t:.9s">Phiên live hôm nay đến đây là hết rồi</p></div>
<div class="wh"><i><i class="tail"></i><i class="wb"></i><i class="fin"></i><i class="blush"></i><i class="eye"></i><i class="smile"></i><i class="sp"></i>
${range(6, (i) => `<i class="dp" style="--x:${[-70, -40, -12, 16, 44, 76][i]}px;--t:${(1.6 + i * .06).toFixed(2)}s"></i>`)}
${[[2, 300, -20, 118, 1.6], [1, 470, -56, 140, 1.9], [3, 640, -12, 118, 2.1]].map(([r, x, y, s, t]) => { const p = D.top[r - 1]; return `<div class="rd" style="--x:${x}px;--y:${y - s}px;--s:${s}px;--t:${t}s;--m:${['#f1c232', '#cfd8de', '#e5a877'][r - 1]};--mg:${MEDAL[r - 1]}"><div class="av">${initial(p.name)}<em>${r}</em></div><div class="pl"><b>${esc(p.name)}</b><span>${p.score} điểm</span></div></div>`; }).join('')}
</i></div>
<div class="gh in" style="--t:2.4s">💝 Cảm ơn những bạn đã tặng quà</div>
<div class="jl">${D.gifters.map((g, i) => `<div style="--t:${(2.6 + i * .12).toFixed(2)}s;--i:${i};--c:${JC[i][0]};--d:${JC[i][1]}">${range(4, (k) => `<i class="tt" style="left:${30 + k * 32}px;--k:-${(k * .3).toFixed(1)}s"></i>`)}<span class="bell">${esc(g)}</span></div>`).join('')}</div>
<div class="stats">${STATS.map(([n, l], i) => `<div class="bb3" style="--t:${(3 + i * .15).toFixed(2)}s;--i:${i}">${cu(n, 3.2 + i * .15)}<span>${l}</span></div>`).join('')}</div>
${cta(3.5)}
`;
