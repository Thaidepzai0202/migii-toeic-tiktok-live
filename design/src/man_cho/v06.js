// 6 · Vòng quay: nền kem toả tia xoay, vòng quay lớn quay rồi chậm dần, kim gõ lạch cạch, đèn viền nháy, số đếm nằm ở tâm, Ninja nhảy mừng bên cạnh.
const { D, rnd, range, site, rules, gold, app, cd } = require('./chung');

const SEG = ['#48bcaa', '#fff7e6', '#f7a033', '#fff7e6', '#1c7a6c', '#fff7e6', '#f0626e', '#fff7e6', '#ffc93c', '#fff7e6', '#2a9d8f', '#fff7e6'];
const LAB = ['A', '★', 'B', '+10', 'C', '★', 'D', '+5', 'A', '★', 'B', '+3'];
const conic = SEG.map((c, i) => `${c} ${i * 30}deg ${(i + 1) * 30}deg`).join(',');
const STAR = 'polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)';

exports.name = 'Vòng quay';
exports.note = 'Vui kiểu hội chợ: nền kem toả tia xoay, vòng quay lớn quay rồi chậm dần, kim gõ lạch cạch, đèn viền nháy, Ninja nhảy mừng kèm bong bóng lời nhắc gõ bình luận.';
exports.css = `
#v6{background:#fff6df}
#v6 .burst{position:absolute;left:-630px;top:-310px;width:2000px;height:2000px;border-radius:50%;background:repeating-conic-gradient(#ffe2a0 0 9deg,#fff6df 9deg 18deg);animation:v6rot 80s linear infinite}
@keyframes v6rot{to{transform:rotate(360deg)}}
#v6 .fade{position:absolute;inset:0;background:linear-gradient(180deg,transparent 0 48%,rgba(255,246,223,.92) 62%,#fff6df 100%)}
#v6 .sp{position:absolute;width:var(--s);height:var(--s);background:var(--c);clip-path:${STAR};animation:v6sp var(--d) ease-in-out var(--t) infinite}
@keyframes v6sp{0%,100%{transform:scale(0) rotate(0)}50%{transform:scale(1) rotate(90deg)}}
#v6 .rib{position:absolute;left:104px;right:104px;top:292px;height:124px;background:linear-gradient(180deg,#ffb04a,#f7a033);border-radius:12px;display:flex;align-items:baseline;justify-content:center;gap:22px;color:#fff;z-index:8;box-shadow:0 12px 0 #c97a12;transform-origin:50% -60px;animation:v6rib 3s ease-in-out infinite alternate}
#v6 .rib::before,#v6 .rib::after{content:'';position:absolute;top:26px;width:86px;height:124px;background:#d98a1c;z-index:-1}
#v6 .rib::before{left:-56px;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,38% 50%)}#v6 .rib::after{right:-56px;clip-path:polygon(0 0,100% 0,62% 50%,100% 100%,0 100%)}
@keyframes v6rib{from{transform:rotate(-1.6deg)}to{transform:rotate(1.6deg)}}
#v6 .rib span{font-size:38px;font-weight:600;line-height:124px}
#v6 .rib h1{font-family:'Migii Serif',serif;font-size:104px;line-height:124px;text-shadow:0 5px 0 #c97a12}
#v6 .wh{position:absolute;left:120px;top:452px;width:470px;height:470px;z-index:6}
#v6 .face{position:absolute;inset:0;border-radius:50%;background:conic-gradient(${conic});border:16px solid #1c7a6c;box-shadow:0 0 0 8px #fff,0 26px 44px rgba(28,122,108,.3);animation:v6spin 7s cubic-bezier(.12,.62,.12,1) infinite}
@keyframes v6spin{0%{transform:rotate(0)}72%,100%{transform:rotate(1440deg)}}
#v6 .face b{position:absolute;left:50%;top:50%;width:80px;margin:-22px 0 0 -40px;text-align:center;font-size:36px;line-height:44px;color:#0f4f46;transform:rotate(var(--a)) translateY(-160px)}
#v6 .face b:nth-child(4n+1){color:#fff}
#v6 .bl{position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px;border-radius:50%;background:#fff;box-shadow:0 0 12px 4px rgba(255,201,60,.9);transform:rotate(var(--a)) translateY(-227px);animation:v6bl .7s steps(2,jump-none) infinite}
#v6 .bl:nth-of-type(2n){animation-delay:-.35s}
@keyframes v6bl{50%{background:#ffc93c;box-shadow:none;opacity:.55}}
#v6 .ptr{position:absolute;left:50%;top:-26px;width:64px;height:84px;margin-left:-32px;background:#f0626e;clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:50% 12px;filter:drop-shadow(0 6px 0 #b83a45);z-index:3;animation:v6ptr 7s linear infinite}
@keyframes v6ptr{0%,72%,100%{transform:rotate(0)}3%,9%,15%,22%,30%,39%,49%,60%{transform:rotate(-26deg)}6%,12%,18%,26%,34%,44%,55%,67%{transform:rotate(6deg)}}
#v6 .hub{position:absolute;left:50%;top:50%;width:200px;height:200px;margin:-100px;border-radius:50%;background:#fff;border:12px solid #1c7a6c;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;z-index:2;box-shadow:0 8px 22px rgba(15,79,70,.3)}
#v6 .cd{font-size:104px;font-weight:700;color:#0f4f46}
#v6 .cd.chg{animation:v6tick .45s cubic-bezier(.3,1.7,.5,1)}
@keyframes v6tick{from{transform:scale(1.4)}to{transform:none}}
#v6 .hub span{font-size:24px;font-weight:600;color:#506762}
#v6.urgent .cd{color:#e5484d}#v6.urgent .hub{border-color:#e5484d;animation:v6hub .5s ease-in-out infinite alternate}
@keyframes v6hub{to{transform:scale(1.08)}}
#v6 .bub{position:absolute;left:630px;top:446px;width:380px;padding:18px 22px;border-radius:28px;background:#fff;font-size:30px;font-weight:600;line-height:1.25;color:#0f4f46;text-align:center;z-index:8;box-shadow:0 8px 0 #f1dcae;transform-origin:30% 100%;animation:v6bub 4s ease-in-out infinite}
#v6 .bub::after{content:'';position:absolute;left:120px;bottom:-22px;width:40px;height:30px;background:#fff;clip-path:polygon(0 0,100% 0,30% 100%)}
#v6 .bub b{color:#d9730d}
@keyframes v6bub{0%,100%{transform:scale(1) rotate(0)}6%{transform:scale(1.1) rotate(-3deg)}12%{transform:scale(.98) rotate(2deg)}18%{transform:scale(1)}}
#v6 .nj{position:absolute;left:660px;top:590px;width:340px;height:320px;transform-origin:50% 100%;animation:v6nj .9s ease-in-out infinite alternate;z-index:7}
@keyframes v6nj{from{transform:translateY(0) rotate(-5deg)}to{transform:translateY(-26px) rotate(5deg)}}
#v6 .rules{bottom:590px;background:#fff;border:4px solid #ffd28a;box-shadow:0 12px 0 #f1dcae}
#v6 .rules .r{animation:v6in .6s cubic-bezier(.3,1.5,.5,1) calc(.5s + var(--i)*.1s) both}
@keyframes v6in{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
#v6 .rules .ic{background:#fff1d6;color:#d9730d;border-radius:50%;animation:v6ic 5s ease-in-out calc(1.4s + var(--i)*1s) infinite}
@keyframes v6ic{0%,12%,100%{transform:none}6%{transform:rotate(360deg) scale(1.25)}}
#v6 .rules b{color:#1c7a6c}
#v6 .goldw{bottom:466px}#v6 .gt{color:#d9730d}
#v6 .gold .g{background:#fff;box-shadow:0 8px 0 #f1dcae;animation:v6chip 2.6s ease-in-out calc(var(--i)*.3s) infinite}
@keyframes v6chip{50%{transform:translateY(-7px) rotate(-1deg)}}
#v6 .g1 .rk{background:#ffc93c;color:#6b4a00}#v6 .g2 .rk{background:#d5dedc;color:#3b524e}#v6 .g3 .rk{background:#eab78f;color:#6b3a12}#v6 .gold .pt{color:#d9730d}
#v6 .app{background:#1c7a6c;color:#fff;box-shadow:0 8px 0 #0f4f46}#v6 .app .t1{color:#c9ece5}#v6 .app .t2 b{color:#ffd66b}
`;
exports.html = `
<i class="burst"></i><i class="fade"></i>
${range(14, (i) => `<i class="sp" style="left:${Math.round(30 + rnd(i, 2) * 1000)}px;top:${Math.round(280 + rnd(i, 4) * 680)}px;--s:${Math.round(30 + rnd(i, 6) * 44)}px;--c:${['#f7a033', '#48bcaa', '#f0626e', '#ffc93c'][i % 4]};--d:${(1.6 + rnd(i, 8) * 2).toFixed(1)}s;--t:-${(rnd(i, 3) * 3).toFixed(1)}s"></i>`)}
${site()}
<div class="rib"><span>Lượt ${D.luot} · tiếp theo</span><h1>${D.game.name}</h1></div>
<div class="wh"><div class="face">${LAB.map((t, i) => `<b style="--a:${i * 30 + 15}deg">${t}</b>`).join('')}</div>${range(16, (i) => `<i class="bl" style="--a:${i * 22.5}deg"></i>`)}<i class="ptr"></i><div class="hub">${cd()}<span>giây</span></div></div>
<div class="bub">Gõ <b>đáp án</b> vào bình luận để ghi điểm!</div>
<i class="mi dance nj"></i>
${rules()}${gold()}${app()}
`;
