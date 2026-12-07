// Bầu trời 5 · Đêm sao: trời chuyển sang đêm xanh thẫm (vẫn chỉ tông xanh, không mặt trời), sao lấp lánh, trăng khuyết có Ninja ngồi vẫy tay,
// Top 3 là ba ngôi sao lớn nối thành chòm sao (đường nối vẽ dần), pháo hoa xanh trắng nổ quanh, tên người tặng quà trên đèn trời phát sáng.
const { D, LV, cu, STATS, cta, MEDAL, range, rnd, esc, chars } = require('./chung');

const STAR = 'polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)';
const SP = [[1, 540, 640, 150], [2, 230, 780, 120], [3, 850, 800, 120]]; // [hạng, tâm x, tâm y, cỡ]
exports.name = 'Đêm sao';
exports.note = 'Trời chuyển sang đêm xanh thẫm, sao lấp lánh, trăng khuyết có Ninja ngồi vẫy tay. Top 3 là ba ngôi sao lớn nối thành chòm sao, pháo hoa xanh trắng nổ quanh, tên người tặng quà trên đèn trời phát sáng.';
exports.css = `
.skinbg{background:linear-gradient(180deg,#050f27 0%,#0a1d48 32%,#143a80 66%,#2759a8 100%)!important}
.skinbg .sb-glow{display:none}
.skinbg .sb-cl b{filter:brightness(.42) saturate(.9) hue-rotate(8deg)}
.skinbg .sb-lib{background:linear-gradient(180deg,#3d6fc4,#1c3a78)!important;opacity:.7!important}
.skinbg .sb-bd{display:none}
.field{position:absolute;inset:0;background-image:radial-gradient(1.5px 1.5px at 20px 30px,#fff,transparent),radial-gradient(1px 1px at 90px 120px,#cfe2ff,transparent),radial-gradient(1.8px 1.8px at 160px 60px,#fff,transparent),radial-gradient(1px 1px at 230px 170px,#fff,transparent),radial-gradient(1.4px 1.4px at 60px 200px,#9fc4ff,transparent);background-size:260px 240px;opacity:.8;animation:t5Tw 3.6s ease-in-out infinite alternate}
.field.b{background-size:370px 330px;background-position:120px 80px;animation-duration:5s;animation-direction:alternate-reverse}
@keyframes t5Tw{from{opacity:.35}to{opacity:.95}}
.moon{position:absolute;left:806px;top:286px;width:190px;height:190px;border-radius:50%;box-shadow:inset -44px 18px 0 0 #f2f7ff;filter:drop-shadow(0 0 30px rgba(190,215,255,.9));animation:kIn 1s .2s both,t5Moon 6s ease-in-out 1.2s infinite alternate;z-index:7}
@keyframes t5Moon{from{transform:rotate(-4deg)}to{transform:rotate(4deg) translateY(-8px)}}
.nj{position:absolute;left:752px;top:330px;width:150px;height:150px;z-index:8;background:url(${LV('ic_ninja_1.png')}) center/contain no-repeat;transform-origin:50% 90%;animation:kIn .8s .7s both,t5Wave 1.1s ease-in-out 1.5s infinite alternate}
@keyframes t5Wave{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.ttl{position:absolute;left:70px;top:280px;color:#fff;z-index:8}
.ttl h1{font-family:'Migii Serif',serif;font-size:100px;line-height:1.04;text-shadow:0 0 24px rgba(160,200,255,.9),0 0 60px rgba(90,150,255,.6)}
.ttl h1 .ch{display:inline-block;animation:kIn .7s cubic-bezier(.2,.9,.3,1.3) calc(.1s + var(--i)*.05s) both,t5Glow 2.4s ease-in-out calc(1s + var(--i)*.1s) infinite alternate}
@keyframes t5Glow{to{text-shadow:0 0 40px rgba(200,225,255,1),0 0 90px rgba(110,170,255,.8)}}
.ttl h2{font-size:46px;font-weight:800;margin-top:4px;color:#dbe9ff}.ttl h2 b{color:#fff}
.ttl p{display:inline-block;margin-top:12px;font-size:26px;font-weight:700;color:#dbe9ff;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.35);border-radius:40px;padding:6px 24px}
/* chòm sao */
.lines{position:absolute;inset:0;width:1080px;height:1920px;z-index:6}
.lines path{fill:none;stroke:rgba(200,225,255,.75);stroke-width:3;stroke-dasharray:8 10;stroke-dashoffset:0}
.lines .dr{stroke-dasharray:1200;stroke-dashoffset:1200;animation:t5Line 1.6s ease-in-out var(--t) forwards}
@keyframes t5Line{to{stroke-dashoffset:0}}
.lines circle{fill:#fff;opacity:.85}
.star{position:absolute;width:var(--s);height:var(--s);margin:calc(var(--s)/-2);z-index:7;animation:t5Pop .9s cubic-bezier(.3,1.6,.5,1) var(--t) both}
@keyframes t5Pop{from{opacity:0;transform:scale(0) rotate(-120deg)}to{opacity:1;transform:none}}
.star i{position:absolute;inset:0;clip-path:${STAR};background:radial-gradient(circle at 50% 55%,#fff 0 18%,var(--c1) 45%,var(--c2) 100%);filter:drop-shadow(0 0 18px var(--c1));animation:t5Pulse 1.8s ease-in-out calc(var(--t) + .9s) infinite alternate}
.star i::after{content:'';position:absolute;inset:-30%;background:radial-gradient(circle,rgba(255,255,255,.55),transparent 60%)}
.star::before{content:'';position:absolute;inset:-45%;border-radius:50%;background:radial-gradient(circle,rgba(170,205,255,.55),transparent 65%);animation:t5Pulse 1.8s ease-in-out infinite alternate}
@keyframes t5Pulse{from{transform:scale(.94)}to{transform:scale(1.08) rotate(6deg)}}
.star b{position:absolute;left:50%;top:39%;transform:translate(-50%,-50%);font-family:'Migii Serif',serif;font-size:calc(var(--s)*.3);color:#0a1d48}
.snm{position:absolute;width:300px;margin-left:-150px;text-align:center;color:#fff;z-index:7;animation:kIn .7s var(--t) both}
.snm b{display:block;font-size:34px;text-shadow:0 0 14px rgba(150,190,255,.9);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.snm span{font-size:24px;font-weight:700;color:#9fc4ff}
/* pháo hoa */
.fw{position:absolute;width:0;height:0;z-index:5}
.fw i{position:absolute;left:0;top:0;width:4px;height:var(--l);margin-left:-2px;border-radius:4px;background:linear-gradient(180deg,rgba(255,255,255,0),var(--c));transform-origin:50% 0;transform:rotate(var(--a)) translateY(10px) scaleY(0);opacity:0;animation:t5Fw 3.4s ease-out var(--t) infinite}
@keyframes t5Fw{0%{transform:rotate(var(--a)) translateY(0) scaleY(0);opacity:1}25%{transform:rotate(var(--a)) translateY(var(--l)) scaleY(1);opacity:1}45%,100%{transform:rotate(var(--a)) translateY(calc(var(--l)*1.6)) scaleY(.2);opacity:0}}
/* đèn trời */
.gh{position:absolute;left:0;right:0;top:1052px;text-align:center;font-size:30px;font-weight:800;color:#fff;text-shadow:0 0 16px rgba(150,190,255,.8);z-index:8}
.lan{position:absolute;left:30px;right:30px;top:1104px;display:flex;justify-content:space-around;z-index:8}
.lan span{position:relative;display:grid;place-items:center;width:150px;height:132px;padding:14px 10px 4px;font-size:24px;font-weight:800;color:#0a1d48;text-align:center;line-height:1.1;
  clip-path:polygon(10% 0,90% 0,100% 88%,80% 100%,20% 100%,0 88%);background:radial-gradient(70% 60% at 50% 62%,#fff 0,#e6f0ff 45%,#8fb7ff 100%);
  filter:drop-shadow(0 0 16px rgba(170,205,255,.95));animation:kPop .7s cubic-bezier(.3,1.7,.5,1) var(--t) both,t5Lan calc(2.6s + var(--i)*.35s) ease-in-out calc(var(--t) + .7s) infinite alternate}
.lan span::after{content:'';position:absolute;left:0;right:0;top:0;height:10px;background:rgba(10,29,72,.25)}
@keyframes t5Lan{from{transform:translateY(-10px) rotate(-3deg)}to{transform:translateY(10px) rotate(3deg)}}
.stats{position:absolute;left:56px;right:56px;top:1288px;height:126px;display:flex;align-items:center;background:rgba(255,255,255,.12);border:2px solid rgba(255,255,255,.4);border-radius:36px;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);z-index:8}
.stats div{flex:1;text-align:center;color:#fff}.stats div + div{border-left:2px solid rgba(255,255,255,.25)}
.stats b{display:block;font-size:54px;line-height:1.05;text-shadow:0 0 16px rgba(150,190,255,.8)}.stats span{font-size:23px;font-weight:700;color:#cfe2ff}
.cta{position:absolute;left:56px;right:56px;top:1440px;height:150px;background:rgba(255,255,255,.95);border-radius:40px;display:flex;align-items:center;gap:24px;padding:0 30px;box-shadow:0 0 40px rgba(110,170,255,.45);z-index:8}
.cta img{width:94px;height:94px;border-radius:24px;flex:none}
.cta .t1{font-size:38px;font-weight:800;color:#0a1d48}.cta .t1 b{color:#1565c0}.cta .t2{font-size:24px;color:#4b6482;margin-top:4px}.cta .t2 b{color:#1565c0}
`;
const pos = Object.fromEntries(SP.map(([r, x, y]) => [r, [x, y]]));
exports.html = `
<i class="field"></i><i class="field b"></i>
${[[300, 600, 1.4], [980, 640, 2.6], [160, 1000, 3.8], [700, 560, 5]].map(([x, y, t], k) => `<i class="fw" style="left:${x}px;top:${y}px">${range(16, (i) => `<i style="--a:${i * 22.5}deg;--l:${70 + (k % 2) * 30}px;--c:${['#fff', '#9fc4ff', '#cfe2ff'][i % 3]};--t:${t}s"></i>`)}</i>`).join('')}
<i class="moon"></i><div class="nj"></div>
<div class="ttl"><h1>${chars('Cảm ơn mọi người!')}</h1><h2 class="in" style="--t:.7s">đã chơi cùng <b>Migii TOEIC</b></h2><p class="in" style="--t:1s">Phiên live hôm nay đến đây là hết rồi</p></div>
<svg class="lines" viewBox="0 0 1080 1920"><path d="M80 700 L230 780" style="stroke-dasharray:6 10"/><path d="M1010 720 L850 800" style="stroke-dasharray:6 10"/>
<path class="dr" style="--t:1.6s" d="M230 780 L540 640 L850 800"/><path class="dr" style="--t:2.2s" d="M230 780 Q540 960 850 800"/>
<circle cx="80" cy="700" r="5"/><circle cx="1010" cy="720" r="5"/><circle cx="540" cy="900" r="4"/></svg>
${SP.map(([r, x, y, s]) => { const p = D.top[r - 1]; const t = [1.2, .9, 1.05][r - 1]; return `<div class="star" style="left:${x}px;top:${y}px;--s:${s}px;--t:${t}s;--c1:${['#ffe58a', '#dbe9ff', '#ffc9a3'][r - 1]};--c2:${['#e3a81a', '#8fa7c4', '#c9773a'][r - 1]}"><i></i><b>${r}</b></div><div class="snm" style="left:${x}px;top:${y + s / 2 + 8}px;--t:${t + .4}s"><b>${esc(p.name)}</b><span>${p.score} điểm</span></div>`; }).join('')}
<div class="gh in" style="--t:2.6s">💝 Cảm ơn những bạn đã tặng quà</div>
<div class="lan">${D.gifters.map((g, i) => `<span style="--t:${(2.8 + i * .14).toFixed(2)}s;--i:${i}">${esc(g)}</span>`).join('')}</div>
<div class="stats in" style="--t:3.4s">${STATS.map(([n, l], i) => `<div>${cu(n, 3.6 + i * .15)}<span>${l}</span></div>`).join('')}</div>
${cta(3.7)}
`;
