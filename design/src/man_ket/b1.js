// Đại dương 1 · Thư trong chai: chai thuỷ tinh trôi tới, nút bần bật ra kèm chùm bong bóng, cuộn thư trượt ra rồi bung xuống thành tờ giấy da
// (hai trục gỗ): lời cảm ơn, Top 3 là ba vỏ sò có ngọc mang số hạng, người tặng quà trên các hạt ngọc trai, số liệu. Ninja vẫy tay trong bong bóng.
const { D, LV, cu, STATS, cta, MEDAL, range, rnd, esc } = require('./chung');

exports.name = 'Thư trong chai';
exports.note = 'Chai thuỷ tinh trôi tới, nút bần bật ra kèm chùm bong bóng, cuộn thư bung xuống thành tờ giấy da: lời cảm ơn, Top 3 trên ba vỏ sò có ngọc, người tặng quà trên hạt ngọc trai. Ninja vẫy tay trong bong bóng.';
exports.css = `
/* chai */
.btl{position:absolute;left:96px;top:262px;width:470px;height:170px;z-index:9;animation:b1In 1.2s cubic-bezier(.2,.8,.3,1.1) both,b1Bob 3.2s ease-in-out 1.2s infinite alternate}
@keyframes b1In{from{transform:translateX(-640px) rotate(-14deg)}to{transform:none}}
@keyframes b1Bob{from{transform:translateY(-8px) rotate(-3deg)}to{transform:translateY(10px) rotate(3deg)}}
.btl .gl{position:absolute;left:0;top:14px;width:350px;height:142px;border-radius:70px 46px 46px 70px;background:linear-gradient(180deg,rgba(220,255,250,.55),rgba(120,220,205,.32) 55%,rgba(60,170,160,.45));box-shadow:inset 0 0 0 4px rgba(255,255,255,.7),inset 0 -18px 30px rgba(0,80,80,.25),0 16px 30px rgba(3,50,54,.3)}
.btl .gl::before{content:'';position:absolute;left:34px;top:18px;width:230px;height:22px;border-radius:20px;background:rgba(255,255,255,.75)}
.btl .nk{position:absolute;left:340px;top:52px;width:94px;height:66px;border-radius:0 18px 18px 0;background:linear-gradient(180deg,rgba(220,255,250,.6),rgba(90,200,185,.4));box-shadow:inset 0 0 0 4px rgba(255,255,255,.7)}
.btl .lip{position:absolute;left:424px;top:46px;width:20px;height:78px;border-radius:8px;background:rgba(220,255,250,.85);box-shadow:inset 0 0 0 3px rgba(255,255,255,.9)}
.btl .ck{position:absolute;left:438px;top:58px;width:46px;height:54px;border-radius:8px 14px 14px 8px;background:repeating-linear-gradient(90deg,#b8814a 0 6px,#a36f3c 6px 9px);box-shadow:inset -6px 0 8px rgba(0,0,0,.25);animation:b1Cork 1.6s cubic-bezier(.2,.7,.4,1) 1.2s both}
@keyframes b1Cork{0%{transform:none}30%{transform:translate(110px,-150px) rotate(220deg)}100%{transform:translate(160px,-40px) rotate(330deg)}}
.btl .rl{position:absolute;left:70px;top:46px;width:300px;height:78px;border-radius:40px;background:linear-gradient(180deg,#fdf6e3,#e9d3a1);box-shadow:inset 0 -8px 10px rgba(120,80,20,.25);animation:b1Roll 1.4s cubic-bezier(.4,0,.6,1) 1.4s both}
@keyframes b1Roll{0%{transform:none;opacity:1}60%{transform:translateX(360px);opacity:1}100%{transform:translateX(420px) scale(.6);opacity:0}}
.pop{position:absolute;left:520px;top:300px;z-index:8}
.pop i{position:absolute;width:var(--s);height:var(--s);border-radius:50%;border:2px solid rgba(255,255,255,.85);background:radial-gradient(circle at 30% 28%,#fff 0 12%,rgba(255,255,255,.15) 14%);opacity:0;animation:b1Pop 1.4s ease-out var(--t) both}
@keyframes b1Pop{0%{transform:translate(0,0) scale(.3);opacity:1}100%{transform:translate(var(--x),var(--y)) scale(1);opacity:0}}
/* Ninja trong bong bóng */
.nb{position:absolute;left:800px;top:258px;width:210px;height:210px;border-radius:50%;border:5px solid rgba(255,255,255,.75);background:radial-gradient(circle at 30% 26%,rgba(255,255,255,.9) 0 6%,rgba(255,255,255,.26) 7% 56%,rgba(255,255,255,.1));z-index:9;animation:kPop .7s cubic-bezier(.3,1.7,.5,1) .6s both,b1Nb 4.4s ease-in-out 1.3s infinite}
.nb i{position:absolute;left:24px;top:30px;width:160px;height:150px;background:url(${LV('ic_ninja_1.png')}) center/contain no-repeat;animation:b1Hi 1.1s ease-in-out infinite alternate}
@keyframes b1Nb{0%,100%{transform:translate(0,0) rotate(-3deg)}50%{transform:translate(-12px,-18px) rotate(4deg)}}
@keyframes b1Hi{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
/* giấy da bung ra */
.sc{position:absolute;left:62px;right:62px;top:458px;height:950px;z-index:8}
.rod{position:absolute;left:-18px;right:-18px;height:38px;border-radius:19px;background:linear-gradient(180deg,#d39a5c,#8a5a2b 60%,#5e3a17);box-shadow:0 8px 14px rgba(40,20,5,.35);z-index:2}
.rod::before,.rod::after{content:'';position:absolute;top:-6px;width:30px;height:50px;border-radius:10px;background:linear-gradient(180deg,#f1c232,#b8860b)}
.rod::before{left:-6px}.rod::after{right:-6px}
.rod.a{top:0}.rod.z{top:0;animation:b1Down 1.1s cubic-bezier(.3,0,.2,1) 1.9s both}
@keyframes b1Down{from{transform:translateY(0)}to{transform:translateY(912px)}}
.pp{position:absolute;left:0;right:0;top:19px;height:912px;clip-path:inset(0 0 100% 0);animation:b1Open 1.1s cubic-bezier(.3,0,.2,1) 1.9s forwards;
  background:radial-gradient(120% 80% at 50% 45%,#fdf6e3 55%,#ecd7a6 92%,#d9bc80),linear-gradient(#fdf6e3,#fdf6e3);box-shadow:inset 0 0 40px rgba(140,100,40,.25);text-align:center;padding:34px 46px 0}
@keyframes b1Open{to{clip-path:inset(0 0 0 0)}}
.pp > *{animation:kIn .7s cubic-bezier(.2,.9,.3,1.1) var(--t) both}
.pp h1{font-family:'Migii Serif',serif;font-size:88px;line-height:1.05;color:#0f4f46}
.pp h2{font-size:40px;font-weight:800;color:#1c7a6c;margin-top:4px}
.pp .ld{font-size:26px;color:#8a6d3b;margin-top:6px}
.wv{display:block;width:420px;height:24px;margin:16px auto 6px}
.wv path{fill:none;stroke:#48bcaa;stroke-width:5;stroke-linecap:round}
.shells{display:flex;justify-content:center;align-items:flex-end;gap:26px;height:252px}
.sh{width:250px;text-align:center;animation:kPop .7s cubic-bezier(.3,1.7,.5,1) var(--t) both}
.sh .s{position:relative;width:180px;height:132px;margin:0 auto;border-radius:50% 50% 14% 14% / 80% 80% 20% 20%;
  background:radial-gradient(60% 50% at 40% 30%,rgba(255,255,255,.7),transparent 70%),repeating-conic-gradient(from -90deg at 50% 100%,var(--a) 0 9deg,var(--b) 9deg 18deg);box-shadow:0 10px 18px rgba(120,80,20,.25);animation:b1Sh 2.6s ease-in-out infinite alternate}
@keyframes b1Sh{from{transform:rotate(-3deg)}to{transform:rotate(3deg) translateY(-6px)}}
.sh .s i{position:absolute;left:50%;bottom:-18px;width:66px;height:66px;margin-left:-33px;border-radius:50%;background:var(--mg);font-family:'Migii Serif',serif;font-size:38px;line-height:66px;color:#fff;box-shadow:0 0 0 4px #fff,0 6px 12px rgba(0,0,0,.2);text-shadow:0 2px 0 rgba(0,0,0,.25)}
.sh b{display:block;font-size:31px;color:#0f4f46;margin-top:26px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.sh span{font-size:24px;font-weight:700;color:#1c7a6c}
.sh.r1 .s{width:210px;height:154px}
.pp h4{font-size:28px;font-weight:800;color:#0f4f46;margin-top:18px}
.pearls{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:12px;padding:0 20px}
.pearls span{font-size:25px;font-weight:800;color:#0f4f46;border-radius:30px;padding:6px 22px;background:radial-gradient(80% 120% at 30% 20%,#fff,#f3ecff 40%,#d9f5ef 75%,#c3e6f5);box-shadow:inset 0 -4px 8px rgba(0,80,80,.15),0 4px 8px rgba(120,80,20,.2);animation:kPop .6s cubic-bezier(.3,1.7,.5,1) var(--t) both}
.sr{display:flex;justify-content:center;gap:34px;margin-top:22px}
.sr div{font-size:23px;font-weight:700;color:#8a6d3b}.sr b{display:block;font-size:48px;color:#1c7a6c;line-height:1.05}
.cta{position:absolute;left:56px;right:56px;top:1440px;height:150px;background:rgba(255,255,255,.95);border-radius:40px;display:flex;align-items:center;gap:24px;padding:0 30px;box-shadow:0 14px 30px rgba(3,50,54,.35);z-index:8}
.cta img{width:94px;height:94px;border-radius:24px;flex:none}
.cta .t1{font-size:38px;font-weight:800;color:#0f4f46}.cta .t1 b{color:#1c7a6c}.cta .t2{font-size:24px;color:#506762;margin-top:4px}.cta .t2 b{color:#1c7a6c}
`;
const SHELL = [['#ffd9a8', '#ffc078'], ['#e8f0f5', '#c9d6df'], ['#ffc9c0', '#f6a596']];
exports.html = `
<div class="btl"><i class="rl"></i><i class="gl"></i><i class="nk"></i><i class="lip"></i><i class="ck"></i></div>
<div class="pop">${range(14, (i) => `<i style="--s:${Math.round(14 + rnd(i, 3) * 34)}px;--x:${Math.round(rnd(i, 5) * 260 - 60)}px;--y:${Math.round(-60 - rnd(i, 7) * 200)}px;--t:${(1.2 + rnd(i, 9) * .4).toFixed(2)}s"></i>`)}</div>
<div class="nb"><i></i></div>
<div class="sc"><i class="rod a"></i><div class="pp">
<h1 style="--t:2.6s">Cảm ơn mọi người!</h1><h2 style="--t:2.75s">đã chơi cùng Migii TOEIC</h2><div class="ld" style="--t:2.9s">Phiên live hôm nay đến đây là hết rồi</div>
<svg class="wv" viewBox="0 0 420 24" style="--t:3s"><path d="M4 12 Q30 0 56 12 T108 12 T160 12 T212 12 T264 12 T316 12 T368 12 T416 12"/></svg>
<div class="shells" style="--t:3s">${[2, 1, 3].map((r, k) => { const p = D.top[r - 1]; return `<div class="sh r${r}" style="--t:${(3.1 + k * .2).toFixed(2)}s;--a:${SHELL[r - 1][0]};--b:${SHELL[r - 1][1]};--mg:${MEDAL[r - 1]}"><div class="s"><i>${r}</i></div><b>${esc(p.name)}</b><span>${p.score} điểm</span></div>`; }).join('')}</div>
<h4 style="--t:3.6s">💝 Cảm ơn những bạn đã tặng quà</h4>
<div class="pearls" style="--t:3.7s">${D.gifters.map((g, i) => `<span style="--t:${(3.8 + i * .1).toFixed(2)}s">${esc(g)}</span>`).join('')}</div>
<div class="sr" style="--t:4.3s">${STATS.map(([n, l], i) => `<div>${cu(n, 4.4 + i * .12)}${l}</div>`).join('')}</div>
</div><i class="rod z"></i></div>
${cta(4.6)}
`;
