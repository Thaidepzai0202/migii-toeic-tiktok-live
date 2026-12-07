// Bầu trời 2 · Chữ viết bằng khói: phi cơ bay ngang viết chữ "Cảm ơn!" bằng khói trắng trên trời (nét vẽ dần rồi loang khói), Top 3 đứng trên
// bục mây ba tầng, Ninja nhảy mừng bên cạnh, tên người tặng quà trên bóng bay nhấp nhô, số liệu trong thẻ kính.
const { D, LV, cu, initial, STATS, cta, PLANE, MEDAL, range, rnd, esc } = require('./chung');

const TIER = [[2, 262, 268, 150, .9], [1, 516, 300, 214, .7], [3, 800, 262, 110, 1.1]]; // [hạng, trái, rộng, cao bục, giây hiện]
exports.name = 'Chữ viết bằng khói';
exports.note = 'Phi cơ bay ngang viết chữ "Cảm ơn!" bằng khói trên trời rồi khói loang ra. Top 3 đứng trên bục mây ba tầng, Ninja nhảy mừng, tên người tặng quà trên bóng bay nhấp nhô.';
exports.css = `
.sky{position:absolute;left:0;top:262px;width:1080px;height:300px;z-index:8;overflow:visible}
.sky text{font-family:'Dancing Script',cursive;font-weight:700;font-size:236px}
.sky .st{fill:none;stroke:#fff;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:2600;stroke-dashoffset:2600;animation:t2Draw 2.6s cubic-bezier(.45,0,.55,1) .3s forwards}
.sky .fl{fill:#fff;opacity:0;filter:url(#smoke);animation:t2Fill 1.2s ease-out 2.4s forwards}
@keyframes t2Draw{to{stroke-dashoffset:0}}
@keyframes t2Fill{to{opacity:1}}
.sky .halo{fill:#fff;opacity:0;filter:blur(18px);animation:t2Halo 6s ease-in-out 2.6s infinite}
@keyframes t2Halo{0%,100%{opacity:.25}50%{opacity:.5}}
.wr{position:absolute;left:0;top:446px;width:96px;height:72px;z-index:9;filter:drop-shadow(0 8px 10px rgba(13,60,120,.3));animation:t2Fly 3.4s cubic-bezier(.45,0,.55,1) .3s both}
.wr svg{width:100%;height:100%}
@keyframes t2Fly{0%{transform:translate(90px,-40px) rotate(-8deg)}20%{transform:translate(300px,-150px) rotate(-14deg)}40%{transform:translate(470px,-30px) rotate(12deg)}62%{transform:translate(680px,-110px) rotate(-10deg)}76%{transform:translate(900px,-60px) rotate(4deg)}100%{transform:translate(1250px,-360px) rotate(-24deg)}}
.sub{position:absolute;left:0;right:0;top:556px;text-align:center;color:#fff;z-index:8}
.sub h2{font-size:52px;font-weight:800;text-shadow:0 4px 0 rgba(21,101,192,.7),0 10px 24px rgba(13,60,120,.35)}.sub h2 b{color:#fff8c2}
.sub p{display:inline-block;margin-top:10px;font-size:27px;font-weight:700;color:#0d3c78;background:rgba(255,255,255,.9);border-radius:40px;padding:7px 26px}
/* bục mây */
.tier{position:absolute;bottom:calc(1920px - 1046px);width:var(--w);height:var(--h);z-index:7;animation:t2Up .9s cubic-bezier(.2,.9,.3,1.2) var(--t) both}
@keyframes t2Up{from{opacity:0;transform:translateY(120px) scale(.9)}to{opacity:1;transform:none}}
.tier .bd{position:absolute;inset:0;background:linear-gradient(180deg,#fff 0,#eaf4ff 100%);border-radius:30px 30px 20px 20px;box-shadow:0 18px 34px rgba(13,60,120,.22)}
.tier .bd::before,.tier .bd::after{content:'';position:absolute;top:-34px;width:96px;height:96px;border-radius:50%;background:#fff}
.tier .bd::before{left:-10px;box-shadow:70px -18px 0 4px #fff,150px -6px 0 -6px #fff}.tier .bd::after{right:-14px;box-shadow:-60px -10px 0 -4px #fff}
.tier .rkn{position:absolute;left:0;right:0;bottom:12px;text-align:center;font-family:'Migii Serif',serif;font-size:64px;color:#d4e8fd;line-height:1}
.av{position:absolute;left:50%;bottom:calc(var(--h) + 4px);width:126px;height:126px;margin-left:-63px;border-radius:50%;display:grid;place-items:center;font-size:58px;font-weight:800;color:#fff;
  background:linear-gradient(160deg,#3d9df2,#1565c0);box-shadow:0 0 0 8px var(--m),0 14px 24px rgba(13,60,120,.3);z-index:2;animation:t2Hop 2.4s cubic-bezier(.3,1.6,.5,1) calc(var(--t) + 1s) infinite}
@keyframes t2Hop{0%,70%,100%{transform:none}80%{transform:translateY(-22px)}}
.av em{position:absolute;right:-10px;top:-12px;width:52px;height:52px;border-radius:50%;background:var(--mg);display:grid;place-items:center;font-family:'Migii Serif',serif;font-size:30px;color:#fff;box-shadow:0 0 0 4px #fff;text-shadow:0 2px 0 rgba(0,0,0,.25)}
.tier .nm{position:absolute;left:8px;right:8px;top:20px;text-align:center}
.tier .nm b{display:block;font-size:32px;color:#0d3c78;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tier .nm span{font-size:24px;font-weight:700;color:#1565c0}
.r1 .av{width:150px;height:150px;margin-left:-75px;font-size:70px}
.nj{position:absolute;left:14px;top:740px;width:250px;height:300px;z-index:8;background:url(${LV('img_character_top_3.png')}) center bottom/contain no-repeat;transform-origin:50% 100%;animation:kIn .8s .9s both,t2Dance .9s ease-in-out 1.7s infinite alternate}
@keyframes t2Dance{from{transform:rotate(-5deg) translateY(0)}to{transform:rotate(5deg) translateY(-14px)}}
/* bóng bay mang tên người tặng quà */
.gh{position:absolute;left:0;right:0;top:1066px;text-align:center;font-size:31px;font-weight:800;color:#fff;text-shadow:0 3px 0 rgba(21,101,192,.7),0 8px 20px rgba(13,60,120,.35);z-index:8}
.bal{position:absolute;left:30px;right:30px;top:1116px;display:flex;justify-content:space-around;z-index:8}
.bal span{position:relative;display:grid;place-items:center;width:156px;height:120px;border-radius:50% 50% 48% 48% / 56% 56% 44% 44%;font-size:25px;font-weight:800;color:#0d3c78;text-align:center;line-height:1.1;padding:0 8px;
  background:radial-gradient(55% 45% at 32% 26%,rgba(255,255,255,.95),transparent 70%),var(--c);box-shadow:inset -10px -12px 20px rgba(13,60,120,.2);animation:kPop .6s cubic-bezier(.3,1.7,.5,1) var(--t) both,t2Bal calc(2.2s + var(--i)*.3s) ease-in-out calc(var(--t) + .6s) infinite alternate}
.bal span::before{content:'';position:absolute;left:50%;bottom:-12px;margin-left:-9px;border:9px solid transparent;border-bottom:12px solid var(--c);transform:rotate(180deg)}
.bal span::after{content:'';position:absolute;left:50%;top:100%;width:2px;height:58px;margin-top:10px;background:rgba(255,255,255,.85)}
.bal span:nth-child(3n+1){--c:#fff}.bal span:nth-child(3n+2){--c:#b5d5f5}.bal span:nth-child(3n){--c:#d4e8fd}
@keyframes t2Bal{from{transform:translateY(-8px) rotate(-4deg)}to{transform:translateY(8px) rotate(4deg)}}
/* số liệu */
.stats{position:absolute;left:56px;right:56px;top:1288px;height:126px;display:flex;align-items:center;background:rgba(255,255,255,.9);border-radius:36px;box-shadow:0 0 0 3px #fff,0 16px 34px rgba(13,60,120,.2);z-index:8}
.stats div{flex:1;text-align:center}.stats div + div{border-left:2px solid #d4e8fd}
.stats b{display:block;font-size:54px;line-height:1.05;color:#1565c0}.stats span{font-size:23px;font-weight:700;color:#4b6482}
.cta{position:absolute;left:56px;right:56px;top:1440px;height:150px;background:#fff;border-radius:40px;display:flex;align-items:center;gap:24px;padding:0 30px;box-shadow:0 14px 30px rgba(13,60,120,.2);z-index:8}
.cta img{width:94px;height:94px;border-radius:24px;flex:none}
.cta .t1{font-size:38px;font-weight:800;color:#0d3c78}.cta .t1 b{color:#1565c0}.cta .t2{font-size:24px;color:#4b6482;margin-top:4px}.cta .t2 b{color:#1565c0}
`;
exports.html = `
<svg class="sky" viewBox="0 0 1080 300"><defs><filter id="smoke" x="-10%" y="-30%" width="120%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="10"/><feGaussianBlur stdDeviation="1.6"/></filter></defs>
<text class="halo" x="540" y="220" text-anchor="middle">Cảm ơn!</text><text class="fl" x="540" y="220" text-anchor="middle">Cảm ơn!</text><text class="st" x="540" y="220" text-anchor="middle">Cảm ơn!</text></svg>
<i class="wr">${PLANE()}</i>
<div class="sub"><h2 class="in" style="--t:2.6s">mọi người đã chơi cùng <b>Migii TOEIC!</b></h2><p class="in" style="--t:2.9s">Phiên live hôm nay đến đây là hết rồi</p></div>
<div class="nj"></div>
${TIER.map(([r, l, w, h, t]) => { const p = D.top[r - 1]; return `<div class="tier r${r}" style="left:${l}px;--w:${w}px;--h:${h}px;--t:${t}s;--m:${['#f1c232', '#cfd8de', '#e5a877'][r - 1]};--mg:${MEDAL[r - 1]}"><i class="bd"></i><div class="av">${initial(p.name)}<em>${r}</em></div><div class="nm"><b>${esc(p.name)}</b><span>${p.score} điểm</span></div>${h > 140 ? `<i class="rkn">${r}</i>` : ''}</div>`; }).join('')}
<div class="gh in" style="--t:1.8s">💝 Cảm ơn những bạn đã tặng quà</div>
<div class="bal">${D.gifters.map((g, i) => `<span style="--t:${(2 + i * .12).toFixed(2)}s;--i:${i}">${esc(g)}</span>`).join('')}</div>
<div class="stats in" style="--t:3.1s">${STATS.map(([n, l], i) => `<div>${cu(n, 3.3 + i * .15)}<span>${l}</span></div>`).join('')}</div>
${cta(3.4)}
`;
