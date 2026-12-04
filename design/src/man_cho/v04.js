// 4 · Ô chữ lật: nền sáng, lưới ô chữ lật ngẫu nhiên, tên game ghép bằng ô chữ lật lần lượt, đồng hồ lật từng số, Ninja tung hứng A B C D.
const { D, rnd, range, site, rules, gold, app } = require('./chung');

const AZ = 'ABCDEFGHIKLMNOPRSTUVWY';
const pts = { W: 4, O: 1, R: 1, D: 2 };
const ARC = 'M 30 250 C 30 -40, 330 -40, 330 250'; // đường tung hứng qua đầu Ninja

exports.name = 'Ô chữ lật';
exports.note = 'Nền sáng, sạch. Lưới ô chữ phía sau lật ngẫu nhiên, tên game ghép bằng ô chữ lật lần lượt, đồng hồ lật từng số, Ninja tung hứng bốn ô A B C D.';
exports.css = `
#v4{background:#f3fbf9}
#v4 .bgt{position:absolute;inset:0;display:grid;grid-template-columns:repeat(9,120px);grid-auto-rows:120px;perspective:1400px}
#v4 .bgt i{margin:8px;border-radius:22px;background:rgba(72,188,170,.10);color:rgba(72,188,170,.30);font-size:54px;font-weight:700;display:grid;place-items:center}
#v4 .bgt i.fx{animation:v4bg var(--d) ease-in-out var(--t) infinite}
@keyframes v4bg{0%,78%,100%{transform:none;background:rgba(72,188,170,.10);color:rgba(72,188,170,.30)}86%{transform:rotateX(90deg);background:rgba(72,188,170,.55);color:#fff}94%{transform:rotateX(0);background:rgba(72,188,170,.38);color:#fff}}
#v4 .ttl{position:absolute;left:0;right:0;top:318px;display:flex;justify-content:center;gap:18px;perspective:1200px;z-index:8}
#v4 .tl{position:relative;width:196px;height:196px;border-radius:36px;background:#fff;box-shadow:0 14px 0 #b6e3da,0 34px 44px rgba(28,122,108,.2);font-family:'Migii Serif',serif;font-size:140px;line-height:196px;text-align:center;color:#1c7a6c;animation:v4flip 4.4s cubic-bezier(.4,0,.3,1) calc(var(--i)*.22s) infinite}
#v4 .tl:first-child{background:#1c7a6c;color:#fff;box-shadow:0 14px 0 #0f4f46,0 34px 44px rgba(28,122,108,.3)}
#v4 .tl em{position:absolute;right:16px;bottom:10px;font:700 26px/1 "Avenir Next",sans-serif;font-style:normal;opacity:.6}
@keyframes v4flip{0%,62%,100%{transform:none}72%{transform:translateY(-34px) rotateX(-180deg)}82%{transform:translateY(0) rotateX(-360deg)}88%{transform:translateY(-12px) rotateX(-360deg)}94%{transform:rotateX(-360deg)}}
#v4 .sub{position:absolute;left:0;right:0;top:546px;display:flex;justify-content:center;gap:14px;align-items:center;font-size:34px;font-weight:600;color:#0f4f46;z-index:8}
#v4 .sub em{font-style:normal;font-size:26px;font-weight:700;color:#fff;background:#f7a033;border-radius:30px;padding:6px 20px;animation:v4pill 2s ease-in-out infinite}
@keyframes v4pill{50%{transform:scale(1.08) rotate(-2deg)}}
#v4 .nj{position:absolute;left:150px;top:650px;width:236px;height:262px;background-position:50% 100%;transform-origin:50% 100%;animation:v4nj 1.1s ease-in-out infinite alternate;z-index:7}
@keyframes v4nj{from{transform:rotate(-3deg) scale(1,1)}to{transform:rotate(3deg) scale(1.02,.97)}}
#v4 .jg{position:absolute;left:88px;top:612px;width:360px;height:300px;z-index:6}
#v4 .jg i{position:absolute;left:0;top:0;width:78px;height:78px;margin:-39px;border-radius:18px;background:#fff;box-shadow:0 8px 0 #b6e3da;color:#1c7a6c;font-size:44px;font-weight:700;display:grid;place-items:center;offset-path:path('${ARC}');offset-rotate:0deg;animation:v4jug 2.4s cubic-bezier(.45,.05,.55,.95) calc(var(--i)*-.6s) infinite}
#v4 .jg i:nth-child(2){background:#48bcaa;color:#fff;box-shadow:0 8px 0 #1c7a6c}#v4 .jg i:nth-child(4){background:#ffc93c;color:#6b4a00;box-shadow:0 8px 0 #d99a00}
@keyframes v4jug{0%{offset-distance:0%;transform:rotate(0)}50%{offset-distance:100%;transform:rotate(360deg)}100%{offset-distance:0%;transform:rotate(0)}}
#v4 .clk{position:absolute;left:590px;top:600px;width:400px;text-align:center;z-index:7}
#v4 .clk .lb{font-size:30px;font-weight:600;color:#3b524e}
#v4 .dg{display:flex;justify-content:center;gap:16px;margin:10px 0 8px;perspective:900px}
#v4 .dg > i{position:relative;width:172px;height:222px;border-radius:28px;background:linear-gradient(180deg,#17685c 0 50%,#0f4f46 50% 100%);box-shadow:0 12px 0 #093a33,0 26px 36px rgba(15,79,70,.3);display:grid;place-items:center;overflow:hidden;transition:background .4s}
#v4 .dg > i::after{content:'';position:absolute;left:0;right:0;top:50%;height:4px;margin-top:-2px;background:rgba(0,0,0,.35)}
#v4 .cd{font-size:178px;font-weight:700;color:#fff;line-height:1}
#v4 .cd.chg{animation:v4flap .5s cubic-bezier(.3,1.4,.5,1)}
@keyframes v4flap{from{transform:rotateX(-92deg);opacity:.3}to{transform:none;opacity:1}}
#v4.urgent .dg > i{background:linear-gradient(180deg,#f0626e 0 50%,#e5484d 50% 100%);box-shadow:0 12px 0 #a32a2f,0 26px 36px rgba(229,72,77,.3);animation:v4urg .5s ease-in-out infinite alternate}
@keyframes v4urg{to{transform:translateY(-6px)}}
#v4 .rules{bottom:590px;background:#fff;box-shadow:0 12px 0 #d7efe9,0 30px 44px rgba(28,122,108,.14)}
#v4 .rules .r{animation:v4in .55s cubic-bezier(.3,1.4,.5,1) calc(.5s + var(--i)*.1s) both}
@keyframes v4in{from{opacity:0;transform:translateY(40px) rotateX(60deg)}to{opacity:1;transform:none}}
#v4 .rules .ic{background:#1c7a6c;color:#fff;border-radius:14px;box-shadow:0 5px 0 #0f4f46;animation:v4ic 7s ease-in-out calc(2s + var(--i)*1.3s) infinite}
@keyframes v4ic{0%,8%,100%{transform:none}4%{transform:rotateY(180deg) translateY(-8px)}}
#v4 .rules b{color:#1c7a6c}
#v4 .goldw{bottom:466px}#v4 .gt{color:#1c7a6c}
#v4 .gold .g{background:#fff;box-shadow:0 8px 0 #d7efe9;animation:v4chip 3s ease-in-out calc(var(--i)*.35s) infinite}
@keyframes v4chip{50%{transform:translateY(-6px);box-shadow:0 14px 0 #d7efe9}}
#v4 .gold .rk{border-radius:12px;background:#e3f4f0;color:#1c7a6c}#v4 .g1 .rk{background:#ffc93c;color:#6b4a00}#v4 .gold .pt{color:#1c7a6c}
#v4 .app{background:#fff;box-shadow:0 8px 0 #d7efe9}#v4 .app .t1{color:#506762}#v4 .app .t2 b{color:#1c7a6c}
`;
exports.html = `
<div class="bgt">${range(144, (i) => `<i${rnd(i, 3) < .3 ? ` class="fx" style="--d:${(6 + rnd(i, 5) * 6).toFixed(1)}s;--t:-${(rnd(i, 7) * 12).toFixed(1)}s"` : ''}>${AZ[Math.floor(rnd(i, 9) * AZ.length)]}</i>`)}</div>
${site()}
<div class="ttl">${[...D.game.name.toUpperCase()].map((c, i) => `<div class="tl" style="--i:${i}">${c}<em>${pts[c] || 1}</em></div>`).join('')}</div>
<div class="sub"><em>Lượt ${D.luot}</em>${D.game.sub}</div>
<div class="jg">${['A', 'B', 'C', 'D'].map((c, i) => `<i style="--i:${i}">${c}</i>`).join('')}</div>
<i class="mi exam nj"></i>
<div class="clk"><div class="lb">Bắt đầu sau</div><div class="dg"><i><b class="cd" data-cd data-digit="0">2</b></i><i><b class="cd" data-cd data-digit="1">0</b></i></div><div class="lb">giây</div></div>
${rules()}${gold()}${app()}
`;
