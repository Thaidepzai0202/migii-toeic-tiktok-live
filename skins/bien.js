// Phong cách ĐẠI DƯƠNG (bản 2, sau góp ý 04/12/2026): ưu tiên hiệu ứng GIỌT NƯỚC để ra chất đại dương: giọt nước đọng trên kính rồi trượt xuống,
// giọt rơi xuống mặt nước toả vòng sóng, bong bóng nổi, vệt nắng xuyên nước, cá, rong. Đếm ngược nằm trong một giọt nước lớn, mỗi giây nhỏ một giọt.
// Bộ giao diện của GAME THẬT (skin.js đọc, bật bằng --skin bien) và của trang so sánh design/src/man_cho_2.js.
const { rnd, range } = require('./util');

const fish = (c1, c2) => `<b style="--c1:${c1};--c2:${c2}"></b>`;
// Giọt đọng trên kính: bám hai mép và các khe trống để không che chữ. [x, y, cỡ, trượt?]
const DROPS = [
  [18, 300, 46, 1], [70, 520, 30, 0], [8, 760, 62, 1], [52, 1010, 34, 0], [22, 1260, 50, 1], [1010, 280, 40, 0], [1026, 470, 58, 1], [992, 720, 30, 0],
  [1018, 960, 48, 1], [1000, 1220, 36, 0], [1030, 1420, 54, 1], [150, 1560, 44, 0], [330, 1640, 66, 1], [520, 1580, 36, 0], [700, 1660, 52, 1], [880, 1570, 40, 0],
  [960, 1740, 70, 1], [240, 1790, 48, 0], [610, 1820, 58, 1], [430, 1730, 28, 0], [90, 1700, 38, 1], [800, 1820, 32, 0],
];
// Giọt rơi xuống mặt nước rồi toả vòng sóng. [x, y, chu kỳ (s), lệch (s)]
const FALLS = [[150, 1620, 4.6, 0], [560, 1700, 5.4, -1.8], [900, 1640, 6.2, -3.4], [320, 1830, 5.8, -4.4], [760, 1850, 4.9, -2.6], [60, 430, 7, -1.2], [1030, 620, 7.6, -5]];

exports.id = 'bien';
exports.name = 'Đại dương';
exports.note = 'Ưu tiên hiệu ứng giọt nước: giọt đọng trên kính rồi trượt xuống, giọt rơi toả vòng sóng, bong bóng, vệt nắng xuyên nước, cá và rong. Đếm ngược trong một giọt nước lớn, mỗi giây nhỏ một giọt.';
exports.map = {};
exports.rgb = {};

const DROP_BG = 'radial-gradient(circle at 32% 26%,rgba(255,255,255,.98) 0 8%,rgba(255,255,255,.34) 9% 30%,rgba(255,255,255,.10) 52%,rgba(255,255,255,.26) 100%)';
exports.bgCss = `
.skinbg{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none;background:linear-gradient(180deg,#9aeee1 0%,#4fc9b8 22%,#1f9a8d 52%,#0f6f6c 78%,#0a4f55 100%)}
.skinbg i,.skinbg b,.skinbg u{display:block;font-style:normal;text-decoration:none}
.sb-ca{position:absolute;left:-300px;right:-300px;top:-120px;height:1100px;opacity:.6;background:
  radial-gradient(38% 9% at 22% 18%,rgba(255,255,255,.55),transparent 70%),radial-gradient(30% 7% at 66% 30%,rgba(255,255,255,.42),transparent 70%),
  radial-gradient(44% 8% at 46% 48%,rgba(255,255,255,.3),transparent 70%),radial-gradient(28% 6% at 80% 62%,rgba(255,255,255,.26),transparent 70%),radial-gradient(34% 7% at 18% 74%,rgba(255,255,255,.2),transparent 70%);
  animation:sbCa 7s ease-in-out infinite alternate}
.sb-ca.b{animation-duration:11s;animation-direction:alternate-reverse;transform:scaleX(-1);opacity:.4}
@keyframes sbCa{from{translate:-140px 0;scale:1 1}to{translate:140px 30px;scale:1.12 1.25}}
.sb-ray{position:absolute;top:-40px;width:var(--w);height:1500px;background:linear-gradient(180deg,rgba(255,255,255,.32),rgba(255,255,255,0));transform-origin:50% 0;animation:sbRay var(--d) ease-in-out var(--t) infinite alternate}
@keyframes sbRay{from{transform:skewX(-22deg);opacity:.45}to{transform:skewX(-10deg);opacity:1}}
.sb-bb{position:absolute;bottom:-140px;width:var(--s);height:var(--s);border-radius:50%;border:3px solid rgba(255,255,255,.6);background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.95) 0 7%,rgba(255,255,255,.2) 8% 58%,rgba(255,255,255,.06));animation:sbRise var(--d) linear var(--t) infinite,sbSway 2.6s ease-in-out var(--t) infinite alternate}
@keyframes sbRise{to{translate:0 -2200px}}
@keyframes sbSway{from{transform:translateX(-24px)}to{transform:translateX(24px)}}
/* giọt nước đọng trên kính */
.sb-dr{position:absolute;width:var(--s);height:calc(var(--s)*1.14);border-radius:48% 52% 54% 46% / 42% 44% 56% 58%;background:${DROP_BG};
  box-shadow:inset 0 calc(var(--s)*-.09) calc(var(--s)*.14) rgba(255,255,255,.5),inset 0 calc(var(--s)*.08) calc(var(--s)*.12) rgba(3,60,62,.3),0 calc(var(--s)*.1) calc(var(--s)*.16) rgba(3,50,54,.3);
  -webkit-backdrop-filter:blur(3px) brightness(1.14);backdrop-filter:blur(3px) brightness(1.14);animation:sbJel var(--d) ease-in-out var(--t) infinite}
@keyframes sbJel{0%,100%{transform:scale(1,1)}50%{transform:scale(1.06,.95)}}
.sb-dr.sl{animation:sbSlide var(--d) cubic-bezier(.6,0,.8,.6) var(--t) infinite}
.sb-dr.sl::before{content:'';position:absolute;left:38%;bottom:70%;width:24%;height:0;border-radius:40px;background:linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,.4));animation:sbTrailW var(--d) cubic-bezier(.6,0,.8,.6) var(--t) infinite}
@keyframes sbSlide{0%{transform:translateY(-40px) scale(.2);opacity:0}8%{transform:translateY(-40px) scale(1);opacity:1}46%{transform:translateY(-34px) scale(1.04,.97);opacity:1}78%{transform:translateY(150px) scale(.92,1.16);opacity:1}92%,100%{transform:translateY(210px) scale(.5,1.3);opacity:0}}
@keyframes sbTrailW{0%,46%{height:0;opacity:0}78%{height:170px;opacity:1}100%{height:230px;opacity:0}}
/* giọt rơi xuống mặt nước + vòng sóng */
.sb-fa{position:absolute;width:0;height:0}
.sb-fa b{position:absolute;left:-9px;top:-30px;width:18px;height:26px;border-radius:50% 50% 50% 50% / 62% 62% 38% 38%;background:linear-gradient(180deg,rgba(255,255,255,.5),#fff);animation:sbFall var(--d) cubic-bezier(.6,0,1,.6) var(--t) infinite}
@keyframes sbFall{0%{transform:translateY(-420px) scaleY(1.5);opacity:0}4%{opacity:1}22%{transform:translateY(0) scaleY(1);opacity:1}23%,100%{transform:translateY(0);opacity:0}}
.sb-fa u{position:absolute;left:-120px;top:-34px;width:240px;height:68px;border-radius:50%;border:4px solid rgba(255,255,255,.85);opacity:0;animation:sbRip var(--d) ease-out var(--t) infinite}
.sb-fa u + u{animation-name:sbRip2}
@keyframes sbRip{0%,22%{transform:scale(.05);opacity:0}24%{opacity:.9}62%,100%{transform:scale(1);opacity:0}}
@keyframes sbRip2{0%,30%{transform:scale(.05);opacity:0}32%{opacity:.7}78%,100%{transform:scale(1.35);opacity:0}}
.sb-fa em{position:absolute;left:-3px;top:-6px;width:7px;height:7px;border-radius:50%;background:#fff;opacity:0;animation:sbSpl var(--d) ease-out var(--t) infinite;--x:-34px}
.sb-fa em + em{--x:30px}
@keyframes sbSpl{0%,22%{transform:translate(0,0);opacity:0}23%{opacity:1}40%{transform:translate(var(--x),-46px);opacity:1}52%,100%{transform:translate(calc(var(--x)*1.5),4px);opacity:0}}
.sb-fish{position:absolute;left:0;animation:sbSwim var(--d) linear var(--t) infinite}
.sb-fish.rv{animation-name:sbSwimR}
@keyframes sbSwim{from{transform:translateX(-220px)}to{transform:translateX(1260px)}}
@keyframes sbSwimR{from{transform:translateX(1260px) scaleX(-1)}to{transform:translateX(-220px) scaleX(-1)}}
.sb-fish b{position:relative;width:var(--w,110px);height:calc(var(--w,110px)*.52);border-radius:62% 38% 38% 62% / 50%;background:linear-gradient(180deg,var(--c1),var(--c2));animation:sbFBob 1.4s ease-in-out infinite alternate}
.sb-fish b::before{content:'';position:absolute;left:-30%;top:10%;width:38%;height:80%;background:var(--c2);clip-path:polygon(0 0,100% 50%,0 100%);transform-origin:100% 50%;animation:sbTail .3s ease-in-out infinite alternate}
.sb-fish b::after{content:'';position:absolute;right:16%;top:28%;width:12%;aspect-ratio:1;border-radius:50%;background:#10201e;box-shadow:0 0 0 3px #fff}
@keyframes sbFBob{from{transform:translateY(-10px) rotate(-4deg)}to{transform:translateY(10px) rotate(4deg)}}
@keyframes sbTail{from{transform:scaleX(1) skewY(-12deg)}to{transform:scaleX(.6) skewY(12deg)}}
.sb-weed{position:absolute;bottom:-40px;width:var(--w);height:var(--h);border-radius:50% 50% 0 0 / 100% 100% 0 0;background:linear-gradient(180deg,#3fb9a4,#0a4f55);transform-origin:50% 100%;animation:sbWeed var(--d) ease-in-out var(--t) infinite alternate}
@keyframes sbWeed{from{transform:rotate(-9deg) skewX(6deg)}to{transform:rotate(9deg) skewX(-6deg)}}
`;
exports.bg = (cls = '') => `<div class="skinbg ${cls}"><i class="sb-ca"></i><i class="sb-ca b"></i>
${range(6, (i) => `<i class="sb-ray" style="left:${80 + i * 180}px;--w:${70 + (i * 53) % 120}px;--d:${(4 + i * .7).toFixed(1)}s;--t:-${(i * 1.3).toFixed(1)}s"></i>`)}
${range(7, (i) => `<i class="sb-weed" style="left:${Math.round(20 + i * 160 + rnd(i, 3) * 60)}px;--w:${Math.round(46 + rnd(i, 5) * 40)}px;--h:${Math.round(180 + rnd(i, 7) * 170)}px;--d:${(2.4 + rnd(i, 9) * 2).toFixed(1)}s;--t:-${(rnd(i, 2) * 3).toFixed(1)}s"></i>`)}
<i class="sb-fish" style="top:1600px;--d:19s;--t:-4s">${fish('#ffb04a', '#f7a033')}</i>
<i class="sb-fish rv" style="top:1760px;--d:25s;--t:-11s;--w:84px">${fish('#ffe07a', '#ffc93c')}</i>
<i class="sb-fish" style="top:268px;--d:22s;--t:-15s;--w:72px">${fish('#ff9aa3', '#f0626e')}</i>
${range(24, (i) => `<i class="sb-bb" style="left:${Math.round(rnd(i, 2) * 1040)}px;--s:${Math.round(18 + rnd(i, 4) * 62)}px;--d:${(9 + rnd(i, 6) * 10).toFixed(1)}s;--t:-${(rnd(i, 8) * 19).toFixed(1)}s"></i>`)}
${FALLS.map(([x, y, d, t]) => `<i class="sb-fa" style="left:${x}px;top:${y}px;--d:${d}s;--t:${t}s"><u></u><u></u><em></em><em></em><b></b></i>`).join('')}
${DROPS.map(([x, y, s, sl], i) => `<i class="sb-dr${sl ? ' sl' : ''}" style="left:${x}px;top:${y}px;--s:${s}px;--d:${sl ? (7 + rnd(i, 3) * 6).toFixed(1) : (2.4 + rnd(i, 5) * 2).toFixed(1)}s;--t:-${(rnd(i, 7) * 9).toFixed(1)}s"></i>`).join('')}
</div>`;

// ---------- màn chơi: phủ lên CSS thật của game. S = html[data-skin="bien"]
const S = 'html[data-theme="light"][data-skin="bien"]';
exports.css = `
${S},${S} body{background:#0a4f55!important}
${S} #stage,${S} #stage[data-seg]{background:#1f9a8d!important}
${S} #stageBg,${S} #hsky{display:none!important}
${S} #stage.race #sky{background:transparent!important}${S} #sky .skc{display:none}
${S} .site{box-shadow:0 10px 30px rgba(3,50,54,.35)}
${S} .wrap:not(.room):not(.hunt) .bb{position:relative}
${S} #stage:not(.fire) .wrap:not(.room):not(.hunt) .bb,${S} #stage.race:not(.fire) .bb{background:rgba(255,255,255,.88)!important;border-radius:64px;box-shadow:0 0 0 3px rgba(255,255,255,.5),inset 0 0 0 2px rgba(255,255,255,.9),0 26px 60px rgba(3,50,54,.4)}
/* giọt nước đọng trên mép thẻ câu hỏi: một giọt nằm ở góc trên, một giọt treo dưới mép rồi nhỏ xuống */
${S} .wrap:not(.room):not(.hunt) .bb::before{content:'';position:absolute;left:50px;top:-24px;width:64px;height:58px;border-radius:50% 50% 46% 54% / 56% 56% 44% 44%;background:${DROP_BG},rgba(126,232,216,.55);box-shadow:inset 0 -6px 10px rgba(255,255,255,.6),inset 0 6px 9px rgba(3,60,62,.25),0 8px 12px rgba(3,50,54,.3);animation:sbJel 2.8s ease-in-out infinite}
${S} .wrap:not(.room):not(.hunt) .bb::after{content:'';display:block;position:absolute;right:92px;bottom:-30px;width:34px;height:44px;border-radius:50% 50% 50% 50% / 38% 38% 62% 62%;background:${DROP_BG},rgba(126,232,216,.6);box-shadow:inset 0 -4px 7px rgba(255,255,255,.6),0 6px 10px rgba(3,50,54,.3);transform-origin:50% 0;animation:sbDrip 3.4s cubic-bezier(.6,0,.9,.5) infinite}
@keyframes sbDrip{0%{transform:scale(.3,.2);opacity:0}18%{transform:scale(1,.8);opacity:1}58%{transform:scale(.92,1.25);opacity:1}86%,100%{transform:translateY(190px) scale(.7,1.3);opacity:0}}
${S} #stage:not(.fire) .panel{background:rgba(255,255,255,.92);box-shadow:0 0 0 3px rgba(255,255,255,.5),0 18px 40px rgba(3,50,54,.35)}
${S} #stage:not(.fire) .footer,${S} #stage:not(.fire) .footer b,${S} #stage:not(.fire) .brand,${S} #stage:not(.fire) .brand b{color:#fff}
/* Săn từ không có thẻ câu hỏi: chữ nằm thẳng trên nền biển thì đổi sang trắng */
${S} .wrap.hunt .howto,${S} .wrap.hunt .howto b,${S} .wrap.hunt .hchips,${S} .hmana em{color:#fff}
${S} .wrap.hunt .secs:not(.hot){color:#fff}${S} .wrap.hunt .bar{background:rgba(255,255,255,.4)}${S} .hmana .mt{background:rgba(255,255,255,.35)}
`;


// ================= VỀ ĐÍCH (#stage.fire): người dùng gợi ý 04/12/2026 "phần đại dương thì cho màn hình về đích mang phong cách dung nham".
// Đáy biển nứt ra dung nham: nước tối dần xuống hồ dung nham sôi ở đáy, núi lửa ngầm phun, vết nứt đỏ rực, bong bóng sôi viền cam,
// các giọt nước đọng trên kính hoá giọt dung nham. Thẻ, bảng điểm giữ giao diện lửa sẵn có của game (bản "Dung nham" đã chốt 19/11).
const LAVA_DROP = 'radial-gradient(circle at 32% 26%,#fffbe0 0 8%,#ffd34d 9% 30%,#ff8a1f 58%,#e2260c 100%)';
exports.bgCss += `
.skinbg .sb-f{display:none}
#stage.fire .skinbg .sb-f{display:block}
#stage.fire .skinbg{background:linear-gradient(180deg,#06262e 0%,#0a1c22 28%,#1c0d0a 56%,#4a1206 80%,#b3330a 100%)}
#stage.fire .sb-ca,#stage.fire .sb-ray,#stage.fire .sb-fish{display:none}
#stage.fire .sb-weed{background:linear-gradient(180deg,#4a1a0e,#120605)}
#stage.fire .sb-bb{border-color:rgba(255,170,80,.75);background:radial-gradient(circle at 30% 28%,rgba(255,240,190,.95) 0 7%,rgba(255,150,40,.28) 8% 58%,rgba(255,110,20,.08));animation-duration:calc(var(--d) / 2.4),.7s}
#stage.fire .sb-dr{background:${LAVA_DROP};-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:inset 0 calc(var(--s)*-.1) calc(var(--s)*.16) rgba(120,10,0,.55),0 0 calc(var(--s)*.5) calc(var(--s)*.1) rgba(255,120,20,.8)}
#stage.fire .sb-dr.sl::before{background:linear-gradient(180deg,rgba(255,150,40,0),rgba(255,170,60,.8))}
#stage.fire .sb-fa b{background:linear-gradient(180deg,#ffd34d,#ff5a1f);box-shadow:0 0 14px 4px rgba(255,120,20,.9)}
#stage.fire .sb-fa u{border-color:rgba(255,180,70,.95);box-shadow:0 0 16px rgba(255,120,20,.8)}
#stage.fire .sb-fa em{background:#ffd34d;box-shadow:0 0 10px 3px rgba(255,140,30,.9)}
/* hồ dung nham sôi ở đáy */
.sb-pool{position:absolute;left:0;right:0;bottom:0;height:300px;overflow:hidden;-webkit-mask:linear-gradient(180deg,transparent 0,#000 34%);mask:linear-gradient(180deg,transparent 0,#000 34%)}
.sb-pool b{position:absolute;left:-40%;top:150px;width:180%;aspect-ratio:1;border-radius:44%;background:#c21807;animation:sbSpin 9s linear infinite}
.sb-pool b + b{top:182px;border-radius:41%;background:#ff7a1a;opacity:.9;animation-duration:13s;animation-direction:reverse}
@keyframes sbSpin{to{transform:rotate(360deg)}}
.sb-heat{position:absolute;left:-100px;right:-100px;bottom:-200px;height:900px;background:radial-gradient(50% 60% at 50% 100%,rgba(255,120,20,.6),transparent 72%);animation:sbHeat 2.2s ease-in-out infinite alternate}
@keyframes sbHeat{from{opacity:.6;transform:scaleY(.9)}to{opacity:1;transform:scaleY(1.1)}}
/* vết nứt đỏ rực trên vách đá hai bên và đáy */
.sb-crk{position:absolute;inset:0;width:1080px;height:1920px}
.sb-crk path{fill:none;stroke:#ffb347;stroke-width:7;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 10px #ff5a1f) drop-shadow(0 0 26px #e2260c);stroke-dasharray:14 6;animation:sbCrk 2.6s ease-in-out var(--t,0s) infinite alternate,sbCrkF 1.2s linear infinite}
@keyframes sbCrk{from{opacity:.45;stroke:#ff7a1a}to{opacity:1;stroke:#ffe07a}}
@keyframes sbCrkF{to{stroke-dashoffset:-20}}
/* núi lửa ngầm phun dung nham ở góc dưới phải */
.sb-vol{position:absolute;left:730px;top:1500px;width:330px;height:340px}
.sb-vol .sb-cone{position:absolute;inset:60px 0 0 0;background:linear-gradient(180deg,#2a0d08,#0d0403);clip-path:polygon(36% 0,64% 0,100% 100%,0 100%)}
.sb-vol .sb-cone::after{content:'';position:absolute;inset:0;background:linear-gradient(100deg,transparent 40%,#ff8a1f 41% 43%,transparent 44%),linear-gradient(82deg,transparent 54%,#ffd34d 55% 56.5%,transparent 57.5%),linear-gradient(96deg,transparent 47%,#e2260c 48% 49%,transparent 50%);animation:sbCrk 1.8s ease-in-out infinite alternate}
.sb-vol .sb-mouth{position:absolute;left:104px;top:36px;width:122px;height:50px;border-radius:50%;background:radial-gradient(circle,#fffbe0,#ffd34d 34%,#ff5a1f 70%,transparent 72%);box-shadow:0 0 50px 20px rgba(255,120,20,.85);animation:sbHeat .7s ease-in-out infinite alternate}
.sb-vol .sb-lb{position:absolute;left:150px;top:44px;animation:sbLbX var(--d) linear var(--t) infinite}
.sb-vol .sb-lb b{width:var(--s);height:var(--s);border-radius:50%;background:${LAVA_DROP};box-shadow:0 0 16px 5px rgba(255,120,20,.9);animation:sbLbY var(--d) cubic-bezier(.2,.7,.6,1) var(--t) infinite}
@keyframes sbLbX{from{transform:translateX(0)}to{transform:translateX(var(--x))}}
@keyframes sbLbY{0%{transform:translateY(0) scale(.5);opacity:1}45%{transform:translateY(var(--y)) scale(1);opacity:1}100%{transform:translateY(120px) scale(.7);opacity:0}}
`;
const bg0 = exports.bg;
exports.bg = (cls = '') => bg0(cls).replace(/<\/div>$/, `
<i class="sb-f sb-heat"></i>
<svg class="sb-f sb-crk" viewBox="0 0 1080 1920"><path d="M0 700l34 60-18 70 40 90-30 80 44 110-24 90 30 120"/><path style="--t:-1.2s" d="M1080 560l-30 80 22 90-44 70 26 120-38 90 24 110"/><path style="--t:-.6s" d="M120 1920l40-110-30-70 70-90 20-110M430 1920l-20-90 60-80-20-100 50-60"/><path style="--t:-1.8s" d="M660 1920l30-120-40-60 60-110M40 1560l70 40 60-30 80 50"/></svg>
<i class="sb-f sb-vol"><i class="sb-cone"></i><i class="sb-mouth"></i>${range(9, (i) => `<i class="sb-lb" style="--x:${Math.round(rnd(i, 3) * 300 - 200)}px;--y:-${Math.round(150 + rnd(i, 5) * 260)}px;--s:${Math.round(14 + rnd(i, 7) * 22)}px;--d:${(1.5 + rnd(i, 9) * 1.4).toFixed(2)}s;--t:-${(rnd(i, 2) * 2.8).toFixed(2)}s"><b></b></i>`)}</i>
<i class="sb-f sb-pool"><b></b><b></b></i>
</div>`);
exports.css += `
${S} #stage.fire{background:#1c0d0a!important}
${S} #stage.fire .wrap:not(.room):not(.hunt) .bb::before,${S} #stage.fire .wrap:not(.room):not(.hunt) .bb::after{background:${LAVA_DROP};box-shadow:inset 0 -5px 9px rgba(120,10,0,.5),0 0 22px 6px rgba(255,120,20,.85)}
`;

exports.DROP_BG = DROP_BG;

// ================= MÀN CHỜ, VINH DANH, MÀN KẾT của game thật (#breakScr, #podiumScr, #outro): theo bản màn chờ người dùng chọn 04/12/2026.
// Nền các màn này trong suốt để thấy lớp nền động; tên game chữ trắng có nước dâng sóng bên trong, Ninja trong bong bóng,
// đếm ngược nằm trong một giọt nước lớn (mực nước rút theo thời gian còn lại, mỗi giây nhỏ một giọt), khung luật kính mờ.
const WAVE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='240'%3E%3Cpath d='M0 26 Q50 0 100 26 T200 26 V240 H0z' fill='%237ee8d8'/%3E%3Cpath d='M0 44 Q50 22 100 44 T200 44 V240 H0z' fill='%2348d6c2'/%3E%3C/svg%3E")`;
const TEAR = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 124' preserveAspectRatio='none'%3E%3Cpath d='M50 0C50 0 100 50 100 76A50 48 0 0 1 0 76C0 50 50 0 50 0Z'/%3E%3C/svg%3E")`;
exports.css += `
${S} #stage .scr,${S} #stage[data-seg] .scr,${S} #outro{background:transparent!important}
${S} #breakScr h1,${S} #breakScr.urgent h1{font-size:124px;line-height:1.12;font-weight:800;color:#fff;filter:drop-shadow(0 7px 0 rgba(10,79,85,.55))}
${S} #breakScr h1 span,${S} #breakScr.urgent h1 span{display:inline-block;padding:0 8px;color:transparent;-webkit-background-clip:text;background-clip:text;background-color:#fff;background-image:${WAVE};background-repeat:repeat-x;background-size:200px 240px;animation:skWv 2.6s linear infinite,skLv 5s ease-in-out infinite alternate}
${S} #breakScr.urgent h1 span{background-color:#ffd9d6}
@keyframes skWv{from{background-position-x:0}to{background-position-x:200px}}
@keyframes skLv{from{background-position-y:78px}to{background-position-y:44px}}
${S} .bhero{gap:150px;margin-top:14px}
${S} #breakScr .hero{box-sizing:border-box;width:300px;height:300px;padding:36px 30px 30px;border-radius:50%;border:5px solid rgba(255,255,255,.75);background:radial-gradient(circle at 30% 26%,rgba(255,255,255,.9) 0 6%,rgba(255,255,255,.26) 7% 56%,rgba(255,255,255,.1));animation:skNb 4.4s ease-in-out infinite}
@keyframes skNb{0%,100%{transform:translate(0,0) rotate(-3deg)}50%{transform:translate(14px,-22px) rotate(4deg)}}
${S} .bcd{position:relative;z-index:0;width:270px;gap:46px}
${S} .bcd::before{content:'';position:absolute;z-index:-1;left:50%;top:-9px;width:288px;height:353px;margin-left:-144px;background:rgba(255,255,255,.85);-webkit-mask:${TEAR} center/100% 100% no-repeat;mask:${TEAR} center/100% 100% no-repeat}
${S} #breakScr .count,${S} #breakScr.urgent .count{width:270px;height:335px;border-radius:0;-webkit-mask:${TEAR} center/100% 100% no-repeat;mask:${TEAR} center/100% 100% no-repeat;background:linear-gradient(0deg,#3fd6bf 0,#7ef0dd var(--p,100%),#0c5a5e var(--p,100%));align-items:end;padding-bottom:62px;box-sizing:border-box;animation:none}
${S} #breakScr.urgent .count{background:linear-gradient(0deg,#ff6f61 0,#ffb4ab var(--p,100%),#0c5a5e var(--p,100%))}
${S} #breakScr .count::before{inset:auto;left:46px;top:150px;width:34px;height:66px;border-radius:50%;background:rgba(255,255,255,.7);transform:rotate(24deg);filter:blur(2px)}
${S} #breakScr .count b,${S} #breakScr.urgent .count b{font-size:104px;line-height:1;color:#fff;text-shadow:0 5px 0 #0a4f55,0 0 22px rgba(10,79,85,.7)}
${S} #breakScr .count.wait b{font-size:30px;line-height:1.15;text-align:center;padding:0 34px 14px}
${S} .bcd::after{content:'';position:absolute;left:50%;top:340px;width:20px;height:27px;margin-left:-10px;border-radius:50% 50% 50% 50% / 38% 38% 62% 62%;background:linear-gradient(180deg,#a0f6e8,#fff);animation:skDrip 1s cubic-bezier(.6,0,1,.6) infinite}
@keyframes skDrip{0%{transform:scale(.3);opacity:0}25%{transform:scale(1);opacity:1}85%{transform:translateY(30px) scaleY(1.3);opacity:1}100%{transform:translateY(34px);opacity:0}}
${S} #breakScr .count-sub,${S} #breakScr.urgent .count-sub{position:relative;font-size:27px;font-weight:700;color:#fff;background:rgba(255,255,255,.22);border:2px solid rgba(255,255,255,.6);border-radius:40px;padding:5px 22px}
${S} #breakScr.urgent .count-sub{background:rgba(229,72,77,.65)}
${S} #breakScr .count-sub::before{content:'';position:absolute;left:10%;right:10%;top:-12px;height:30px;border-radius:50%;border:3px solid rgba(255,255,255,.9);animation:skRip 1s ease-out .85s infinite both}
@keyframes skRip{from{transform:scale(.1);opacity:.95}to{transform:scale(1.3);opacity:0}}
${S} #breakScr .gold,${S} #breakScr .rules{background:rgba(255,255,255,.2);border:2px solid rgba(255,255,255,.6);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);box-shadow:none}
${S} #breakScr .rules div{color:#fff}${S} #breakScr .rules b{color:#fff3b0;font-weight:700}
${S} #breakScr .rules .ri[class*="ri-"]{background:#fff}
${S} #breakScr .gold h3{color:#fff;border-bottom-color:rgba(255,255,255,.6)}
${S} #bBoard .row{color:#e6fffa}${S} #bBoard .row:nth-child(1){color:#ffe07a}${S} #bBoard .row:nth-child(2){color:#fff}${S} #bBoard .row:nth-child(3){color:#bdf5ec}${S} #bBoard .wins{color:#ffe07a}
${S} .scr .appcard{background:rgba(255,255,255,.93)}
`;
// Vinh danh + màn kết: chữ nằm thẳng trên nền biển (không có thẻ) đổi sang trắng / vàng nhạt cho đọc được.
exports.css += `
${S} #outro,${S} #outro h1,${S} #outro .lead,${S} #outro .next,${S} #outro .cta,${S} #outro .gift-box h3,${S} #outro .podium,${S} #podiumScr .soon{color:#fff}
${S} #outro h1{text-shadow:0 5px 0 rgba(10,79,85,.6)}
${S} #outro h1 span,${S} #outro .next b,${S} #outro .cta b,${S} #podiumScr .soon b{color:#fff3b0}
${S} #outro .podium .nm,${S} #outro .podium .name{color:#fff}
`;

// ================= CHUYỂN CẢNH (người dùng đặt 04/12/2026): Ninja đội mũ chụp thợ lặn đi ngang qua màn; trong lúc đó bong bóng từ dưới thổi lên
// nhiều dần, che khuất màn rồi chuyển màn. Bản đầu vẽ bọt bằng hình tròn trắng đặc, người dùng bảo "làm cho nó thật hơn", nên:
//   - bong bóng là bóng KÍNH TRONG (viền sáng, hai đốm phản chiếu, lòng trong suốt), mỗi quả nổi lên với tốc độ, độ lắc, độ méo riêng;
//   - phần che kín màn là một khối nước sủi bọt (vân bọt sinh bằng nhiễu SVG, hai đầu mờ dần) dâng từ đáy lên rồi trôi qua.
// Ninja là ảnh động img/ninja-luot.webp (skins/build_ninja.js). Lớp .skintr chạy khi có class .go (public/index.html: skinHold).
// swap = lúc khối nước đã che kín, trang mới dựng màn mới; total = hết hiệu ứng. Đổi nhịp thì sửa cả keyframes lẫn hai số này.
// 07/12/2026 người dùng chốt thêm app vào chuyển cảnh (bản "Rương báu mở ra app" ở design/out/man-chuyen-10.html): lúc bọt nước che kín, rương báu
// nhỏ trồi lên, mở nắp, ánh vàng, biểu tượng app nổi lên lấp lánh, dưới là tên Migii TOEIC, câu giới thiệu, nút App Store / Google Play. Khối nước
// sủi bọt dâng lên rồi đứng lại che kín ~1,8 giây cho kịp đọc; Ninja thợ lặn bơi ngang phía dưới (nhỏ lại để nhường chỗ cho rương).
// Server cho đồng hồ câu đầu lượt đứng thêm (trWait).
exports.tr = { swap: 1600, total: 4600 };
const NOISE = (f, seed, k) => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='540' height='540'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='${f}' numOctaves='3' seed='${seed}' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 ${k} 0 0 0 -.62'/%3E%3C/filter%3E%3Crect width='540' height='540' filter='url(%23f)'/%3E%3C/svg%3E")`;
// Bong bóng: 70% xuất phát trong 1,3 giây đầu với mật độ tăng dần (thổi nhiều dần lên), 30% còn lại thưa dần sau khi đã chuyển màn.
const rbub = () => range(130, (i) => {
  const s = Math.round(16 + Math.pow(rnd(i, 3), 2.2) * 190), t = i % 10 < 8 ? 1.35 * Math.pow(rnd(i, 5), .7) : 1.35 + .8 * (1 - Math.sqrt(rnd(i, 5)));
  return `<b class="sb-rb" style="left:${Math.round(rnd(i, 7) * 1140 - 30 - s / 2)}px;--s:${s}px;--d:${(1.05 + s / 190 * .75 + rnd(i, 9) * .3).toFixed(2)}s;--t:${t.toFixed(2)}s;--x:${Math.round(rnd(i, 11) * 180 - 90)}px;--w:${(.35 + rnd(i, 13) * .4).toFixed(2)}s"></b>`;
});
exports.trCss = `
.skintr{position:absolute;inset:0;z-index:60;overflow:hidden;pointer-events:none;display:none}
.skintr.go{display:block}
.skintr i,.skintr b,.skintr u{display:block;font-style:normal;text-decoration:none}
/* khối nước sủi bọt che màn */
.sb-surge{position:absolute;left:0;top:0;width:1080px;height:4500px;transform:translateY(1920px);-webkit-mask:linear-gradient(180deg,transparent 0,#000 16%,#000 84%,transparent 100%);mask:linear-gradient(180deg,transparent 0,#000 16%,#000 84%,transparent 100%);
  background:${NOISE('.02', 3, '1.9')},${NOISE('.006', 8, '1.4')} 0 0/1080px 1080px,linear-gradient(180deg,#b5f0e6 0,#62cfbf 28%,#34b3a3 50%,#62cfbf 72%,#b5f0e6 100%)}
.skintr.go .sb-surge{animation:sbSurge 4.3s linear .3s both,sbChurn 1.2s linear infinite}
@keyframes sbSurge{0%{transform:translateY(1920px)}28%{transform:translateY(-760px)}72%{transform:translateY(-1720px)}100%{transform:translateY(-4500px)}}
@keyframes sbChurn{to{background-position:90px 540px,-120px 1080px,0 0}}
/* bong bóng kính trong */
.sb-rb{position:absolute;top:1960px;width:var(--s);height:var(--s);border-radius:50%;
  background:radial-gradient(circle at 30% 26%,rgba(255,255,255,.98) 0 5%,rgba(255,255,255,0) 7%),radial-gradient(circle at 36% 33%,rgba(255,255,255,.55) 0 3%,rgba(255,255,255,0) 14%),radial-gradient(circle at 70% 76%,rgba(255,255,255,.6) 0 3%,rgba(255,255,255,0) 6%),
    radial-gradient(circle at 50% 50%,rgba(255,255,255,0) 0 56%,rgba(255,255,255,.28) 70%,rgba(255,255,255,.96) 92%,rgba(255,255,255,.4) 100%),radial-gradient(circle at 64% 70%,rgba(0,95,100,.34),rgba(120,225,210,.16) 52%,rgba(255,255,255,.12));
  box-shadow:0 0 0 2px rgba(0,95,100,.3),inset 0 0 calc(var(--s)*.14) rgba(255,255,255,.6),inset calc(var(--s)*-.06) calc(var(--s)*-.08) calc(var(--s)*.16) rgba(0,80,90,.34),0 calc(var(--s)*.05) calc(var(--s)*.12) rgba(0,60,70,.28)}
.skintr.go .sb-rb{animation:sbRb var(--d) cubic-bezier(.45,0,.75,1) var(--t) both,sbWob var(--w) ease-in-out infinite alternate}
@keyframes sbRb{0%{transform:translate(0,0)}35%{transform:translate(var(--x),-800px)}70%{transform:translate(calc(var(--x)*-.4),-1650px)}100%{transform:translate(var(--x),-2500px)}}
@keyframes sbWob{from{scale:1.07 .94}to{scale:.94 1.07}}
/* Ninja thợ lặn: mũ chụp kính viền đồng quanh đầu, cổ mũ, van khí nhả bong bóng */
.sb-dv{position:absolute;left:0;top:650px;width:400px;height:400px;scale:1.5;transform:translateX(-720px)} /* scale 1.5: người dùng bảo Ninja to gấp 1,5 */
.skintr.go .sb-dv{animation:sbCross 4.6s linear both}
@keyframes sbCross{from{transform:translateX(-720px)}to{transform:translateX(1300px)}}
.sb-dv > i{position:absolute;inset:0;animation:sbDvBob .9s ease-in-out infinite alternate}
@keyframes sbDvBob{from{transform:translateY(-16px) rotate(-5deg)}to{transform:translateY(16px) rotate(5deg)}}
.sb-dv img{position:absolute;inset:0;width:100%;height:100%;transform:scaleX(-1)}
.sb-dv .sb-helm{position:absolute;left:96px;top:86px;width:216px;height:216px;border-radius:50%;border:9px solid #f1c232;background:radial-gradient(circle at 30% 24%,rgba(255,255,255,.92) 0 6%,rgba(255,255,255,.2) 7% 58%,rgba(150,240,228,.3));box-shadow:0 0 0 4px #b8860b,inset -12px -12px 26px rgba(0,80,80,.28),inset 10px 10px 22px rgba(255,255,255,.45),0 12px 22px rgba(3,50,54,.35)}
.sb-dv .sb-coll{position:absolute;left:130px;top:284px;width:150px;height:36px;border-radius:14px 14px 22px 22px;background:linear-gradient(180deg,#ffe07a,#f1c232 45%,#b8860b);box-shadow:0 0 0 3px #8a6508,0 8px 12px rgba(3,50,54,.35);transform:rotate(3deg)}
.sb-dv .sb-coll::before,.sb-dv .sb-coll::after{content:'';position:absolute;top:12px;width:12px;height:12px;border-radius:50%;background:#8a6508}
.sb-dv .sb-coll::before{left:22px}.sb-dv .sb-coll::after{right:22px}
.sb-dv .sb-valve{position:absolute;left:72px;top:172px;width:40px;height:40px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff3b0,#f1c232 55%,#b8860b);box-shadow:0 0 0 3px #8a6508}
.sb-dv .sb-air{position:absolute;left:56px;top:170px;width:var(--s);height:var(--s);border-radius:50%;border:2.5px solid rgba(255,255,255,.95);background:radial-gradient(circle at 30% 28%,#fff 0 12%,rgba(255,255,255,.2) 14%);opacity:0;animation:sbAir .9s ease-out var(--t) infinite}
@keyframes sbAir{0%{transform:translate(0,0) scale(.3);opacity:1}100%{transform:translate(var(--x),-250px) scale(1);opacity:0}}
html[data-skin="bien"] #stage{--fly0:1.8s}
.skintr .sb-dv{top:1280px;scale:1}
/* khối app: rương báu mở ra app */
.skintr .ap-sc{position:absolute;inset:0;opacity:0;z-index:5}
.skintr.go .ap-sc{animation:b4Sc 4.6s both}
@keyframes b4Sc{0%,22%{opacity:0}30%,72%{opacity:1}82%,100%{opacity:0}}
.skintr .ap-ch{position:absolute;left:380px;top:860px;width:320px;height:150px;perspective:900px}
.skintr.go .ap-ch{animation:b4Ch .8s cubic-bezier(.2,.9,.3,1.2) 1s both}
@keyframes b4Ch{from{transform:translateY(400px)}to{transform:none}}
.skintr .ap-ch .ap-cbd{position:absolute;inset:0;border-radius:12px 12px 20px 20px;background:linear-gradient(90deg,transparent 0 12%,#e3b62c 12% 16%,transparent 16% 84%,#e3b62c 84% 88%,transparent 88%),repeating-linear-gradient(180deg,#8a5a2b 0 32px,#6b421c 32px 36px),#8a5a2b;box-shadow:inset 0 -12px 18px rgba(0,0,0,.35),0 18px 26px rgba(3,30,34,.5),0 0 0 5px #c9971a}
.skintr .ap-ch .ap-lk{position:absolute;left:50%;top:20px;width:48px;height:56px;margin-left:-24px;border-radius:10px 10px 20px 20px;background:linear-gradient(180deg,#fff1a8,#e3b62c 50%,#9a7209)}
.skintr .ap-ch .ap-ld{position:absolute;left:-6px;right:-6px;top:-66px;height:72px;border-radius:100px 100px 10px 10px / 60px 60px 10px 10px;transform-origin:50% 100%;background:linear-gradient(90deg,transparent 0 12%,#e3b62c 12% 16%,transparent 16% 84%,#e3b62c 84% 88%,transparent 88%),linear-gradient(180deg,#a36f3c,#6b421c);box-shadow:0 0 0 5px #c9971a}
.skintr.go .ap-ch .ap-ld{animation:b4Lid .8s cubic-bezier(.3,1.5,.5,1) 1.6s both}
@keyframes b4Lid{to{transform:rotateX(-118deg)}}
.skintr .ap-gl{position:absolute;left:330px;top:400px;width:420px;height:470px;background:linear-gradient(0deg,rgba(255,225,120,.85),rgba(255,225,120,.2) 55%,transparent);clip-path:polygon(30% 100%,70% 100%,100% 0,0 0);opacity:0}
.skintr.go .ap-gl{animation:b4Gl 4.6s both}
@keyframes b4Gl{0%,36%{opacity:0}44%,70%{opacity:.8}80%,100%{opacity:0}}
.skintr .ap-ic{position:absolute;left:430px;top:560px;width:220px;height:220px;border-radius:54px;overflow:hidden;box-shadow:0 0 0 6px #f1c232,0 0 50px rgba(255,220,120,.9),0 16px 30px rgba(3,30,34,.45);opacity:0}
.skintr .ap-ic img{display:block;width:100%;height:100%}
.skintr .ap-ic::after{content:'';position:absolute;top:0;bottom:0;left:0;width:80px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.8),transparent);animation:b4Sh 1.8s ease-in-out 2.4s infinite}
@keyframes b4Sh{0%,30%{transform:translateX(-120px) skewX(-18deg)}100%{transform:translateX(320px) skewX(-18deg)}}
.skintr.go .ap-ic{animation:b4Ic 1s cubic-bezier(.2,.9,.3,1.3) 1.8s both}
@keyframes b4Ic{from{opacity:0;transform:translateY(300px) scale(.3)}to{opacity:1;transform:none}}
.skintr .ap-spk{position:absolute;width:var(--s);height:var(--s);background:#fff3b0;clip-path:polygon(50% 0,58% 42%,100% 50%,58% 58%,50% 100%,42% 58%,0 50%,42% 42%);opacity:0;animation:b4Spk var(--d) ease-in-out var(--t) infinite}
@keyframes b4Spk{0%,100%{transform:scale(0) rotate(0);opacity:0}50%{transform:scale(1) rotate(45deg);opacity:1}}
.skintr .ap-tt{position:absolute;left:150px;right:150px;top:1060px;text-align:center;opacity:0;padding:22px 30px 26px;border-radius:40px;background:rgba(10,79,85,.88);box-shadow:0 0 0 4px #e3b62c,0 0 40px rgba(255,210,90,.45),0 18px 36px rgba(3,30,34,.4)}
.skintr.go .ap-tt{animation:b4Tx 1s ease-out 2.2s both}
@keyframes b4Tx{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}
.skintr .ap-tt b{display:block;font-size:66px;font-weight:900;line-height:1.05;color:transparent;background:linear-gradient(120deg,#8a6508,#d9a520 25%,#fff1a8 40%,#e3b62c 55%,#9a7209 75%,#ffe07a);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 3px 0 #052b2e)}
.skintr .ap-tt span{display:block;font-size:32px;font-weight:800;color:#fff;margin-top:6px;text-shadow:0 3px 0 rgba(10,79,85,.6)}
.skintr .ap-bd{display:flex;justify-content:center;gap:16px;margin-top:20px}.skintr .ap-bd img{height:70px}

`;
const APP_CHEST = "<div class=\"ap-sc\"><i class=\"ap-gl\"></i><i class=\"ap-spk\" style=\"left:358px;top:547px;--s:41px;--d:1.6s;--t:2.8s\"></i><i class=\"ap-spk\" style=\"left:532px;top:668px;--s:41px;--d:2.6s;--t:2.3s\"></i><i class=\"ap-spk\" style=\"left:663px;top:529px;--s:30px;--d:2.3s;--t:3.0s\"></i><i class=\"ap-spk\" style=\"left:645px;top:652px;--s:23px;--d:2.8s;--t:2.6s\"></i><i class=\"ap-spk\" style=\"left:555px;top:625px;--s:33px;--d:2.4s;--t:1.9s\"></i><i class=\"ap-spk\" style=\"left:697px;top:765px;--s:42px;--d:2.7s;--t:2.0s\"></i><i class=\"ap-spk\" style=\"left:599px;top:875px;--s:23px;--d:2.6s;--t:2.9s\"></i><i class=\"ap-spk\" style=\"left:642px;top:508px;--s:43px;--d:1.9s;--t:2.3s\"></i><i class=\"ap-spk\" style=\"left:583px;top:790px;--s:42px;--d:2.3s;--t:2.5s\"></i><i class=\"ap-spk\" style=\"left:669px;top:828px;--s:30px;--d:1.9s;--t:2.8s\"></i><i class=\"ap-spk\" style=\"left:355px;top:630px;--s:22px;--d:1.8s;--t:2.6s\"></i><i class=\"ap-spk\" style=\"left:694px;top:858px;--s:42px;--d:2.4s;--t:2.4s\"></i><i class=\"ap-spk\" style=\"left:523px;top:754px;--s:28px;--d:2.7s;--t:3.4s\"></i><i class=\"ap-spk\" style=\"left:660px;top:585px;--s:40px;--d:1.6s;--t:3.2s\"></i>\n<div class=\"ap-ch\"><i class=\"ap-ld\"></i><i class=\"ap-cbd\"></i><i class=\"ap-lk\"></i></div><div class=\"ap-ic\"><img src=\"img/appicon.png\" alt=\"\"></div>\n<div class=\"ap-tt\"><b>Migii TOEIC</b><span>Luyện thi TOEIC trên điện thoại</span><div class=\"ap-bd\"><img src=\"img/appstore.svg\" alt=\"App Store\"><img src=\"img/googleplay.svg\" alt=\"Google Play\"></div></div></div>";
exports.trHtml = () => `<div class="skintr"><i class="sb-surge"></i>${rbub()}<i class="sb-dv"><i><img src="img/ninja-luot.webp" alt=""><b class="sb-coll"></b><b class="sb-helm"></b><b class="sb-valve"></b>${range(5, (i) => `<b class="sb-air" style="--s:${18 + i * 6}px;--x:${-30 - i * 22}px;--t:-${(i * .18).toFixed(2)}s"></b>`)}</i></i>${APP_CHEST}</div>`;

// ================= CHUYỂN SANG MÀN VỀ ĐÍCH (người dùng đặt 04/12/2026): bỏ tia sáng xoay của màn chuyển chung (#boost), thay bằng NÚI LỬA PHUN TRÀO
// "nhìn cho đẹp": đáy biển rung, nước tối đỏ lại, núi lửa trồi lên giữa màn, dòng dung nham chảy xuống sườn, cột dung nham phun, đá lửa văng thành vòng cung,
// khói tro cuộn lên; rồi dung nham dâng che kín màn, chữ "VỀ ĐÍCH" nổi trên dung nham, dung nham rút xuống để lộ màn về đích. Dài GẤP ĐÔI chuyển cảnh
// thường (người dùng chốt). Mốc thời gian (tổng 6,6 s): núi trồi 0,1–0,8 · phun 0,9–3,1 · dung nham dâng 2,2–3,1 · chữ 3,2–5,0 · rút 5,0–6,5.
// Lớp .skinfin chạy khi có class .go (public/index.html: skinFinHold, boostFx điền chữ vào .sb-fin-t / .sb-fin-s).
// swap = lúc dung nham đã che kín, trang mới dựng màn về đích; total = hết hiệu ứng. server.js cho đồng hồ câu về đích đứng ít nhất total (finWait).
exports.fin = { swap: 3200, total: 6600 };
// Mặt dung nham kiểu hoạt hình: nền cam rực, vệt đỏ sẫm và mảng vỏ nguội cuộn theo dòng chảy, đốm vàng sáng (nhiễu SVG).
// Một tấm 2160×2700 phủ cả lớp dung nham, chỉ trôi một đoạn ngắn trong lúc chạy: lặp ô nhiễu thì lộ đường nối (đã gặp 04/12).
const LNOISE = (f, seed, mat) => `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='2160' height='2700'%3E%3Cfilter id='f'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='${f}' numOctaves='3' seed='${seed}'/%3E%3CfeColorMatrix values='${mat}'/%3E%3C/filter%3E%3Crect width='2160' height='2700' filter='url(%23f)'/%3E%3C/svg%3E") 0 0/2160px 2700px no-repeat`;
const LAVA_BG = [LNOISE('.003 .011', 6, '0 0 0 0 .2 0 0 0 0 .03 0 0 0 0 .02 0 0 0 6 -3.3'), LNOISE('.003 .011', 6, '0 0 0 0 .7 0 0 0 0 .08 0 0 0 0 .03 0 0 0 4 -1.7'),
  LNOISE('.004 .016', 13, '0 0 0 0 1 0 0 0 0 .93 0 0 0 0 .6 0 0 0 7 -4.4'), 'linear-gradient(180deg,#ffe07a 0,#ffb347 4%,#ff8a1f 14%,#ff5a1f 40%,#e2260c 75%,#b3180a)'].join(',');
const WAVE_L = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='360' height='90'%3E%3Cpath d='M0 50 Q45 10 90 46 T180 44 T270 40 T360 50 V90 H0z' fill='%23ffd34d'/%3E%3Cpath d='M0 64 Q60 34 120 62 T240 58 T360 64 V90 H0z' fill='%23ff8a1f'/%3E%3C/svg%3E")`;
const BOMB = 'radial-gradient(circle at 35% 30%,#fffbe0 0 12%,#ffd34d 30%,#ff7a1a 60%,#c21807 100%)';
// Núi lửa vẽ bằng SVG 900×800: sườn gồ ghề, đá sẫm có bóng một bên, gờ đá, ba dòng dung nham chảy từ miệng núi xuống (class rv, vẽ dần bằng stroke-dashoffset).
const VOLCANO = `<svg viewBox="0 0 900 800" preserveAspectRatio="none"><defs>
<linearGradient id="sbvR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b2617"/><stop offset=".4" stop-color="#34100a"/><stop offset="1" stop-color="#140504"/></linearGradient>
<linearGradient id="sbvS" x1="0" x2="1"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
<linearGradient id="sbvL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe0"/><stop offset=".2" stop-color="#ffd34d"/><stop offset=".6" stop-color="#ff7a1a"/><stop offset="1" stop-color="#d1200b"/></linearGradient>
<filter id="sbvG" x="-60%" y="-20%" width="220%" height="140%"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
<path d="M0 800 L60 712 L140 652 L196 576 L252 488 L292 404 L338 314 L362 226 L388 146 L402 84 Q450 104 500 82 L516 132 L548 220 L590 306 L642 404 L704 498 L770 586 L842 676 L900 752 L900 800 Z" fill="url(#sbvR)"/>
<path d="M0 800 L60 712 L140 652 L196 576 L252 488 L292 404 L338 314 L362 226 L388 146 L402 84 Q450 104 500 82 L516 132 L548 220 L590 306 L642 404 L704 498 L770 586 L842 676 L900 752 L900 800 Z" fill="url(#sbvS)"/>
<path d="M398 120 L352 290 L290 450 L220 600 M506 118 L556 280 L630 440 L712 590 M452 110 L446 300 L470 470" fill="none" stroke="#8a3a24" stroke-width="7" stroke-linecap="round" opacity=".45"/>
<g filter="url(#sbvG)" fill="none" stroke="url(#sbvL)" stroke-linecap="round">
<path class="rv" pathLength="1000" d="M432 96 C414 196 382 276 346 380 S272 566 206 800" stroke-width="24"/>
<path class="rv" pathLength="1000" d="M474 96 C494 226 548 326 594 438 S664 640 706 800" stroke-width="19" style="--t:.25s"/>
<path class="rv" pathLength="1000" d="M454 100 C456 262 430 402 450 560 S470 722 454 800" stroke-width="14" style="--t:.5s"/></g>
<ellipse class="mouth" cx="451" cy="92" rx="56" ry="15" fill="#ffe07a" filter="url(#sbvG)"/></svg>`;
exports.finCss = `
.skinfin{position:absolute;inset:0;z-index:61;overflow:hidden;pointer-events:none;display:none}
.skinfin.go{display:block}
.skinfin i,.skinfin u,.skinfin .sb-fb b,.skinfin .sb-flava b{display:block;font-style:normal;text-decoration:none}
/* đáy biển rung: rung cả màn chơi phía sau lẫn núi lửa */
.skinfin.go ~ .wrap,.skinfin.go .sb-fvw{animation:sbQuake .15s linear .15s 15}
@keyframes sbQuake{0%,100%{translate:0 0}25%{translate:-7px 4px}50%{translate:6px -5px}75%{translate:-4px -3px}}
/* nước tối lại, quầng đỏ hắt lên từ đáy */
.sb-fdim{position:absolute;inset:0;background:radial-gradient(80% 45% at 50% 100%,rgba(255,110,20,.85),rgba(160,30,10,.55) 45%,transparent 75%),linear-gradient(180deg,rgba(5,25,30,.78),rgba(30,8,6,.85));opacity:0}
.skinfin.go .sb-fdim{animation:sbFDim 6.6s linear both}
@keyframes sbFDim{0%,1.5%{opacity:0}13%,74%{opacity:1}92%,100%{opacity:0}}
/* cảnh núi lửa (núi, cột phun, đá lửa, khói): tắt hẳn sau khi dung nham đã che kín */
.sb-fvw{position:absolute;left:0;top:0;width:1080px;height:1920px}
.skinfin.go .sb-fvw{animation:sbQuake .15s linear .15s 15,sbFVw 6.6s linear both}
@keyframes sbFVw{0%,47%{opacity:1}50%,100%{opacity:0}}
.sb-fv{position:absolute;left:90px;top:1150px;width:900px;height:800px;transform:translateY(780px);filter:drop-shadow(0 -10px 40px rgba(255,100,20,.45))}
.sb-fv svg{display:block;width:100%;height:100%}
.skinfin.go .sb-fv{animation:sbFVol 6.6s both}
@keyframes sbFVol{0%,1.5%{transform:translateY(780px);animation-timing-function:cubic-bezier(.2,.8,.3,1.2)}12%,100%{transform:none}}
.sb-fv .rv{stroke-dasharray:1000;stroke-dashoffset:1000}
.skinfin.go .sb-fv .rv{animation:sbFRiver 1.4s cubic-bezier(.4,0,.6,1) calc(.95s + var(--t,0s)) both}
@keyframes sbFRiver{to{stroke-dashoffset:0}}
.skinfin.go .sb-fv .mouth{animation:sbFMouth .5s ease-in-out infinite alternate}
@keyframes sbFMouth{from{opacity:.7}to{opacity:1}}
/* cột dung nham phun: lớp ngoài cam đỏ + lõi vàng trắng, phập phồng */
.sb-fcol{position:absolute;left:340px;top:0;width:400px;height:1250px;transform-origin:50% 100%;transform:scaleY(0)}
.sb-fcol::before,.sb-fcol::after{content:'';position:absolute;inset:0;clip-path:polygon(4% 0,96% 0,62% 100%,38% 100%)}
.sb-fcol::before{background:linear-gradient(0deg,#ffd34d 0,#ff8a1f 20%,#e2260c 55%,rgba(150,20,8,.75) 82%,rgba(150,20,8,0));filter:drop-shadow(0 0 36px #ff7a1a)}
.sb-fcol::after{left:25%;right:25%;clip-path:polygon(10% 0,90% 0,58% 100%,42% 100%);background:linear-gradient(0deg,#fffbe0 0,#fff1a8 30%,#ffd34d 60%,rgba(255,180,60,0))}
.skinfin.go .sb-fcol{animation:sbFCol 6.6s linear both,sbFColF .14s steps(2) infinite}
@keyframes sbFCol{0%,14%{transform:scaleY(0)}19%{transform:scaleY(1.07)}22%,100%{transform:scaleY(1)}}
@keyframes sbFColF{50%{scale:1.07 1}}
/* đá lửa văng: X đều, Y vọt lên rồi rơi (hai lớp lồng nhau) */
.sb-fb{position:absolute;left:540px;top:1235px;opacity:0}
.sb-fb b{width:var(--s);height:var(--s);margin:calc(var(--s)/-2);border-radius:50%;background:${BOMB};box-shadow:0 0 18px 6px rgba(255,120,20,.9)}
.skinfin.go .sb-fb{animation:sbFBx var(--d) linear var(--t) both}
.skinfin.go .sb-fb b{animation:sbFBy var(--d) linear var(--t) both}
@keyframes sbFBx{0%{transform:translateX(0);opacity:1}92%{opacity:1}100%{transform:translateX(var(--x));opacity:0}}
@keyframes sbFBy{0%{transform:translateY(0);animation-timing-function:cubic-bezier(.2,.7,.4,1)}45%{transform:translateY(var(--y));animation-timing-function:cubic-bezier(.6,0,.9,.5)}100%{transform:translateY(760px)}}
/* khói tro cuộn lên từ miệng núi */
.sb-fs{position:absolute;left:540px;top:1180px;width:var(--w);height:calc(var(--w)*.62);margin-left:calc(var(--w)/-2);background:center/contain no-repeat;filter:brightness(.24) sepia(.7) hue-rotate(-28deg) saturate(1.6);opacity:0}
.skinfin.go .sb-fs{animation:sbFSmoke 2.6s cubic-bezier(.2,.6,.4,1) var(--t) both}
@keyframes sbFSmoke{0%{transform:translate(0,40px) scale(.3);opacity:0}14%{opacity:.95}75%{opacity:.85}100%{transform:translate(var(--x),-950px) scale(2.5);opacity:0}}
/* dung nham dâng che kín màn rồi rút; mặt dung nham trôi chậm, bọt sôi nổ lụp bụp */
.sb-flava{position:absolute;left:0;top:0;width:1080px;height:2300px;transform:translateY(1960px);background:${LAVA_BG};box-shadow:0 -30px 90px 20px rgba(255,120,20,.75)}
.sb-flava::before{content:'';position:absolute;left:0;right:0;top:-60px;height:90px;background:${WAVE_L} 0 0/360px 90px repeat-x;animation:sbFWave .9s linear infinite}
.skinfin.go .sb-flava{animation:sbFLava 6.6s linear both,sbFFlow 6.6s linear both}
@keyframes sbFLava{0%,33%{transform:translateY(1960px);animation-timing-function:cubic-bezier(.3,0,.4,1)}47%,75%{transform:translateY(-140px);animation-timing-function:cubic-bezier(.5,0,.7,1)}98%,100%{transform:translateY(1960px)}}
@keyframes sbFFlow{to{background-position:-420px -320px,-420px -320px,-900px -380px,0 0}}
@keyframes sbFWave{to{background-position:360px 0}}
.sb-flava b{position:absolute;width:var(--s);height:var(--s);margin:calc(var(--s)/-2);border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff7c2 0 14%,#ffd34d 34%,rgba(255,138,31,.85) 62%,rgba(226,38,12,0) 72%);transform:scale(0)}
.skinfin.go .sb-flava b{animation:sbFBub var(--d) ease-out var(--t) infinite}
@keyframes sbFBub{0%{transform:scale(0);opacity:1}70%{transform:scale(1);opacity:1}82%{transform:scale(1.25);opacity:.6}100%{transform:scale(1.5);opacity:0}}
/* tàn lửa bay trên dung nham */
.sb-fe{position:absolute;bottom:-20px;width:var(--s);height:var(--s);border-radius:50%;background:#ffe07a;box-shadow:0 0 12px 4px rgba(255,150,40,.9);opacity:0}
.skinfin.go .sb-fe{animation:sbFEmb var(--d) linear var(--t) infinite}
@keyframes sbFEmb{0%{transform:translate(0,0);opacity:0}10%{opacity:1}100%{transform:translate(var(--x),-1500px);opacity:0}}
/* chữ VỀ ĐÍCH: vàng lửa viền đỏ sẫm, rung vì nóng */
.sb-fin-t{position:absolute;left:0;right:0;top:760px;text-align:center;font-size:172px;line-height:1.1;font-weight:900;font-style:italic;letter-spacing:-2px;white-space:nowrap;color:#fff3c4;-webkit-text-stroke:10px #4a0806;paint-order:stroke fill;text-shadow:0 12px 0 #4a0806,0 0 50px #ffd34d,0 0 110px #ff7a1a;opacity:0}
.skinfin.go .sb-fin-t{animation:sbFTitle 6.6s linear both,sbFHeat .5s ease-in-out infinite alternate}
@keyframes sbFTitle{0%,48%{opacity:0;transform:translateY(160px) scale(.6)}53%{opacity:1;transform:translateY(-16px) scale(1.06)}57%,72%{opacity:1;transform:none}77%,100%{opacity:0;transform:translateY(80px)}}
@keyframes sbFHeat{from{skew:-1.2deg 0}to{skew:1.2deg 0}}
.sb-fin-s{position:absolute;left:50%;top:1000px;transform:translateX(-50%);white-space:nowrap;padding:14px 40px;border-radius:999px;background:#3a0705;color:#ffe9c2;font-size:44px;font-weight:700;box-shadow:0 0 0 3px #ff8a1f,0 0 40px rgba(255,120,20,.8);opacity:0}
.sb-fin-s b{color:#fff;font-weight:900}
.skinfin.go .sb-fin-s{animation:sbFSub 6.6s ease-out both}
@keyframes sbFSub{0%,53%{opacity:0;transform:translate(-50%,40px)}58%,72%{opacity:1;transform:translateX(-50%)}77%,100%{opacity:0;transform:translate(-50%,60px)}}
`;
exports.finHtml = () => `<div class="skinfin"><i class="sb-fdim"></i><i class="sb-fvw">${range(8, (i) => `<i class="sb-fs" style="background-image:url(img/nen/may-${[1, 2, 5, 6, 1, 2, 5, 6][i]}.png);--w:${Math.round(360 + rnd(i, 3) * 280)}px;--x:${Math.round(rnd(i, 5) * 640 - 320)}px;--t:${(.95 + i * .2 + rnd(i, 7) * .15).toFixed(2)}s"></i>`)}
<i class="sb-fcol"></i><i class="sb-fv">${VOLCANO}</i>
${range(30, (i) => `<i class="sb-fb" style="--x:${Math.round(rnd(i, 3) * 1100 - 550)}px;--y:-${Math.round(420 + rnd(i, 5) * 800)}px;--s:${Math.round(16 + rnd(i, 7) * 36)}px;--d:${(1.2 + rnd(i, 9) * .7).toFixed(2)}s;--t:${(1 + rnd(i, 11) * 1.5).toFixed(2)}s"><b></b></i>`)}</i>
<i class="sb-flava">${range(16, (i) => `<b style="left:${Math.round(rnd(i, 23) * 1080)}px;top:${Math.round(80 + rnd(i, 25) * 1900)}px;--s:${Math.round(30 + rnd(i, 27) * 60)}px;--d:${(.9 + rnd(i, 29) * .9).toFixed(2)}s;--t:${(rnd(i, 31) * 1.5).toFixed(2)}s"></b>`)}</i>
${range(20, (i) => `<i class="sb-fe" style="left:${Math.round(rnd(i, 13) * 1080)}px;--s:${Math.round(5 + rnd(i, 15) * 9)}px;--x:${Math.round(rnd(i, 17) * 160 - 80)}px;--d:${(1.6 + rnd(i, 19) * 1.4).toFixed(2)}s;--t:${(3.1 + rnd(i, 21) * 1.6).toFixed(2)}s"></i>`)}
<b class="sb-fin-t">VỀ ĐÍCH</b><b class="sb-fin-s">Câu cuối · mọi điểm <em class="two">×2</em></b></div>`;

// ================= MÀN CẢM ƠN CUỐI PHIÊN (#outro): người dùng chốt 07/12/2026 bản "Rương báu" (design/src/man_ket/b2.js, trang so sánh
// design/out/man-ket-10.html) nhưng **1 2 3 thay bằng hình vỏ sò** (người dùng yêu cầu): rương gỗ viền vàng mở nắp, ánh vàng toả lên, xu vàng văng ra,
// ba vỏ sò có ngọc mang số hạng bay ra rồi đung đưa (kèm biển tên), tên người tặng quà trên hạt ngọc trai, số liệu trên ba viên ngọc, chữ cảm ơn ánh vàng.
// Trang game đổ dữ liệu vào các móc o-* (fillSkinOutro trong public/index.html): [data-r] (.o-name, .o-score) · .o-gifts · .o-stat[data-k] · .o-next.
// Lớp gốc có nogift khi không ai tặng quà. Mọi hiệu ứng vào màn trễ thêm --o0 để chuyển cảnh bong bóng tan xong mới chạy.
const SO_SHELL = [[1, 540, 498, 236, 1.5, '#ffd9a8', '#ffc078'], [2, 228, 566, 190, 1.7, '#eef4f7', '#c9d6df'], [3, 852, 566, 190, 1.9, '#ffc9c0', '#f6a596']]; // [hạng, tâm x, trên, rộng, giây, màu sò]
const SO_MEDAL = ['radial-gradient(circle at 35% 30%,#fff6c8,#f1c232 55%,#b8860b)', 'radial-gradient(circle at 35% 30%,#fff,#cfd8de 55%,#8a9ba8)', 'radial-gradient(circle at 35% 30%,#ffe6d0,#e5a877 55%,#a8693a)'];
exports.outroCss = `
#skOutro .so{position:absolute;inset:0;--o0:1s;font-family:"Avenir Next","Be Vietnam Pro",-apple-system,"Segoe UI",sans-serif;color:#0f4f46;line-height:1.25}
#skOutro .so i,#skOutro .so em{font-style:normal}
#skOutro .so-in{animation:soIn .8s cubic-bezier(.2,.9,.3,1.15) calc(var(--o0) + var(--t,0s)) both}
@keyframes soIn{from{opacity:0;transform:translateY(46px) scale(.96)}to{opacity:1;transform:none}}
@keyframes soPop{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:none}}
#skOutro .so-dim{position:absolute;inset:0;background:radial-gradient(70% 40% at 50% 52%,rgba(255,210,90,.28),transparent 70%),linear-gradient(180deg,rgba(3,40,45,.35),rgba(3,40,45,.1) 40%,rgba(3,40,45,.4));animation:soIn .8s var(--o0) both}
#skOutro .so-ttl{position:absolute;left:0;right:0;top:276px;text-align:center;z-index:8}
#skOutro .so-h1{font-family:'Migii Serif',serif;font-size:106px;line-height:1.04;color:transparent;background:linear-gradient(120deg,#8a6508 0%,#d9a520 20%,#fff1a8 34%,#e3b62c 50%,#9a7209 66%,#ffe07a 82%,#c9971a 100%);background-size:240% 100%;-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 5px 0 #0a4f55) drop-shadow(0 0 18px rgba(255,210,90,.55));animation:soIn .8s calc(var(--o0) + .1s) both,soFoil 3.6s linear calc(var(--o0) + 1s) infinite}
@keyframes soFoil{from{background-position:240% 0}to{background-position:0 0}}
#skOutro .so-h2{font-size:46px;font-weight:800;color:#fff;margin-top:2px;text-shadow:0 4px 0 rgba(10,79,85,.6)}
#skOutro .so-p{display:inline-block;margin-top:10px;font-size:26px;font-weight:700;color:#fff;background:rgba(255,255,255,.2);border:2px solid rgba(255,255,255,.6);border-radius:40px;padding:6px 24px}
/* rương */
#skOutro .so-ch{position:absolute;left:340px;top:884px;width:400px;height:176px;z-index:7;perspective:900px;animation:soIn .8s calc(var(--o0) + .3s) both}
#skOutro .so-ch .bd{position:absolute;inset:0;border-radius:14px 14px 22px 22px;background:linear-gradient(90deg,transparent 0 12%,#e3b62c 12% 16%,transparent 16% 84%,#e3b62c 84% 88%,transparent 88%),repeating-linear-gradient(180deg,#8a5a2b 0 38px,#6b421c 38px 42px),#8a5a2b;box-shadow:inset 0 -14px 20px rgba(0,0,0,.35),0 20px 30px rgba(3,30,34,.5),0 0 0 5px #c9971a}
#skOutro .so-ch .lk{position:absolute;left:50%;top:22px;width:56px;height:66px;margin-left:-28px;border-radius:10px 10px 22px 22px;background:linear-gradient(180deg,#fff1a8,#e3b62c 50%,#9a7209);box-shadow:0 4px 8px rgba(0,0,0,.35)}
#skOutro .so-ch .lk::after{content:'';position:absolute;left:50%;top:22px;width:14px;height:24px;margin-left:-7px;border-radius:7px 7px 3px 3px;background:#3a2408}
#skOutro .so-ch .ld{position:absolute;left:-6px;right:-6px;top:-78px;height:84px;border-radius:120px 120px 10px 10px / 70px 70px 10px 10px;transform-origin:50% 100%;
  background:linear-gradient(90deg,transparent 0 12%,#e3b62c 12% 16%,transparent 16% 84%,#e3b62c 84% 88%,transparent 88%),linear-gradient(180deg,#a36f3c,#6b421c);box-shadow:0 0 0 5px #c9971a,inset 0 10px 16px rgba(255,255,255,.18);
  animation:soLid .9s cubic-bezier(.3,1.5,.5,1) calc(var(--o0) + 1s) both}
@keyframes soLid{from{transform:rotateX(0)}to{transform:rotateX(-118deg)}}
#skOutro .so-ch .gd{position:absolute;left:24px;right:24px;top:-26px;height:48px;border-radius:50%;background:radial-gradient(60% 70% at 50% 40%,#fff6c8,#f1c232 50%,#b8860b);box-shadow:0 0 50px 20px rgba(255,210,90,.6);animation:soIn .6s calc(var(--o0) + 1.2s) both}
#skOutro .so-beam{position:absolute;left:300px;top:380px;width:480px;height:540px;z-index:6;background:linear-gradient(0deg,rgba(255,225,120,.85),rgba(255,225,120,.25) 50%,transparent);clip-path:polygon(32% 100%,68% 100%,100% 0,0 0);opacity:0;animation:soBeam 1s ease-out calc(var(--o0) + 1.2s) forwards,soFlick 2.2s ease-in-out calc(var(--o0) + 2.2s) infinite alternate}
@keyframes soBeam{to{opacity:.75}}
@keyframes soFlick{from{opacity:.55}to{opacity:.85}}
#skOutro .so-spk{position:absolute;width:var(--s);height:var(--s);background:#fff3b0;clip-path:polygon(50% 0,58% 42%,100% 50%,58% 58%,50% 100%,42% 58%,0 50%,42% 42%);z-index:7;opacity:0;animation:soSpk var(--d) ease-in-out calc(var(--o0) + var(--t)) infinite}
@keyframes soSpk{0%,100%{transform:scale(0) rotate(0);opacity:0}50%{transform:scale(1) rotate(45deg);opacity:1}}
/* xu nhỏ văng ra khỏi rương */
#skOutro .so-cn{position:absolute;left:540px;top:880px;z-index:7;opacity:0;animation:soCx var(--d) linear calc(var(--o0) + var(--t)) both}
#skOutro .so-cn b{display:block;width:var(--s);height:calc(var(--s)*.9);margin:calc(var(--s)/-2);border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff6c8,#f1c232 55%,#b8860b);box-shadow:0 0 10px rgba(255,210,90,.8);animation:soCy var(--d) linear calc(var(--o0) + var(--t)) both,soFlip .4s linear infinite}
@keyframes soCx{0%{transform:translateX(0);opacity:1}90%{opacity:1}100%{transform:translateX(var(--x));opacity:0}}
@keyframes soCy{0%{transform:translateY(0);animation-timing-function:cubic-bezier(.2,.7,.4,1)}45%{transform:translateY(var(--y));animation-timing-function:cubic-bezier(.6,0,.9,.5)}100%{transform:translateY(300px)}}
@keyframes soFlip{50%{scale:.25 1}}
/* ba vỏ sò mang hạng 1 2 3 bay ra khỏi rương */
#skOutro .so-sh{position:absolute;width:var(--w);margin-left:calc(var(--w)/-2);text-align:center;z-index:8;animation:soOut 1.1s cubic-bezier(.2,.9,.3,1.2) calc(var(--o0) + var(--t)) both}
#skOutro .so-sh.so-empty{visibility:hidden}
@keyframes soOut{from{opacity:0;transform:translate(calc(540px - var(--x)),calc(880px - var(--y))) scale(.2) rotate(-40deg)}to{opacity:1;transform:none}}
#skOutro .so-shell{position:relative;width:var(--w);height:calc(var(--w)*.74);margin:0 auto;animation:soRock 2.6s ease-in-out calc(var(--o0) + var(--t) + 1.1s) infinite alternate}
@keyframes soRock{from{transform:rotate(-4deg)}to{transform:rotate(4deg) translateY(-8px)}}
#skOutro .so-shell::before{content:'';position:absolute;inset:0;border-radius:50% 50% 14% 14% / 80% 80% 20% 20%;
  background:radial-gradient(60% 50% at 40% 30%,rgba(255,255,255,.75),transparent 70%),repeating-conic-gradient(from -90deg at 50% 100%,var(--a) 0 9deg,var(--b) 9deg 18deg);box-shadow:0 0 34px rgba(255,220,140,.5),0 14px 24px rgba(3,30,34,.4)}
#skOutro .so-shell::after{content:'';position:absolute;left:50%;bottom:-14px;width:34%;height:22%;margin-left:-17%;border-radius:40% 40% 50% 50%;background:repeating-linear-gradient(90deg,var(--b) 0 8px,var(--a) 8px 14px);box-shadow:0 4px 8px rgba(3,30,34,.3)}
#skOutro .so-shell em{position:absolute;left:50%;top:44%;width:calc(var(--w)*.36);height:calc(var(--w)*.36);margin:calc(var(--w)*-.18);border-radius:50%;z-index:1;display:grid;place-items:center;background:var(--mg);font-family:'Migii Serif',serif;font-size:calc(var(--w)*.21);color:#fff;
  box-shadow:0 0 0 5px rgba(255,255,255,.9),0 0 24px rgba(255,240,200,.9),0 6px 12px rgba(0,0,0,.25);text-shadow:0 3px 0 rgba(0,0,0,.25);animation:soPearl 1.8s ease-in-out infinite alternate}
@keyframes soPearl{to{box-shadow:0 0 0 5px rgba(255,255,255,.9),0 0 40px rgba(255,240,200,1),0 6px 12px rgba(0,0,0,.25)}}
#skOutro .so-rb{display:inline-block;margin-top:22px;padding:6px 22px 8px;border-radius:14px;background:#0f4f46;box-shadow:0 0 0 3px #e3b62c,0 8px 14px rgba(3,30,34,.4);max-width:300px}
#skOutro .so-rb b{display:block;font-size:31px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#skOutro .so-rb > span{font-size:23px;font-weight:700;color:#ffe07a}
/* ngọc trai mang tên người tặng quà */
#skOutro .so-gh{position:absolute;left:0;right:0;top:1086px;text-align:center;font-size:30px;font-weight:800;color:#ffe07a;text-shadow:0 3px 0 rgba(10,79,85,.6);z-index:8}
#skOutro .so-gh .b{display:none}#skOutro .nogift .so-gh .a{display:none}#skOutro .nogift .so-gh .b{display:inline}#skOutro .nogift .so-gh{top:1150px;font-size:36px}
#skOutro .so-prl{position:absolute;left:46px;right:46px;top:1136px;display:flex;flex-wrap:wrap;justify-content:center;gap:12px;z-index:8}
#skOutro .so-prl.many{gap:10px}#skOutro .so-prl.many span{font-size:23px;padding:5px 18px}
#skOutro .so-prl span{position:relative;overflow:hidden;font-size:26px;font-weight:800;color:#0f4f46;border-radius:30px;padding:7px 24px;max-width:300px;white-space:nowrap;text-overflow:ellipsis;background:radial-gradient(80% 120% at 30% 20%,#fff,#f3ecff 40%,#d9f5ef 75%,#c3e6f5);box-shadow:inset 0 -4px 8px rgba(0,80,80,.15),0 6px 12px rgba(3,30,34,.3);animation:soPop .6s cubic-bezier(.3,1.7,.5,1) calc(var(--o0) + 2.6s + var(--i)*.12s) both}
#skOutro .so-prl span::after{content:'';position:absolute;top:0;bottom:0;left:0;width:40px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.9),transparent);animation:soSh 3s ease-in-out calc(var(--i)*.3s + 4s) infinite}
@keyframes soSh{0%,60%{transform:translateX(-60px) skewX(-18deg)}100%{transform:translateX(260px) skewX(-18deg)}}
#skOutro .nogift .so-prl{display:none}
/* ba viên ngọc mang số liệu */
#skOutro .so-stats{position:absolute;left:56px;right:56px;top:1270px;display:flex;justify-content:space-between;z-index:8}
#skOutro .so-gem{position:relative;width:304px;height:144px;border-radius:30px;text-align:center;padding-top:62px;background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.55);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);animation:soIn .8s calc(var(--o0) + var(--t)) both}
#skOutro .so-gem i{position:absolute;left:50%;top:-30px;width:76px;height:76px;margin-left:-38px;clip-path:polygon(50% 0,100% 38%,50% 100%,0 38%);background:linear-gradient(135deg,#fff 0,var(--c) 40%,var(--d) 100%);filter:drop-shadow(0 0 12px var(--c));animation:soGem 2s ease-in-out infinite alternate}
@keyframes soGem{to{transform:translateY(-6px) rotate(8deg)}}
#skOutro .so-gem b{display:block;font-size:50px;line-height:1;color:#fff;text-shadow:0 3px 0 rgba(10,79,85,.5);font-variant-numeric:tabular-nums}#skOutro .so-gem span{font-size:22px;font-weight:700;color:#e6fffa}
#skOutro .so-cta{position:absolute;left:56px;right:56px;top:1440px;height:150px;background:rgba(255,255,255,.95);border-radius:40px;display:flex;align-items:center;gap:24px;padding:0 30px;box-shadow:0 0 0 3px #e3b62c,0 14px 30px rgba(3,50,54,.35);z-index:8}
#skOutro .so-cta img{width:94px;height:94px;border-radius:24px;flex:none}
#skOutro .so-t1{font-size:38px;font-weight:800;color:#0f4f46}#skOutro .so-t1 b{color:#b8860b}#skOutro .so-t2{font-size:24px;color:#506762;margin-top:4px}#skOutro .so-t2 b{color:#1c7a6c}
`;
exports.outroHtml = () => `<div class="so"><i class="so-dim"></i><i class="so-beam"></i>
${range(16, (i) => `<i class="so-spk" style="left:${Math.round(260 + rnd(i, 2) * 560)}px;top:${Math.round(420 + rnd(i, 4) * 520)}px;--s:${Math.round(18 + rnd(i, 6) * 30)}px;--d:${(1.6 + rnd(i, 8) * 2).toFixed(1)}s;--t:${(1.4 + rnd(i, 3) * 3).toFixed(1)}s"></i>`)}
<div class="so-ttl"><div class="so-h1">Cảm ơn mọi người!</div><div class="so-h2 so-in" style="--t:.5s">đã chơi cùng Migii TOEIC</div><div class="so-p so-in" style="--t:.8s">Phiên live hôm nay đến đây là hết rồi</div></div>
<div class="so-ch"><i class="ld"></i><i class="gd"></i><i class="bd"></i><i class="lk"></i></div>
${range(22, (i) => `<i class="so-cn" style="--x:${Math.round(rnd(i, 3) * 900 - 450)}px;--y:-${Math.round(260 + rnd(i, 5) * 420)}px;--s:${Math.round(22 + rnd(i, 7) * 22)}px;--d:${(1.3 + rnd(i, 9) * .6).toFixed(2)}s;--t:${(1.2 + rnd(i, 11) * .9).toFixed(2)}s"><b></b></i>`)}
${SO_SHELL.map(([r, x, y, w, t, a, b]) => `<div class="so-sh" data-r="${r}" style="left:${x}px;top:${y}px;--x:${x}px;--y:${y}px;--w:${w}px;--t:${t}s;--a:${a};--b:${b};--mg:${SO_MEDAL[r - 1]}"><div class="so-shell"><em>${r}</em></div><div class="so-rb"><b class="o-name"></b><span><span class="o-score"></span> điểm</span></div></div>`).join('')}
<div class="so-gh so-in" style="--t:2.4s"><span class="a">💝 Cảm ơn những bạn đã tặng quà</span><span class="b">💙 Cảm ơn mọi người đã xem và bình luận!</span></div>
<div class="so-prl o-gifts"></div>
<div class="so-stats">${[['rounds', 'câu đã chơi', '#5ef0c8', '#0f8a6a'], ['players', 'người chơi', '#6ab8ff', '#1d5fb8'], ['correct', 'lượt trả lời đúng', '#d48cff', '#7a2fb8']].map(([k, l, c, d], i) => `<div class="so-gem" style="--t:${(3.1 + i * .15).toFixed(2)}s;--c:${c};--d:${d}"><i></i><b class="o-stat" data-k="${k}" data-t="${(4.3 + i * .15).toFixed(2)}">0</b><span>${l}</span></div>`).join('')}</div>
<div class="so-cta so-in" style="--t:3.6s"><img src="img/appicon.png" alt=""><div><div class="so-t1 o-next"></div><div class="so-t2">Ôn lại các từ hôm nay trong app <b>Migii TOEIC</b> · Follow kênh để không lỡ phiên sau</div></div></div>
</div>`;
