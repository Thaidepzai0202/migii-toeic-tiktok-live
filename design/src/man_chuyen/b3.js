// Đại dương 3 · Đàn cá kéo băng rôn: lúc bọt nước che kín, đàn cá cam bơi ngang theo hàng, kéo một băng rôn có biểu tượng app, tên Migii TOEIC,
// câu giới thiệu và nút "Tải app"; bơi chậm lại ở giữa màn cho kịp đọc rồi bơi tiếp ra khỏi màn.
const { ICON, LINE, BIEN_LONG, range } = require('./chung');

exports.name = 'Đàn cá kéo băng rôn';
exports.note = 'Lúc bọt nước che kín, đàn cá cam bơi ngang theo hàng kéo băng rôn: biểu tượng app, tên Migii TOEIC, câu giới thiệu, nút Tải app. Bơi chậm ở giữa màn cho kịp đọc rồi bơi tiếp.';
exports.total = 4.6; exports.swap = 1.6;
exports.css = BIEN_LONG(4.6) + `
.skintr .sb-dv{top:300px;scale:1}
.tw{position:absolute;left:0;top:880px;display:flex;align-items:center;opacity:0;z-index:5}
.skintr.go .tw{animation:b3Tow 4.6s both}
@keyframes b3Tow{0%,10%{opacity:1;transform:translateX(1150px);animation-timing-function:cubic-bezier(.15,.8,.3,1)}34%{transform:translateX(10px)}70%{transform:translateX(-30px);animation-timing-function:cubic-bezier(.6,0,.9,.5)}92%,100%{opacity:1;transform:translateX(-1500px)}}
.sch{position:relative;flex:none;width:180px;height:200px}
.fs{position:absolute;left:var(--x);top:var(--y);width:var(--w);height:calc(var(--w)*.52);animation:b3Fb .7s ease-in-out var(--t) infinite alternate}
.fs b{position:absolute;inset:0;border-radius:38% 62% 62% 38% / 50%;background:linear-gradient(180deg,#ffc26b,#f7a033)}
.fs b::before{content:'';position:absolute;right:-30%;top:10%;width:38%;height:80%;background:#f7a033;clip-path:polygon(100% 0,0 50%,100% 100%);animation:b3Tail .25s ease-in-out infinite alternate}
.fs b::after{content:'';position:absolute;left:16%;top:28%;width:12%;aspect-ratio:1;border-radius:50%;background:#10201e;box-shadow:0 0 0 3px #fff}
@keyframes b3Fb{from{transform:translateY(-8px) rotate(4deg)}to{transform:translateY(8px) rotate(-4deg)}}
@keyframes b3Tail{from{transform:scaleX(1) skewY(-12deg)}to{transform:scaleX(.6) skewY(12deg)}}
.rp{flex:none;width:40px;height:3px;background:rgba(255,255,255,.85)}
.bn{position:relative;flex:none;display:flex;align-items:center;gap:18px;height:158px;padding:0 30px 0 22px;background:rgba(255,255,255,.95);border-radius:22px;box-shadow:0 0 0 5px #48bcaa,0 18px 34px rgba(3,40,45,.35);transform-origin:0 50%;animation:b3Flap .6s ease-in-out infinite alternate}
@keyframes b3Flap{from{transform:skewY(-2deg)}to{transform:skewY(2deg)}}
.bn > img{width:112px;height:112px;border-radius:28px;box-shadow:0 6px 12px rgba(3,40,45,.25)}
.ap-tx b{display:block;font-size:50px;line-height:1.05;color:#1c7a6c;font-weight:900}.ap-tx span{display:block;font-size:25px;font-weight:700;color:#506762}
.dl{flex:none;margin-left:6px;font-size:26px;font-weight:900;color:#fff;background:linear-gradient(180deg,#48bcaa,#1c7a6c);border-radius:40px;padding:12px 22px;box-shadow:0 8px 16px rgba(28,122,108,.35);animation:b3Dl 1s ease-in-out infinite}
@keyframes b3Dl{50%{transform:scale(1.07)}}
`;
exports.html = `<div class="tw"><div class="sch">${[[10, 20, 86], [70, 70, 100], [16, 120, 80], [100, 10, 70], [110, 140, 74]].map(([x, y, w], i) => `<i class="fs" style="--x:${x}px;--y:${y}px;--w:${w}px;--t:-${(i * .15).toFixed(2)}s"><b></b></i>`).join('')}</div><i class="rp"></i>
<div class="bn"><img src="${ICON}" alt="">${LINE()}<i class="dl">Tải app ↓</i></div></div>`;
