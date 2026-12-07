// Bầu trời 1 · Phi cơ kéo băng rôn: lúc mây che kín, một phi cơ trắng bay ngang kéo băng rôn vải phấp phới có biểu tượng app, tên app, câu giới thiệu
// và nút "Tải app"; bay chậm lại ở giữa màn cho kịp đọc rồi bay tiếp ra khỏi màn. Ninja cưỡi mây bay cao hơn một chút để nhường chỗ.
const { ICON, LINE, TROI_LONG } = require('./chung');

const JET = '<svg viewBox="0 0 220 166"><path d="M8 96 L200 30 Q216 26 212 40 L196 58 L60 118 Z" fill="#fff"/><path d="M98 76 L150 8 L170 12 L138 66 Z" fill="#d6e9fb"/><path d="M84 104 L120 150 L138 148 L118 96 Z" fill="#b5d5f5"/><path d="M22 92 L8 62 L22 60 L44 86 Z" fill="#d6e9fb"/><circle cx="170" cy="44" r="5" fill="#3d9df2"/><circle cx="150" cy="52" r="5" fill="#3d9df2"/><circle cx="130" cy="60" r="5" fill="#3d9df2"/></svg>';
exports.name = 'Phi cơ kéo băng rôn';
exports.note = 'Lúc mây che kín, phi cơ bay ngang kéo băng rôn vải phấp phới: biểu tượng app, tên Migii TOEIC, câu giới thiệu, nút Tải app. Bay chậm ở giữa màn cho kịp đọc rồi bay tiếp.';
exports.total = 4.2; exports.swap = 1.3;
exports.css = TROI_LONG(4.2, 3.05) + `
.skintr .sb-tn{top:330px}
.tw{position:absolute;left:0;top:930px;width:1080px;display:flex;justify-content:center;opacity:0;z-index:5}
.tw .bw{position:relative}
.skintr.go .tw{animation:t1Tow 4.2s both}
@keyframes t1Tow{0%{transform:translateX(1150px);opacity:1;animation-timing-function:cubic-bezier(.15,.8,.3,1)}30%{transform:translateX(16px)}68%{transform:translateX(-16px);animation-timing-function:cubic-bezier(.6,0,.9,.5)}92%,100%{transform:translateX(-1750px);opacity:1}}
.tw .pl{position:absolute;right:calc(100% + 40px);top:50%;margin-top:-62px;width:150px;height:112px;transform:scaleX(-1) rotate(-14deg);filter:drop-shadow(0 14px 14px rgba(13,60,120,.3));animation:t1Pl 1s ease-in-out infinite alternate}
.tw .pl svg{display:block;width:100%;height:100%}
@keyframes t1Pl{from{translate:0 -8px}to{translate:0 8px}}
.tw .rp{position:absolute;right:100%;top:50%;width:44px;height:3px;background:rgba(13,60,120,.5)}
.tw .bn{position:relative;flex:none;display:flex;align-items:center;gap:18px;height:158px;padding:0 30px 0 22px;background:#fff;border-radius:10px;box-shadow:0 0 0 5px #3d9df2,0 18px 34px rgba(13,60,120,.3);transform-origin:0 50%;animation:t1Flap .5s ease-in-out infinite alternate}
.tw .bn::after{content:'';position:absolute;right:-34px;top:0;width:40px;height:100%;background:#fff;clip-path:polygon(0 0,100% 0,60% 50%,100% 100%,0 100%);box-shadow:0 0 0 5px #3d9df2}
@keyframes t1Flap{from{transform:skewY(-2deg) scaleY(.98)}to{transform:skewY(2deg) scaleY(1.02)}}
.tw .bn > img{width:112px;height:112px;border-radius:28px;box-shadow:0 6px 12px rgba(13,60,120,.25)}
.ap-tx b{display:block;font-size:50px;line-height:1.05;color:#1565c0;font-weight:900}.ap-tx span{display:block;font-size:25px;font-weight:700;color:#4b6482}
.tw .dl{flex:none;margin-left:6px;font-size:26px;font-weight:900;color:#fff;background:linear-gradient(180deg,#3d9df2,#1565c0);border-radius:40px;padding:12px 22px;box-shadow:0 8px 16px rgba(21,101,192,.35);animation:t1Dl 1s ease-in-out infinite}
@keyframes t1Dl{50%{transform:scale(1.07)}}
`;
exports.html = `<div class="tw"><div class="bw"><i class="pl">${JET}</i><i class="rp"></i><div class="bn"><img src="${ICON}" alt="">${LINE()}<i class="dl">Tải app ↓</i></div></div></div>`;
