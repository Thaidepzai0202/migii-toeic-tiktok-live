// 7 · Thẻ bài ánh kim: cùng họ với màn vinh danh "ba thẻ bài ánh kim" đã chốt. Thẻ game viền vàng nghiêng qua lại có vệt sáng lướt, đồng xu vàng đếm ngược, tia sáng xoay, sao lấp lánh, bụi vàng bay lên.
const { D, rnd, range, site, rules, gold, app, cd, ring } = require('./chung');

const SPARK = 'polygon(50% 0,58% 42%,100% 50%,58% 58%,50% 100%,42% 58%,0 50%,42% 42%)';
const FOIL = 'linear-gradient(120deg,#b8860b 0%,#f7d774 18%,#fff8dc 32%,#e3b62c 48%,#b8860b 62%,#fff1a8 80%,#c9971a 100%)';

exports.name = 'Thẻ bài ánh kim';
exports.note = 'Cùng họ với màn vinh danh đã chốt: thẻ game viền vàng nghiêng qua lại có vệt sáng lướt, đồng xu vàng đếm ngược, tia sáng xoay, sao lấp lánh, bụi vàng bay lên.';
exports.css = `
#v7{background:linear-gradient(180deg,#fff8ea 0%,#f7fbf6 58%,#fff 100%)}
#v7 .rays{position:absolute;left:-540px;top:-390px;width:2160px;height:2160px;border-radius:50%;background:repeating-conic-gradient(rgba(241,194,50,.26) 0 6deg,transparent 6deg 16deg);-webkit-mask:radial-gradient(circle,#000 0 18%,transparent 52%);mask:radial-gradient(circle,#000 0 18%,transparent 52%);animation:v7rot 70s linear infinite}
@keyframes v7rot{to{transform:rotate(360deg)}}
#v7 .sk{position:absolute;width:var(--s);height:var(--s);background:linear-gradient(135deg,#fff3b0,#e3b62c);clip-path:${SPARK};animation:v7sk var(--d) ease-in-out var(--t) infinite}
@keyframes v7sk{0%,100%{transform:scale(0) rotate(0);opacity:0}50%{transform:scale(1) rotate(45deg);opacity:1}}
#v7 .du{position:absolute;width:var(--s);height:var(--s);border-radius:50%;background:#e3b62c;animation:v7du var(--d) linear var(--t) infinite}
@keyframes v7du{0%{transform:translate(0,0);opacity:0}15%{opacity:.85}100%{transform:translate(var(--x),-520px);opacity:0}}
#v7 .site{box-shadow:0 0 0 3px #e7c35a}
#v7 .hd{position:absolute;left:0;right:0;top:284px;text-align:center;z-index:8}
#v7 .tag{font-size:26px;font-weight:700;letter-spacing:.34em;color:#9a6a00}
#v7 .tag::before,#v7 .tag::after{content:'';display:inline-block;vertical-align:middle;width:120px;height:3px;margin:0 22px;background:linear-gradient(90deg,transparent,#e3b62c)}#v7 .tag::after{transform:scaleX(-1)}
#v7 h2{font-family:'Migii Serif',serif;font-size:104px;line-height:1.12;background:linear-gradient(120deg,#8a6508 0%,#d9a520 20%,#f3d36a 34%,#b8860b 50%,#8a6508 64%,#e3b62c 82%,#9a7209 100%);background-size:240% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 4px 0 rgba(122,82,0,.28));animation:v7foil 3.6s linear infinite}
@keyframes v7foil{from{background-position:240% 0}to{background-position:0 0}}
#v7 .cw{position:absolute;left:100px;top:452px;width:400px;height:452px;perspective:1300px;z-index:7}
#v7 .card{position:absolute;inset:0;border-radius:36px;padding:11px;background:${FOIL};background-size:240% 100%;box-shadow:0 30px 50px rgba(122,82,0,.3);animation:v7card 5s ease-in-out infinite,v7foil 3.6s linear infinite;overflow:hidden}
@keyframes v7card{0%,100%{transform:rotateY(-17deg) rotateX(4deg) translateY(0)}50%{transform:rotateY(17deg) rotateX(-3deg) translateY(-16px)}}
#v7 .card::after{content:'';position:absolute;top:-20%;bottom:-20%;left:0;width:130px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.85),transparent);animation:v7swp 5s ease-in-out infinite}
@keyframes v7swp{0%,18%{transform:translateX(-200px) skewX(-18deg)}50%,68%{transform:translateX(480px) skewX(-18deg)}100%{transform:translateX(-200px) skewX(-18deg)}}
#v7 .cin{position:relative;height:100%;border-radius:27px;background:linear-gradient(180deg,#dff3ee 0%,#fff 58%);text-align:center;overflow:hidden}
#v7 .cin .nj{width:230px;height:252px;margin:16px auto 0}
#v7 .cin h1{font-family:'Migii Serif',serif;font-size:86px;line-height:1.1;color:#0f4f46;margin-top:-4px}
#v7 .cin p{font-size:25px;font-weight:600;color:#9a6a00}
#v7 .cin em{position:absolute;left:18px;top:14px;font-style:normal;font-size:24px;font-weight:700;color:#9a6a00}#v7 .cin em + em{left:auto;right:18px}
#v7 .coin{position:absolute;left:600px;top:500px;width:360px;height:420px;z-index:7}
#v7 .tail{position:absolute;top:250px;width:92px;height:170px;transform-origin:50% 0;animation:v7tail 2.4s ease-in-out infinite alternate}
#v7 .tail.a{left:96px;background:#1c7a6c;clip-path:polygon(0 0,100% 0,100% 100%,50% 78%,0 100%);--r:12deg}#v7 .tail.b{left:172px;background:#48bcaa;clip-path:polygon(0 0,100% 0,100% 100%,50% 78%,0 100%);--r:-12deg;animation-delay:-1.2s}
@keyframes v7tail{from{transform:rotate(calc(var(--r) - 5deg))}to{transform:rotate(calc(var(--r) + 5deg))}}
#v7 .dsh{position:absolute;left:8px;top:-12px;width:344px;height:344px;border-radius:50%;border:5px dotted #e3b62c;animation:v7rot 18s linear infinite}
#v7 .face{position:absolute;left:30px;top:10px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fffbe0 0,#f7d774 34%,#e3b62c 62%,#b8860b 100%);box-shadow:inset 0 0 0 10px rgba(255,255,255,.35),inset 0 -14px 24px rgba(122,82,0,.4),0 18px 34px rgba(122,82,0,.35);display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;animation:v7coin 2.2s ease-in-out infinite alternate}
@keyframes v7coin{to{box-shadow:inset 0 0 0 10px rgba(255,255,255,.5),inset 0 -14px 24px rgba(122,82,0,.4),0 18px 60px 12px rgba(241,194,50,.7)}}
#v7 .ring{position:absolute;left:46px;top:26px}#v7 .rb{stroke:rgba(122,82,0,.18)}#v7 .rp{stroke:#7a5200}
#v7 .cd{font-family:'Migii Serif',serif;font-size:150px;color:#5a3f05;text-shadow:0 3px 0 rgba(255,243,176,.9)}
#v7 .cd.chg{animation:v7tick .5s cubic-bezier(.3,1.7,.5,1)}
@keyframes v7tick{from{transform:scale(1.3) rotateY(70deg)}to{transform:none}}
#v7 .face span{font-size:25px;font-weight:700;color:#7a5200;margin-top:-4px}
#v7.urgent .cd{color:#b42318}#v7.urgent .rp{stroke:#b42318}#v7.urgent .face{animation-duration:.4s}
#v7 .rules{bottom:590px;background:#fff;border:3px solid #e7c35a;box-shadow:0 20px 44px rgba(184,134,11,.18);overflow:hidden}
#v7 .rules::after{content:'';position:absolute;top:0;bottom:0;left:0;width:200px;background:linear-gradient(100deg,transparent,rgba(247,215,116,.35),transparent);animation:v7swp2 6s ease-in-out infinite}
@keyframes v7swp2{0%,60%{transform:translateX(-260px) skewX(-18deg)}100%{transform:translateX(1100px) skewX(-18deg)}}
#v7 .rules .r{animation:v7in .7s cubic-bezier(.2,.9,.3,1) calc(.5s + var(--i)*.12s) both}
@keyframes v7in{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}
#v7 .rules .ic{border-radius:50%;background:radial-gradient(circle at 34% 28%,#fffbe0,#f1c232 60%,#c9971a);color:#5a3f05;animation:v7ic 6s ease-in-out calc(1.6s + var(--i)*1.1s) infinite}
@keyframes v7ic{0%,10%,100%{transform:none}5%{transform:rotateY(360deg) scale(1.2)}}
#v7 .rules b{color:#9a6a00}
#v7 .goldw{bottom:462px}#v7 .gt{color:#9a6a00}
#v7 .gold .g{position:relative;overflow:hidden;border-radius:20px;box-shadow:0 10px 20px rgba(122,82,0,.18);color:#3d2c05}
#v7 .gold .g::after{content:'';position:absolute;top:0;bottom:0;left:0;width:70px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.8),transparent);animation:v7swp3 3.6s ease-in-out calc(var(--i)*.5s) infinite}
@keyframes v7swp3{0%,55%{transform:translateX(-90px) skewX(-18deg)}100%{transform:translateX(380px) skewX(-18deg)}}
#v7 .g1{background:linear-gradient(120deg,#f7d774,#fff8dc 45%,#e3b62c)}#v7 .g2{background:linear-gradient(120deg,#cfd8d6,#fff 45%,#aebcb9)}#v7 .g3{background:linear-gradient(120deg,#e5a877,#ffe6d0 45%,#c98552)}
#v7 .gold .rk{background:rgba(255,255,255,.65);color:#3d2c05}
#v7 .app{background:#fff;border:3px solid #e7c35a}#v7 .app .t1{color:#6b5a2e}#v7 .app .t2 b{color:#1c7a6c}
`;
exports.html = `
<i class="rays"></i>
${range(22, (i) => `<i class="sk" style="left:${Math.round(20 + rnd(i, 2) * 1020)}px;top:${Math.round(270 + rnd(i, 4) * 1300)}px;--s:${Math.round(22 + rnd(i, 6) * 46)}px;--d:${(1.8 + rnd(i, 8) * 2.4).toFixed(1)}s;--t:-${(rnd(i, 3) * 4).toFixed(1)}s"></i>`)}
${range(26, (i) => `<i class="du" style="left:${Math.round(rnd(i, 5) * 1080)}px;top:${Math.round(700 + rnd(i, 7) * 1000)}px;--s:${Math.round(5 + rnd(i, 9) * 8)}px;--x:${Math.round(rnd(i, 11) * 120 - 60)}px;--d:${(5 + rnd(i, 13) * 5).toFixed(1)}s;--t:-${(rnd(i, 15) * 10).toFixed(1)}s"></i>`)}
${site()}
<div class="hd"><div class="tag">LƯỢT ${D.luot}</div><h2>Sắp bắt đầu</h2></div>
<div class="cw"><div class="card"><div class="cin"><em>✦</em><em>✦</em><i class="mi hero nj"></i><h1>${D.game.name}</h1><p>${D.game.sub}</p></div></div></div>
<div class="coin"><i class="tail a"></i><i class="tail b"></i><i class="dsh"></i><div class="face">${cd()}<span>giây nữa</span></div>${ring(268, 10)}</div>
${rules()}${gold()}${app()}
`;
