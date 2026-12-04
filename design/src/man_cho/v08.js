// 8 · Rạp chiếu phim: nền tối ấm, hạt nhiễu và vệt xước phim cũ, vòng đếm kiểu đầu cuộn phim có kim quét mỗi giây, dải phim chạy tên các game, bảng clap đập, luật chơi in trên vé.
const { D, rnd, range, site, rules, gold, app, cd, ticker } = require('./chung');

exports.name = 'Rạp chiếu phim';
exports.note = 'Phim cũ sắp chiếu: hạt nhiễu, vệt xước, tia máy chiếu chập chờn. Vòng đếm kiểu đầu cuộn phim có kim quét mỗi giây, dải phim chạy tên các game, bảng clap đập, luật in trên vé.';
exports.css = `
@property --v8a{syntax:'<angle>';inherits:false;initial-value:0deg}
#v8{background:radial-gradient(90% 56% at 50% 38%,#4a3524 0%,#22180f 54%,#0b0705 100%);color:#f3e7cf}
#v8 .beam{position:absolute;right:-60px;top:110px;width:1500px;height:980px;background:linear-gradient(205deg,rgba(255,240,200,.34),rgba(255,240,200,.05) 62%,transparent);clip-path:polygon(100% 0,0 52%,0 100%,36% 100%);animation:v8flk .14s steps(2) infinite}
@keyframes v8flk{50%{opacity:.78}}
#v8 .mote{position:absolute;width:var(--s);height:var(--s);border-radius:50%;background:rgba(255,240,200,.7);animation:v8mote var(--d) linear var(--t) infinite}
@keyframes v8mote{from{transform:translate(0,0);opacity:0}20%{opacity:1}to{transform:translate(-180px,140px);opacity:0}}
#v8 .grain{position:absolute;inset:-60px;background-image:radial-gradient(rgba(255,255,255,.10) 1px,transparent 1.5px);background-size:7px 7px;z-index:41;pointer-events:none;animation:v8grain .4s steps(4) infinite}
@keyframes v8grain{25%{transform:translate(-9px,13px)}50%{transform:translate(11px,-7px)}75%{transform:translate(-5px,-11px)}}
#v8 .scr{position:absolute;top:0;width:3px;height:1920px;background:rgba(255,240,200,.3);z-index:41;animation:v8scr var(--d) steps(1) var(--t) infinite}
@keyframes v8scr{0%{transform:translateX(0);opacity:.6}12%{transform:translateX(60px);opacity:0}40%{transform:translateX(-140px);opacity:.5}47%{opacity:0}73%{transform:translateX(210px);opacity:.4}78%{opacity:0}}
#v8 .vig{position:absolute;inset:0;z-index:42;pointer-events:none;background:radial-gradient(100% 62% at 50% 46%,transparent 54%,rgba(0,0,0,.6) 100%)}
#v8 .site{background:#f3e7cf}
#v8 .hd{position:absolute;left:0;right:0;top:286px;text-align:center;z-index:8;animation:v8jit .3s steps(2) infinite}
@keyframes v8jit{50%{transform:translate(1.5px,-1.5px)}}
#v8 .tag{display:inline-block;font-size:26px;font-weight:700;letter-spacing:.32em;color:#f3e7cf;background:#a11d1d;border-radius:8px;padding:6px 22px 6px 30px;animation:v8tag 1.2s steps(2,jump-none) infinite}
@keyframes v8tag{50%{background:#d43a3a;box-shadow:0 0 26px rgba(212,58,58,.9)}}
#v8 h1{font-family:'Migii Serif',serif;font-size:158px;line-height:1.08;color:#f3e7cf;text-shadow:6px 6px 0 #a11d1d,0 0 44px rgba(255,240,200,.35)}
#v8 .strip{position:absolute;left:-40px;right:-40px;top:488px;height:84px;background:#070403;transform:rotate(-2deg);z-index:6;box-shadow:0 10px 24px rgba(0,0,0,.5)}
#v8 .strip::before,#v8 .strip::after{content:'';position:absolute;left:0;right:0;height:12px;background:repeating-linear-gradient(90deg,#f3e7cf 0 16px,transparent 16px 44px);animation:v8hole 1.2s linear infinite}
#v8 .strip::before{top:7px}#v8 .strip::after{bottom:7px}
@keyframes v8hole{to{background-position:-44px 0}}
#v8 .tick{top:23px}#v8 .tick .tk{animation-duration:30s}
#v8 .tick span{color:#f3e7cf;border:2px solid rgba(243,231,207,.45);border-radius:6px;padding:0 16px;line-height:34px;font-size:24px}#v8 .tick span.now{background:#f3e7cf;color:#22180f}#v8 .tick i{padding:0 8px;opacity:0}
#v8 .ld{position:absolute;left:372px;top:580px;width:336px;height:336px;z-index:7}
#v8 .ld .dk{position:absolute;inset:0;border-radius:50%;background:#2c2015;border:6px solid #f3e7cf;overflow:hidden}
#v8 .ld .swp{position:absolute;inset:0;border-radius:50%;background:conic-gradient(rgba(243,231,207,.42) var(--v8a),transparent 0)}
#v8.beat .ld .swp{animation:v8swp 1s linear}
@keyframes v8swp{from{--v8a:0deg}to{--v8a:360deg}}
#v8 .ld .in{position:absolute;inset:34px;border-radius:50%;border:3px solid rgba(243,231,207,.75)}
#v8 .ld .ln{position:absolute;background:rgba(243,231,207,.6)}
#v8 .ld .ln.h{left:-34px;right:-34px;top:50%;height:3px;margin-top:-1.5px}#v8 .ld .ln.v{top:-18px;bottom:-18px;left:50%;width:3px;margin-left:-1.5px}
#v8 .ld .nb{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
#v8 .cd{font-family:'Migii Serif',serif;font-size:176px;color:#f3e7cf;text-shadow:0 0 30px rgba(255,240,200,.5)}
#v8 .cd.chg{animation:v8tick .3s steps(3)}
@keyframes v8tick{0%{opacity:.55;transform:translate(6px,-6px) scale(1.12)}40%{opacity:1;transform:translate(-4px,3px)}100%{transform:none}}
#v8 .nb span{font-size:22px;font-weight:700;letter-spacing:.2em;margin-top:2px}
#v8.urgent .cd{color:#ff8a80}#v8.urgent .ld .dk{border-color:#ff8a80}
#v8 .clap{position:absolute;left:64px;top:640px;width:264px;height:230px;z-index:7;animation:v8clapw 3s ease-in-out infinite alternate}
@keyframes v8clapw{from{transform:rotate(-7deg)}to{transform:rotate(-3deg)}}
#v8 .clap .arm,#v8 .clap .bar{position:absolute;left:0;width:264px;height:40px;border-radius:6px;background:repeating-linear-gradient(115deg,#f3e7cf 0 26px,#15100c 26px 52px);border:3px solid #f3e7cf}
#v8 .clap .arm{top:0;transform-origin:8px 100%;animation:v8clap 2.2s cubic-bezier(.6,0,.9,.4) infinite}
@keyframes v8clap{0%,62%{transform:rotate(-30deg)}72%,88%{transform:rotate(0)}100%{transform:rotate(-30deg)}}
#v8 .clap .bar{top:44px}
#v8 .clap .bd{position:absolute;left:0;top:88px;width:264px;height:142px;border-radius:8px;background:#15100c;border:3px solid #f3e7cf;padding:12px 16px;font-size:23px;font-weight:700;letter-spacing:.06em;line-height:1.5}
#v8 .clap .bd u{display:block;text-decoration:none;border-bottom:2px solid rgba(243,231,207,.4)}#v8 .clap .bd u:last-child{border:0}
#v8 .nj{position:absolute;right:-24px;top:650px;width:270px;height:242px;z-index:7;transform-origin:90% 90%;animation:v8nj 5s ease-in-out infinite}
@keyframes v8nj{0%,100%{transform:translateX(210px) rotate(14deg)}16%,74%{transform:translateX(0) rotate(-6deg)}30%,58%{transform:translateX(0) rotate(5deg)}44%{transform:translateX(0) rotate(-6deg)}90%{transform:translateX(210px) rotate(14deg)}}
#v8 .rules{bottom:590px;background:#f3e7cf;color:#22180f;border-radius:22px;outline:3px dashed rgba(34,24,15,.3);outline-offset:-13px;-webkit-mask:radial-gradient(circle 26px at 0 50%,transparent 96%,#000 100%) left/51% 100% no-repeat,radial-gradient(circle 26px at 100% 50%,transparent 96%,#000 100%) right/51% 100% no-repeat;mask:radial-gradient(circle 26px at 0 50%,transparent 96%,#000 100%) left/51% 100% no-repeat,radial-gradient(circle 26px at 100% 50%,transparent 96%,#000 100%) right/51% 100% no-repeat}
#v8 .rules .r{animation:v8in .6s ease-out calc(.5s + var(--i)*.14s) both}
@keyframes v8in{from{opacity:0;transform:translateX(-50px);filter:blur(8px)}to{opacity:1;transform:none;filter:none}}
#v8 .rules .ic{border-radius:50%;background:#22180f;color:#f3e7cf;animation:v8ic 6s ease-in-out calc(1.6s + var(--i)*1.1s) infinite}
@keyframes v8ic{0%,10%,100%{transform:none}5%{transform:scale(1.25) rotate(-14deg);background:#a11d1d}}
#v8 .rules b{color:#a11d1d}
#v8 .goldw{bottom:462px}#v8 .gt{color:#f3e7cf}
#v8 .gold .g{background:#22180f;border:2px solid rgba(243,231,207,.45);border-radius:12px;animation:v8chip 2.8s ease-in-out calc(var(--i)*.4s) infinite}
@keyframes v8chip{50%{border-color:#f3e7cf;transform:translateY(-5px)}}
#v8 .gold .rk{background:#f3e7cf;color:#22180f}#v8 .g1 .rk{background:#f1c232}#v8 .gold .pt{color:#f1c232}
#v8 .app{background:#f3e7cf;color:#22180f;border-radius:18px}#v8 .app .t1{color:#5b4a3a}#v8 .app .t2 b{color:#a11d1d}
`;
exports.html = `
<i class="beam"></i>
${range(18, (i) => `<i class="mote" style="left:${Math.round(300 + rnd(i, 2) * 760)}px;top:${Math.round(180 + rnd(i, 4) * 700)}px;--s:${Math.round(3 + rnd(i, 6) * 6)}px;--d:${(4 + rnd(i, 8) * 5).toFixed(1)}s;--t:-${(rnd(i, 3) * 9).toFixed(1)}s"></i>`)}
${site()}
<div class="hd"><div class="tag">SẮP CHIẾU</div><h1>${D.game.name}</h1></div>
<div class="strip">${ticker()}</div>
<div class="clap"><i class="arm"></i><i class="bar"></i><div class="bd"><u>LƯỢT &nbsp; ${D.luot}</u><u>GAME &nbsp; ${D.game.name.toUpperCase()}</u><u>20 CÂU · 10 GIÂY</u></div></div>
<div class="ld"><div class="dk"><i class="swp"></i></div><i class="in"></i><i class="ln h"></i><i class="ln v"></i><div class="nb">${cd()}<span>GIÂY</span></div></div>
<i class="mi wave nj"></i>
${rules()}${gold()}${app()}
<i class="scr" style="left:260px;--d:3.1s;--t:-1s"></i><i class="scr" style="left:700px;--d:4.3s;--t:-2.4s"></i><i class="grain"></i><i class="vig"></i>
`;
