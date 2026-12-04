// 9 · Đại dương: nền xanh ngọc sâu dần, tia nắng xuyên nước đung đưa, bong bóng nổi lên mang chữ A B C D, cá bơi ngang, Ninja trong bong bóng, ô đếm là cửa sổ tàu ngầm có mực nước rút dần.
const { D, rnd, range, site, rules, gold, app, cd, chars } = require('./chung');

const fish = (c1, c2) => `<b style="--c1:${c1};--c2:${c2}"></b>`;

exports.name = 'Đại dương';
exports.note = 'Dưới nước: tia nắng đung đưa, bong bóng nổi lên mang chữ A B C D, đàn cá bơi ngang, Ninja ngồi trong bong bóng. Ô đếm là cửa sổ tàu ngầm, mực nước rút dần theo giây. Khung luật kính mờ.';
exports.css = `
#v9{background:linear-gradient(180deg,#a5efe3 0%,#55c7b5 26%,#22897a 62%,#0c4a42 100%);color:#fff}
#v9 .ray{position:absolute;top:-40px;width:var(--w);height:1500px;background:linear-gradient(180deg,rgba(255,255,255,.34),rgba(255,255,255,0));transform-origin:50% 0;animation:v9ray var(--d) ease-in-out var(--t) infinite alternate}
@keyframes v9ray{from{transform:skewX(-22deg);opacity:.5}to{transform:skewX(-10deg);opacity:1}}
#v9 .bb{position:absolute;bottom:-140px;width:var(--s);height:var(--s);border-radius:50%;border:3px solid rgba(255,255,255,.6);background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.95) 0 7%,rgba(255,255,255,.2) 8% 58%,rgba(255,255,255,.06));display:grid;place-items:center;font-size:calc(var(--s)*.46);font-weight:700;color:#fff;animation:v9rise var(--d) linear var(--t) infinite,v9sway 2.6s ease-in-out var(--t) infinite alternate}
@keyframes v9rise{to{translate:0 -2200px}}
@keyframes v9sway{from{transform:translateX(-24px)}to{transform:translateX(24px)}}
#v9 .fish{position:absolute;left:0;animation:v9swim var(--d) linear var(--t) infinite}
#v9 .fish.rv{animation-name:v9swimr}
@keyframes v9swim{from{transform:translateX(-220px)}to{transform:translateX(1260px)}}
@keyframes v9swimr{from{transform:translateX(1260px) scaleX(-1)}to{transform:translateX(-220px) scaleX(-1)}}
#v9 .fish b{position:relative;display:block;width:var(--w,110px);height:calc(var(--w,110px)*.52);border-radius:62% 38% 38% 62% / 50%;background:linear-gradient(180deg,var(--c1),var(--c2));animation:v9bob 1.4s ease-in-out infinite alternate}
#v9 .fish b::before{content:'';position:absolute;left:-30%;top:10%;width:38%;height:80%;background:var(--c2);clip-path:polygon(0 0,100% 50%,0 100%);transform-origin:100% 50%;animation:v9tail .3s ease-in-out infinite alternate}
#v9 .fish b::after{content:'';position:absolute;right:16%;top:28%;width:12%;aspect-ratio:1;border-radius:50%;background:#10201e;box-shadow:0 0 0 3px #fff}
@keyframes v9bob{from{transform:translateY(-10px) rotate(-4deg)}to{transform:translateY(10px) rotate(4deg)}}
@keyframes v9tail{from{transform:scaleX(1) skewY(-12deg)}to{transform:scaleX(.6) skewY(12deg)}}
#v9 .weed{position:absolute;bottom:-40px;width:var(--w);height:var(--h);border-radius:50% 50% 0 0 / 100% 100% 0 0;background:linear-gradient(180deg,#3fb9a4,#0c4a42);transform-origin:50% 100%;animation:v9weed var(--d) ease-in-out var(--t) infinite alternate}
@keyframes v9weed{from{transform:rotate(-9deg) skewX(6deg)}to{transform:rotate(9deg) skewX(-6deg)}}
#v9 .hd{position:absolute;left:0;right:0;top:288px;text-align:center;z-index:8}
#v9 .tag{display:inline-block;font-size:28px;font-weight:600;background:rgba(255,255,255,.24);border:2px solid rgba(255,255,255,.6);border-radius:40px;padding:6px 26px}
#v9 h1{font-size:184px;font-weight:800;line-height:1.08;text-shadow:0 8px 0 rgba(12,74,66,.5),0 0 50px rgba(255,255,255,.4)}
#v9 h1 .ch{display:inline-block;animation:v9ch 3s ease-in-out calc(var(--i)*-.55s) infinite alternate}
@keyframes v9ch{from{transform:translateY(-14px) rotate(-5deg)}to{transform:translateY(14px) rotate(5deg)}}
#v9 .nb{position:absolute;left:96px;top:566px;width:330px;height:330px;border-radius:50%;border:5px solid rgba(255,255,255,.75);background:radial-gradient(circle at 30% 26%,rgba(255,255,255,.9) 0 6%,rgba(255,255,255,.26) 7% 56%,rgba(255,255,255,.1));z-index:7;animation:v9nb 4.4s ease-in-out infinite}
#v9 .nb i{position:absolute;left:44px;top:60px;width:244px;height:218px;animation:v9hi 2.2s ease-in-out infinite alternate}
@keyframes v9nb{0%,100%{transform:translate(0,0) rotate(-3deg)}50%{transform:translate(18px,-30px) rotate(4deg)}}
@keyframes v9hi{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
#v9 .port{position:absolute;left:600px;top:546px;width:370px;height:370px;border-radius:50%;background:#e9fbf7;box-shadow:0 0 0 6px rgba(12,74,66,.35),0 22px 44px rgba(12,74,66,.45);z-index:7}
#v9 .port .bolt{position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px;border-radius:50%;background:#22897a;transform:rotate(var(--a)) translateY(-170px)}
#v9 .glass{position:absolute;inset:28px;border-radius:50%;background:#0c4a42;overflow:hidden;box-shadow:inset 0 10px 26px rgba(0,0,0,.45)}
#v9 .lv{position:absolute;left:-60%;width:220%;aspect-ratio:1;top:calc(6% + 88% * var(--p,0));border-radius:43%;background:#48e0c8;animation:v9spin 6s linear infinite}
#v9 .lv.b{border-radius:40%;background:rgba(126,240,221,.55);animation-duration:9s;animation-direction:reverse;margin-top:-10px}
@keyframes v9spin{to{transform:rotate(360deg)}}
#v9 .num{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
#v9 .cd{font-size:150px;font-weight:700;color:#fff;text-shadow:0 5px 0 #0c4a42,0 0 24px rgba(12,74,66,.7)}
#v9 .cd.chg{animation:v9tick .55s cubic-bezier(.3,1.6,.5,1)}
@keyframes v9tick{from{transform:translateY(34px) scale(.7);opacity:.3}to{transform:none;opacity:1}}
#v9 .num span{font-size:28px;font-weight:700;text-shadow:0 3px 0 #0c4a42}
#v9.urgent .lv{background:#ff8a80}#v9.urgent .lv.b{background:rgba(255,138,128,.55)}#v9.urgent .port{animation:v9urg .5s ease-in-out infinite alternate}
@keyframes v9urg{to{transform:scale(1.05)}}
#v9 .rules{bottom:590px;background:rgba(255,255,255,.2);border:2px solid rgba(255,255,255,.6);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);animation:v9card 5s ease-in-out infinite alternate}
@keyframes v9card{from{transform:translateY(-5px)}to{transform:translateY(7px)}}
#v9 .rules .r{animation:v9in .8s cubic-bezier(.2,.9,.3,1.2) calc(.5s + var(--i)*.14s) both}
@keyframes v9in{from{opacity:0;transform:translateY(70px) scale(.9)}to{opacity:1;transform:none}}
#v9 .rules .ic{border-radius:50%;background:rgba(255,255,255,.26);border:2px solid rgba(255,255,255,.7);color:#fff;animation:v9ic 3s ease-in-out calc(var(--i)*.4s) infinite alternate}
@keyframes v9ic{to{transform:translateY(-7px) scale(1.08)}}
#v9 .rules b{color:#fff3b0}
#v9 .goldw{bottom:460px}#v9 .gt{color:#fff}
#v9 .gold .g{background:rgba(255,255,255,.2);border:2px solid rgba(255,255,255,.6);border-radius:44px;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);animation:v9chip 3.4s ease-in-out calc(var(--i)*.5s) infinite alternate}
@keyframes v9chip{to{transform:translateY(-10px)}}
#v9 .gold .rk{background:#fff;color:#1c7a6c}#v9 .g1 .rk{background:#ffc93c;color:#6b4a00}#v9 .gold .pt{color:#fff3b0}
#v9 .app{background:rgba(255,255,255,.92);color:#10201e}#v9 .app .t1{color:#506762}#v9 .app .t2 b{color:#1c7a6c}
`;
exports.html = `
${range(6, (i) => `<i class="ray" style="left:${80 + i * 180}px;--w:${70 + (i * 53) % 120}px;--d:${(4 + i * .7).toFixed(1)}s;--t:-${(i * 1.3).toFixed(1)}s"></i>`)}
${range(7, (i) => `<i class="weed" style="left:${Math.round(20 + i * 160 + rnd(i, 3) * 60)}px;--w:${Math.round(46 + rnd(i, 5) * 40)}px;--h:${Math.round(200 + rnd(i, 7) * 190)}px;--d:${(2.4 + rnd(i, 9) * 2).toFixed(1)}s;--t:-${(rnd(i, 2) * 3).toFixed(1)}s"></i>`)}
<i class="fish" style="top:520px;--d:17s;--t:-4s">${fish('#ffb04a', '#f7a033')}</i>
<i class="fish rv" style="top:1010px;--d:23s;--t:-11s;--w:84px">${fish('#ffe07a', '#ffc93c')}</i>
<i class="fish" style="top:1390px;--d:20s;--t:-15s;--w:96px">${fish('#ff9aa3', '#f0626e')}</i>
${range(30, (i) => { const s = Math.round(24 + rnd(i, 4) * 76), l = i % 5 === 0 && s > 50; return `<i class="bb" style="left:${Math.round(rnd(i, 2) * 1040)}px;--s:${s}px;--d:${(9 + rnd(i, 6) * 10).toFixed(1)}s;--t:-${(rnd(i, 8) * 19).toFixed(1)}s">${l ? 'ABCD'[i / 5 % 4 | 0] : ''}</i>`; })}
${site()}
<div class="hd"><div class="tag">Lượt ${D.luot} · sắp bắt đầu</div><h1>${chars(D.game.name)}</h1></div>
<div class="nb"><i class="mi wave"></i></div>
<div class="port">${range(12, (i) => `<i class="bolt" style="--a:${i * 30}deg"></i>`)}<div class="glass"><i class="lv b"></i><i class="lv"></i></div><div class="num">${cd()}<span>giây nữa bắt đầu</span></div></div>
${rules()}${gold()}${app()}
`;
