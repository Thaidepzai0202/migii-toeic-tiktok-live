// Bầu trời 5 · Chữ khói "Migii TOEIC": lúc mây che kín, phi cơ viết chữ "Migii TOEIC" bằng khói trắng ngay giữa biển mây (nét vẽ dần rồi loang khói),
// bên dưới hiện thẻ nhỏ: biểu tượng app + câu giới thiệu + nút App Store / Google Play; khi mây tan chữ khói nhoè dần.
const { ICON, NAME, TAG, BADGES, PLANE, TROI_LONG } = require('./chung');

exports.name = 'Chữ khói Migii TOEIC';
exports.note = 'Lúc mây che kín, phi cơ viết chữ "Migii TOEIC" bằng khói ngay giữa biển mây; bên dưới hiện thẻ nhỏ: biểu tượng app, câu giới thiệu, nút tải. Mây tan thì chữ khói nhoè dần.';
exports.total = 4.4; exports.swap = 1.3;
exports.css = TROI_LONG(4.4, 3.25) + `
.skintr .sb-tn{top:250px;scale:1}
.sk{position:absolute;left:0;top:680px;width:1080px;height:260px;z-index:5;opacity:0}
.skintr.go .sk{animation:t5Sk 4.4s both}
@keyframes t5Sk{0%,99%{opacity:1}100%{opacity:0}}
.sk text{font-family:'Dancing Script',cursive;font-weight:700;font-size:200px}
.sk .st{fill:none;stroke:#3d9df2;stroke-width:5;stroke-linecap:round;stroke-dasharray:3000;stroke-dashoffset:3000}
.skintr.go .sk .st{animation:t5Draw 1.5s cubic-bezier(.45,0,.55,1) .95s forwards,t5Out 4.4s linear both}
.sk .fl{fill:#1565c0;opacity:0;filter:url(#apSmoke)}
.skintr.go .sk .fl{animation:t5Fill 4.4s linear both}
@keyframes t5Draw{to{stroke-dashoffset:0}}
@keyframes t5Fill{0%,52%{opacity:0;filter:url(#apSmoke) blur(0)}62%,74%{opacity:1;filter:url(#apSmoke) blur(0)}86%,100%{opacity:0;filter:url(#apSmoke) blur(14px)}}
@keyframes t5Out{0%,74%{opacity:1}86%,100%{opacity:0}}
.wr{position:absolute;left:0;top:790px;width:96px;height:72px;z-index:6;opacity:0;filter:drop-shadow(0 8px 10px rgba(13,60,120,.3))}
.wr svg{display:block;width:100%;height:100%}
.skintr.go .wr{animation:t5Fly 1.9s cubic-bezier(.45,0,.55,1) .95s both}
@keyframes t5Fly{0%{opacity:1;transform:translate(90px,0) rotate(-8deg)}25%{transform:translate(330px,-120px) rotate(-14deg)}50%{transform:translate(560px,10px) rotate(10deg)}75%{transform:translate(800px,-90px) rotate(-8deg)}100%{opacity:1;transform:translate(1200px,-300px) rotate(-20deg)}}
.cd{position:absolute;left:150px;right:150px;top:960px;display:flex;align-items:center;gap:22px;padding:22px 30px;border-radius:40px;background:rgba(255,255,255,.94);box-shadow:0 18px 40px rgba(13,60,120,.22);opacity:0;z-index:5}
.skintr.go .cd{animation:t5Cd 4.4s both}
@keyframes t5Cd{0%,44%{opacity:0;transform:translateY(40px)}52%,72%{opacity:1;transform:none}82%,100%{opacity:0}}
.cd > img{width:110px;height:110px;border-radius:28px;flex:none;box-shadow:0 8px 16px rgba(13,60,120,.25)}
.cd p{font-size:30px;font-weight:800;color:#0d3c78;line-height:1.2}
.ap-bd{display:flex;gap:12px;margin-top:10px}.ap-bd img{height:54px}
`;
exports.html = `<svg class="sk" viewBox="0 0 1080 260"><defs><filter id="apSmoke" x="-10%" y="-30%" width="120%" height="160%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="9"/></filter></defs>
<text class="fl" x="540" y="190" text-anchor="middle">${NAME}</text><text class="st" x="540" y="190" text-anchor="middle">${NAME}</text></svg>
<i class="wr">${PLANE('#3d9df2', '#1565c0', '#0d3c78')}</i>
<div class="cd"><img src="${ICON}" alt=""><div><p>${TAG}</p>${BADGES}</div></div>`;
