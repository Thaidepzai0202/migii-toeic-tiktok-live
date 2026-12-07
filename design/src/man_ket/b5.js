// Đại dương 5 · Tàu ngầm: tàu ngầm vàng chạy tới (chân vịt quay, sủi bọt), Ninja thò lên từ cửa tháp vẫy tay, kính tiềm vọng ngó quanh; Top 3 trong ba ô
// cửa tròn trên thân tàu kèm biển tên, tên người tặng quà trong chuỗi bong bóng, số liệu trên bảng điều khiển có màn sonar quét.
const { D, LV, cu, initial, STATS, cta, MEDAL, range, rnd, esc, chars } = require('./chung');

exports.name = 'Tàu ngầm';
exports.note = 'Tàu ngầm vàng chạy tới (chân vịt quay, sủi bọt), Ninja thò lên từ cửa tháp vẫy tay, kính tiềm vọng ngó quanh. Top 3 trong ba ô cửa tròn trên thân tàu, số liệu trên bảng điều khiển có màn sonar quét.';
exports.css = `
.ttl{position:absolute;left:0;right:0;top:272px;text-align:center;color:#fff;z-index:8}
.ttl h1{font-family:'Migii Serif',serif;font-size:100px;line-height:1.04;text-shadow:0 6px 0 rgba(10,79,85,.6),0 0 40px rgba(255,255,255,.3)}
.ttl h1 .ch{display:inline-block;animation:kIn .7s cubic-bezier(.2,.9,.3,1.3) calc(.1s + var(--i)*.05s) both}
.ttl h2{font-size:44px;font-weight:800;text-shadow:0 4px 0 rgba(10,79,85,.6)}.ttl h2 b{color:#ffe07a}
.ttl p{display:inline-block;margin-top:8px;font-size:25px;font-weight:700;background:rgba(255,255,255,.2);border:2px solid rgba(255,255,255,.6);border-radius:40px;padding:5px 22px}
/* tàu ngầm */
.sub{position:absolute;left:120px;top:596px;width:880px;height:400px;z-index:7;animation:b5In 2s cubic-bezier(.2,.8,.3,1) .2s both}
.sub > i{position:absolute;inset:0;animation:b5Bob 3.2s ease-in-out 2.2s infinite alternate}
@keyframes b5In{from{transform:translateX(-1100px)}to{transform:none}}
@keyframes b5Bob{from{transform:translateY(-10px) rotate(-1.2deg)}to{transform:translateY(10px) rotate(1.2deg)}}
.hull{position:absolute;left:90px;top:130px;width:760px;height:250px;border-radius:125px;background:radial-gradient(70% 50% at 45% 25%,#ffe9a0,#ffcc3a 45%,#f0a312 80%,#c47a06);box-shadow:inset 0 -24px 40px rgba(120,60,0,.35),0 24px 40px rgba(3,30,34,.4)}
.hull::before{content:'';position:absolute;left:0;right:0;top:196px;height:16px;background:#1c7a6c;border-radius:8px}
.hull::after{content:'';position:absolute;left:40px;right:40px;top:16px;height:12px;background-image:radial-gradient(circle,#c47a06 0 4px,transparent 5px);background-size:34px 12px}
.tow{position:absolute;left:380px;top:44px;width:230px;height:110px;border-radius:30px 30px 6px 6px;background:linear-gradient(180deg,#ffe07a,#f0a312);box-shadow:inset 0 -14px 20px rgba(120,60,0,.3)}
.hatch{position:absolute;left:426px;top:22px;width:110px;height:30px;border-radius:50%;background:#1c7a6c;box-shadow:inset 0 6px 8px rgba(0,0,0,.35)}
.nj{position:absolute;left:400px;top:-104px;width:160px;height:150px;background:url(${LV('ic_ninja_1.png')}) center bottom/contain no-repeat;transform-origin:50% 100%;animation:b5Pop .8s cubic-bezier(.3,1.6,.5,1) 2.2s both,b5Wave 1.1s ease-in-out 3s infinite alternate}
@keyframes b5Pop{from{transform:translateY(120px) scale(.6);opacity:0}to{transform:none;opacity:1}}
@keyframes b5Wave{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.hatch2{position:absolute;left:420px;top:36px;width:122px;height:22px;border-radius:50%;background:#f0a312;z-index:2}
.peri{position:absolute;left:576px;top:-70px;width:14px;height:120px;background:#9aa7ad;border-radius:6px;transform-origin:50% 100%}
.peri::after{content:'';position:absolute;left:-6px;top:-4px;width:56px;height:26px;border-radius:6px 13px 13px 6px;background:linear-gradient(180deg,#c9d3d8,#7f8c92);box-shadow:inset -8px 0 0 #0d2a3a;transform-origin:10px 13px;animation:b5Look 4s ease-in-out infinite}
@keyframes b5Look{0%,40%{transform:scaleX(1)}50%,90%{transform:scaleX(-1)}}
.prop{position:absolute;left:30px;top:190px;width:76px;height:130px;transform-origin:70% 50%}
.prop::before{content:'';position:absolute;left:44px;top:40px;width:40px;height:50px;border-radius:12px;background:#9aa7ad}
.prop::after{content:'';position:absolute;left:10px;top:0;width:34px;height:130px;border-radius:50%;background:linear-gradient(90deg,#c9d3d8,#7f8c92);animation:b5Spin .25s linear infinite}
@keyframes b5Spin{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.15)}}
.trail{position:absolute;left:20px;top:250px}
.trail b{position:absolute;width:var(--s);height:var(--s);border-radius:50%;border:2px solid rgba(255,255,255,.85);background:radial-gradient(circle at 30% 28%,#fff 0 12%,rgba(255,255,255,.15) 14%);animation:b5Tr 1.4s ease-out var(--t) infinite}
@keyframes b5Tr{0%{transform:translate(0,0) scale(.3);opacity:1}100%{transform:translate(var(--x),var(--y)) scale(1);opacity:0}}
/* ba ô cửa có Top 3 */
.pw{position:absolute;top:166px;width:170px;text-align:center;animation:kPop .7s cubic-bezier(.3,1.7,.5,1) var(--t) both}
.pw .ring{position:relative;width:120px;height:120px;margin:0 auto;border-radius:50%;background:radial-gradient(circle at 40% 35%,#7fdccd,#1f9a8d 60%,#0a4f55);box-shadow:0 0 0 10px #e3e9ec,0 0 0 13px #9aa7ad,inset 0 6px 14px rgba(0,0,0,.35);display:grid;place-items:center;font-size:56px;font-weight:800;color:#fff;text-shadow:0 3px 0 rgba(0,0,0,.25)}
.pw .ring::before{content:'';position:absolute;left:18px;top:14px;width:26px;height:42px;border-radius:50%;background:rgba(255,255,255,.45);transform:rotate(30deg)}
.pw .ring em{position:absolute;right:-18px;top:-16px;width:48px;height:48px;border-radius:50%;background:var(--mg);font-family:'Migii Serif',serif;font-size:28px;line-height:48px;color:#fff;box-shadow:0 0 0 4px #fff;font-style:normal}
.pw .plate{display:inline-block;margin-top:18px;background:#0f4f46;border-radius:10px;padding:4px 14px 6px;box-shadow:0 0 0 3px #e3b62c;max-width:190px}
.pw .plate b{display:block;font-size:26px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.pw .plate span{font-size:20px;font-weight:700;color:#ffe07a}
/* chuỗi bong bóng tên người tặng quà */
.gh{position:absolute;left:0;right:0;top:1004px;text-align:center;font-size:30px;font-weight:800;color:#fff;text-shadow:0 3px 0 rgba(10,79,85,.6);z-index:8}
.bc{position:absolute;left:40px;right:40px;top:1054px;display:flex;flex-wrap:wrap;justify-content:center;gap:14px 18px;z-index:8}
.bc span{font-size:26px;font-weight:800;color:#fff;border-radius:40px;padding:10px 26px;border:3px solid rgba(255,255,255,.75);background:radial-gradient(circle at 22% 28%,rgba(255,255,255,.85) 0 7%,rgba(255,255,255,.2) 9% 60%,rgba(255,255,255,.08));text-shadow:0 2px 0 rgba(10,79,85,.6);animation:kPop .6s cubic-bezier(.3,1.7,.5,1) var(--t) both,b5Fl calc(2.4s + var(--i)*.3s) ease-in-out calc(var(--t) + .6s) infinite alternate}
@keyframes b5Fl{from{transform:translateY(-6px)}to{transform:translateY(6px)}}
/* bảng điều khiển + sonar */
.pn{position:absolute;left:56px;right:56px;top:1196px;height:232px;border-radius:30px;background:linear-gradient(180deg,#123a3f,#0a2a2e);box-shadow:0 0 0 5px #9aa7ad,inset 0 0 0 3px rgba(255,255,255,.08),0 18px 34px rgba(3,30,34,.45);display:flex;align-items:center;gap:26px;padding:0 28px;z-index:8}
.son{position:relative;flex:none;width:196px;height:196px;border-radius:50%;overflow:hidden;background:radial-gradient(circle,transparent 0 30%,rgba(80,255,180,.25) 30.5% 31.5%,transparent 32% 62%,rgba(80,255,180,.25) 62.5% 63.5%,transparent 64%),linear-gradient(90deg,transparent 49.5%,rgba(80,255,180,.25) 49.5% 50.5%,transparent 50.5%),linear-gradient(0deg,transparent 49.5%,rgba(80,255,180,.25) 49.5% 50.5%,transparent 50.5%),#052b25;box-shadow:0 0 0 6px #2a5c58,inset 0 0 30px rgba(0,0,0,.6)}
.son::before{content:'';position:absolute;inset:0;background:conic-gradient(from 0deg,rgba(80,255,180,.55),rgba(80,255,180,0) 25%,transparent);animation:b5Sw 2.4s linear infinite}
@keyframes b5Sw{to{transform:rotate(360deg)}}
.son i{position:absolute;width:12px;height:12px;border-radius:50%;background:#7dffc4;box-shadow:0 0 10px #7dffc4;animation:b5Blip 2.4s ease-out var(--t) infinite}
@keyframes b5Blip{0%{opacity:1;transform:scale(1.4)}70%,100%{opacity:.15;transform:scale(1)}}
.rd{flex:1;display:flex;flex-direction:column;gap:8px}
.rd h4{font-size:22px;font-weight:800;letter-spacing:.12em;color:#7dffc4}
.rd div{display:flex;align-items:baseline;justify-content:space-between;border-bottom:2px dashed rgba(125,255,196,.2);padding-bottom:4px}
.rd span{font-size:24px;font-weight:700;color:#bdf5ec}.rd b{font-family:ui-monospace,Menlo,monospace;font-size:44px;color:#7dffc4;text-shadow:0 0 12px rgba(125,255,196,.6)}
.cta{position:absolute;left:56px;right:56px;top:1444px;height:148px;background:rgba(255,255,255,.95);border-radius:40px;display:flex;align-items:center;gap:24px;padding:0 30px;box-shadow:0 14px 30px rgba(3,50,54,.35);z-index:8}
.cta img{width:92px;height:92px;border-radius:24px;flex:none}
.cta .t1{font-size:37px;font-weight:800;color:#0f4f46}.cta .t1 b{color:#1c7a6c}.cta .t2{font-size:23px;color:#506762;margin-top:4px}.cta .t2 b{color:#1c7a6c}
`;
exports.html = `
<div class="ttl"><h1>${chars('Cảm ơn mọi người!')}</h1><h2 class="in" style="--t:.6s">đã chơi cùng <b>Migii TOEIC</b></h2><p class="in" style="--t:.9s">Phiên live hôm nay đến đây là hết rồi</p></div>
<div class="sub"><i><i class="peri"></i><i class="nj"></i><i class="tow"></i><i class="hatch"></i><i class="hatch2"></i><i class="prop"></i>
<i class="trail">${range(10, (i) => `<b style="--s:${Math.round(12 + rnd(i, 3) * 26)}px;--x:${Math.round(-60 - rnd(i, 5) * 160)}px;--y:${Math.round(-40 - rnd(i, 7) * 160)}px;--t:-${(rnd(i, 9) * 1.4).toFixed(2)}s"></b>`)}</i>
<i class="hull"></i>
${[[2, 180, 2], [1, 365, 1.8], [3, 550, 2.2]].map(([r, x, t]) => { const p = D.top[r - 1]; return `<div class="pw" style="left:${x + 90}px;--t:${t}s;--mg:${MEDAL[r - 1]}"><div class="ring">${initial(p.name)}<em>${r}</em></div><div class="plate"><b>${esc(p.name)}</b><span>${p.score} điểm</span></div></div>`; }).join('')}
</i></div>
<div class="gh in" style="--t:2.6s">💝 Cảm ơn những bạn đã tặng quà</div>
<div class="bc">${D.gifters.map((g, i) => `<span style="--t:${(2.8 + i * .12).toFixed(2)}s;--i:${i}">${esc(g)}</span>`).join('')}</div>
<div class="pn in" style="--t:3.3s"><div class="son">${[[40, 60, 0], [130, 50, -.8], [70, 140, -1.6], [150, 120, -.4]].map(([x, y, t]) => `<i style="left:${x}px;top:${y}px;--t:${t}s"></i>`).join('')}</div>
<div class="rd"><h4>NHẬT KÝ HẢI TRÌNH HÔM NAY</h4>${STATS.map(([n, l], i) => `<div><span>${l}</span>${cu(n, 3.5 + i * .15)}</div>`).join('')}</div></div>
${cta(3.7)}
`;
