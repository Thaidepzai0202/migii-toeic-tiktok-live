// Trang so sánh (man_cho_2.js): giao diện lấy từ skins/bien.js (file game thật dùng), ở đây chỉ thêm MÀN CHỜ VẼ MẪU (cho) của bản so sánh.
Object.assign(exports, require('../../../skins/bien'));
const { D, site, rules, gold, app, cd, chars } = require('./chung');
const { DROP_BG } = exports;

// ---------- màn chờ
exports.cho = {
  css: `
#cho{color:#fff}
#cho .hd{position:absolute;left:0;right:0;top:288px;text-align:center;z-index:8}
#cho .tag{display:inline-block;font-size:28px;font-weight:600;background:rgba(255,255,255,.24);border:2px solid rgba(255,255,255,.6);border-radius:40px;padding:6px 26px}
/* tên game: chữ trắng, nước dâng sóng bên trong */
#cho h1{font-size:184px;font-weight:800;line-height:1.08;filter:drop-shadow(0 8px 0 rgba(10,79,85,.55))}
#cho h1 .ch{display:inline-block;color:transparent;-webkit-background-clip:text;background-clip:text;background-color:#fff;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='240'%3E%3Cpath d='M0 26 Q50 0 100 26 T200 26 V240 H0z' fill='%237ee8d8'/%3E%3Cpath d='M0 44 Q50 22 100 44 T200 44 V240 H0z' fill='%2348d6c2'/%3E%3C/svg%3E");
  background-repeat:repeat-x;background-size:200px 240px;animation:bWv 2.6s linear infinite,bLv 5s ease-in-out calc(var(--i)*-.6s) infinite alternate,bCh 3s ease-in-out calc(var(--i)*-.55s) infinite alternate}
@keyframes bWv{from{background-position-x:0}to{background-position-x:200px}}
@keyframes bLv{from{background-position-y:120px}to{background-position-y:70px}}
@keyframes bCh{from{transform:translateY(-12px) rotate(-4deg)}to{transform:translateY(12px) rotate(4deg)}}
#cho .nb{position:absolute;left:96px;top:566px;width:330px;height:330px;border-radius:50%;border:5px solid rgba(255,255,255,.75);background:radial-gradient(circle at 30% 26%,rgba(255,255,255,.9) 0 6%,rgba(255,255,255,.26) 7% 56%,rgba(255,255,255,.1));z-index:7;animation:bNb 4.4s ease-in-out infinite}
#cho .nb i{position:absolute;left:44px;top:60px;width:244px;height:218px;animation:bHi 2.2s ease-in-out infinite alternate}
@keyframes bNb{0%,100%{transform:translate(0,0) rotate(-3deg)}50%{transform:translate(18px,-30px) rotate(4deg)}}
@keyframes bHi{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
/* giọt nước đếm ngược: mực nước rút theo --p, mỗi giây nhỏ một giọt xuống toả vòng sóng */
#cho .dw{position:absolute;left:610px;top:520px;width:340px;height:440px;z-index:7}
#cho .dp{position:absolute;left:35px;top:96px;width:270px;height:270px;border-radius:0 50% 50% 50%;transform:rotate(45deg);overflow:hidden;background:rgba(10,79,85,.55);box-shadow:0 0 0 5px rgba(255,255,255,.8),inset 0 0 40px rgba(255,255,255,.35);animation:bDp 3s ease-in-out infinite alternate}
@keyframes bDp{from{border-radius:0 50% 50% 50%}to{border-radius:0 46% 52% 48%}}
#cho .dp .in{position:absolute;inset:-22%;transform:rotate(-45deg)}
#cho .lv{position:absolute;left:-60%;width:220%;aspect-ratio:1;top:calc(10% + 80% * var(--p,0));border-radius:43%;background:#48e0c8;animation:bSpin 6s linear infinite}
#cho .lv.b{border-radius:40%;background:rgba(160,246,232,.6);animation-duration:9s;animation-direction:reverse;margin-top:-12px}
@keyframes bSpin{to{transform:rotate(360deg)}}
#cho .dw .hl{position:absolute;left:86px;top:170px;width:40px;height:74px;border-radius:50%;background:rgba(255,255,255,.75);transform:rotate(24deg);filter:blur(2px)}
#cho .num{position:absolute;left:0;right:0;top:122px;height:230px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
#cho .cd{font-size:128px;font-weight:700;color:#fff;text-shadow:0 5px 0 #0a4f55,0 0 24px rgba(10,79,85,.7)}
#cho .cd.chg{animation:bTick .55s cubic-bezier(.3,1.6,.5,1)}
@keyframes bTick{from{transform:translateY(34px) scale(.7);opacity:.3}to{transform:none;opacity:1}}
#cho .num span{font-size:24px;font-weight:700;text-shadow:0 3px 0 #0a4f55}
#cho .dw .dr{position:absolute;left:158px;top:388px;width:24px;height:32px;border-radius:50% 50% 50% 50% / 38% 38% 62% 62%;background:linear-gradient(180deg,#a0f6e8,#fff);opacity:0}
#cho.beat .dw .dr{animation:bDrip .9s cubic-bezier(.6,0,1,.6)}
@keyframes bDrip{0%{transform:scale(.3);opacity:0}25%{transform:scale(1);opacity:1}80%{transform:translateY(74px) scaleY(1.3);opacity:1}100%{transform:translateY(80px);opacity:0}}
#cho .dw .rp{position:absolute;left:50px;top:444px;width:240px;height:56px;border-radius:50%;border:4px solid rgba(255,255,255,.9);opacity:0}
#cho.beat .dw .rp{animation:bRip 1s ease-out .7s}#cho.beat .dw .rp.b{animation-delay:.85s}
@keyframes bRip{from{transform:scale(.1);opacity:.95}to{transform:scale(1.15);opacity:0}}
#cho.urgent .lv{background:#ff8a80}#cho.urgent .lv.b{background:rgba(255,138,128,.55)}#cho.urgent .dp{animation:bUrg .5s ease-in-out infinite alternate}
@keyframes bUrg{from{transform:rotate(45deg) scale(1)}to{transform:rotate(45deg) scale(1.06)}}
#cho .rules{bottom:590px;background:rgba(255,255,255,.2);border:2px solid rgba(255,255,255,.6);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);animation:bCard 5s ease-in-out infinite alternate}
@keyframes bCard{from{transform:translateY(-5px)}to{transform:translateY(7px)}}
#cho .rules .r{animation:bIn .8s cubic-bezier(.2,.9,.3,1.2) calc(.5s + var(--i)*.14s) both}
@keyframes bIn{from{opacity:0;transform:translateY(70px) scale(.9)}to{opacity:1;transform:none}}
/* biểu tượng luật nằm trong giọt nước */
#cho .rules .ic{border-radius:50% 50% 50% 50% / 58% 58% 42% 42%;background:${DROP_BG},rgba(126,232,216,.4);box-shadow:inset 0 -4px 7px rgba(255,255,255,.6),inset 0 4px 6px rgba(3,60,62,.25),0 5px 8px rgba(3,50,54,.3);color:#fff;animation:bIc 3s ease-in-out calc(var(--i)*.4s) infinite alternate}
@keyframes bIc{from{transform:scale(1,1)}to{transform:translateY(-6px) scale(1.08,.94)}}
#cho .rules b{color:#fff3b0}
#cho .goldw{bottom:460px}#cho .gt{color:#fff}
#cho .gold .g{background:rgba(255,255,255,.2);border:2px solid rgba(255,255,255,.6);border-radius:44px;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);animation:bChip 3.4s ease-in-out calc(var(--i)*.5s) infinite alternate}
@keyframes bChip{to{transform:translateY(-10px)}}
#cho .gold .rk{background:#fff;color:#1c7a6c}#cho .g1 .rk{background:#ffc93c;color:#6b4a00}#cho .gold .pt{color:#fff3b0}
#cho .app{background:rgba(255,255,255,.92);color:#10201e}#cho .app .t1{color:#506762}#cho .app .t2 b{color:#1c7a6c}
`,
  html: `${exports.bg('cho')}
${site()}
<div class="hd"><div class="tag">Lượt ${D.luot} · sắp bắt đầu</div><h1>${chars(D.game.name)}</h1></div>
<div class="nb"><i class="mi wave"></i></div>
<div class="dw"><div class="dp"><div class="in"><i class="lv b"></i><i class="lv"></i></div></div><i class="hl"></i><div class="num">${cd()}<span>giây nữa</span></div><i class="dr"></i><i class="rp"></i><i class="rp b"></i></div>
${rules()}${gold()}${app()}
`,
};
