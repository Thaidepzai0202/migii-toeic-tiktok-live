// Trang so sánh (man_cho_2.js): giao diện lấy từ skins/troi.js (file game thật dùng), ở đây chỉ thêm MÀN CHỜ VẼ MẪU (cho) của bản so sánh.
Object.assign(exports, require('../../../skins/troi'));
const { D, site, rules, gold, app, cd, ring, chars } = require('./chung');

// ---------- màn chờ
exports.cho = {
  css: `
#cho h1{font-family:'Migii Serif',serif;font-size:190px;line-height:1.05;color:#fff;text-shadow:0 6px 0 #1565c0,0 18px 34px rgba(13,60,120,.4)}
#cho .hd{position:absolute;left:0;right:0;top:286px;text-align:center;z-index:8}
#cho .tag{display:inline-block;font-size:28px;font-weight:600;color:#1565c0;background:rgba(255,255,255,.9);border-radius:40px;padding:8px 26px;animation:tIn .6s .1s both}
#cho h1 .ch{display:inline-block;animation:tWave 2.4s ease-in-out calc(var(--i)*.16s) infinite}
@keyframes tWave{0%,100%{transform:translateY(0) rotate(0)}30%{transform:translateY(-26px) rotate(-4deg)}60%{transform:translateY(6px) rotate(2deg)}}
#cho .sub{font-size:36px;font-weight:600;color:#0d3c78;margin-top:-6px;animation:tIn .6s .3s both}
@keyframes tIn{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
#cho .nj{position:absolute;left:84px;top:560px;width:420px;height:360px;z-index:7;animation:tNj 3.6s ease-in-out infinite}
#cho .nj .hero{position:absolute;left:44px;top:0;width:312px;height:342px}
#cho .nj .seat{position:absolute;left:0;top:236px;width:420px;height:150px}
@keyframes tNj{0%,100%{transform:translateY(0) rotate(-1.5deg)}50%{transform:translateY(-22px) rotate(1.5deg)}}
/* khinh khí cầu đếm ngược */
#cho .bl{position:absolute;left:590px;top:516px;width:380px;height:420px;z-index:7;scale:.86;transform-origin:50% 100%;animation:tBl 4.6s ease-in-out infinite}
@keyframes tBl{0%,100%{transform:translateY(0) rotate(-2.5deg)}50%{transform:translateY(-24px) rotate(2.5deg)}}
#cho .bl .env{position:absolute;left:30px;top:0;width:320px;height:336px;border-radius:50% 50% 50% 50% / 46% 46% 54% 54%;overflow:hidden;background:repeating-linear-gradient(90deg,#1565c0 0 40px,#fff 40px 80px,#3d9df2 80px 120px,#fff 120px 160px);box-shadow:inset -26px -20px 50px rgba(13,60,120,.35),inset 20px 16px 40px rgba(255,255,255,.5),0 24px 44px rgba(13,60,120,.3)}
#cho .bl .env::after{content:'';position:absolute;inset:0;background:radial-gradient(60% 55% at 32% 26%,rgba(255,255,255,.55),transparent 70%)}
#cho .bl .rope{position:absolute;top:318px;width:3px;height:66px;background:#0d3c78;transform-origin:50% 0}
#cho .bl .rope.a{left:148px;transform:rotate(14deg)}#cho .bl .rope.b{left:229px;transform:rotate(-14deg)}
#cho .bl .bsk{position:absolute;left:150px;top:374px;width:80px;height:46px;border-radius:8px 8px 16px 16px;background:repeating-linear-gradient(90deg,#0d3c78 0 10px,#1565c0 10px 20px);box-shadow:0 10px 16px rgba(13,60,120,.3)}
#cho .bl .disk{position:absolute;left:85px;top:56px;width:210px;height:210px;border-radius:50%;background:#fff;box-shadow:0 10px 26px rgba(13,60,120,.3)}
#cho .ring{position:absolute;left:85px;top:56px}
#cho .rb{stroke:rgba(21,101,192,.16)}#cho .rp{stroke:#3d9df2;transition:stroke .4s}
#cho .num{position:absolute;left:85px;top:56px;width:210px;height:210px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
#cho .cd{font-size:104px;font-weight:700;color:#0d3c78}
#cho .num span{font-size:24px;font-weight:600;color:#1565c0;margin-top:2px}
#cho.beat .cd{animation:tTick .5s cubic-bezier(.3,1.7,.5,1)}
@keyframes tTick{from{transform:scale(1.3)}to{transform:scale(1)}}
#cho.urgent .cd{color:#e5484d}#cho.urgent .rp{stroke:#e5484d}#cho.urgent .bl{animation-duration:1.2s}
#cho.go .bl{animation:tUp 1.6s cubic-bezier(.5,0,.8,.4) forwards}
@keyframes tUp{to{transform:translateY(-1100px) rotate(6deg)}}
#cho .rules{bottom:590px;background:rgba(255,255,255,.9);border:3px solid #fff;box-shadow:0 18px 44px rgba(13,60,120,.2)}
#cho .rules .r{animation:tIn .6s calc(.5s + var(--i)*.12s) both}
#cho .rules .ic{background:#d4e8fd;color:#1565c0;animation:tPop 6s calc(1.5s + var(--i)*1.2s) infinite}
@keyframes tPop{0%,10%,100%{transform:none}4%{transform:scale(1.3) rotate(-12deg)}7%{transform:scale(.94) rotate(6deg)}}
#cho .rules b{color:#1565c0}
#cho .goldw{bottom:460px}#cho .gt{color:#0d3c78}
#cho .gold .g{background:#fff;box-shadow:0 8px 22px rgba(13,60,120,.16);animation:tChip 3.2s ease-in-out calc(var(--i)*.4s) infinite}
@keyframes tChip{50%{transform:translateY(-8px)}}
#cho .g1 .rk{background:#1565c0;color:#fff}#cho .g2 .rk{background:#3d9df2;color:#fff}#cho .g3 .rk{background:#b5d5f5;color:#0d3c78}
#cho .gold .pt{color:#1565c0}
#cho .site{box-shadow:0 10px 30px rgba(13,60,120,.18)}#cho .site .nm b{color:#1565c0}#cho .site .live{color:#1565c0;background:#d4e8fd}
#cho .app{background:#fff;box-shadow:0 8px 22px rgba(13,60,120,.16)}#cho .app .t1{color:#4b6482}#cho .app .t2 b{color:#1565c0}
`,
  html: `${exports.bg('cho')}
${site()}
<div class="hd"><div class="tag">Lượt ${D.luot} · sắp bắt đầu</div><h1>${chars(D.game.name)}</h1><div class="sub">${D.game.sub}</div></div>
<div class="nj"><i class="mi hero"></i><i class="mi may3 seat"></i></div>
<div class="bl"><i class="rope a"></i><i class="rope b"></i><i class="bsk"></i><i class="env"></i><i class="disk"></i>${ring(210, 12)}<div class="num">${cd()}<span>giây nữa</span></div></div>
${rules()}${gold()}${app()}
`,
};
