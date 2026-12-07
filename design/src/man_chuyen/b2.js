// Đại dương 2 · Thợ lặn khoe điện thoại: lúc bọt nước che kín, Ninja thợ lặn (mũ chụp) bơi vào, dừng giữa màn giơ chiếc điện thoại bọc vỏ chống nước
// đang mở app Migii TOEIC; dưới là lời mời "Ôn lại từ vừa chơi trong app" và nút App Store / Google Play; rồi bơi tiếp ra khỏi màn.
const { ICON, NAME, TAG, BADGES, BIEN_LONG, range } = require('./chung');

exports.name = 'Thợ lặn khoe điện thoại';
exports.note = 'Lúc bọt nước che kín, Ninja thợ lặn bơi vào, dừng giữa màn giơ điện thoại vỏ chống nước đang mở app Migii TOEIC; dưới là lời mời ôn từ trong app và nút tải; rồi bơi tiếp.';
exports.total = 4.6; exports.swap = 1.6;
exports.css = BIEN_LONG(4.6) + `
.skintr .sb-dv{display:none}
.gp{position:absolute;left:0;top:470px;width:1080px;height:660px;opacity:0;z-index:5}
.skintr.go .gp{animation:b2Sw 4.6s both}
@keyframes b2Sw{0%,14%{opacity:1;transform:translateX(-1100px);animation-timing-function:cubic-bezier(.15,.8,.3,1)}34%{transform:translateX(20px)}40%,70%{transform:none;animation-timing-function:cubic-bezier(.6,0,.9,.5)}88%,100%{opacity:1;transform:translateX(1200px)}}
.gp > i{position:absolute;inset:0;animation:b2Bob 1.4s ease-in-out infinite alternate}
@keyframes b2Bob{from{transform:translateY(-12px)}to{transform:translateY(12px)}}
.dv{position:absolute;left:70px;top:150px;width:400px;height:400px}
.dv img{position:absolute;inset:0;width:100%;height:100%;transform:scaleX(-1)}
.dv .hm{position:absolute;left:96px;top:86px;width:216px;height:216px;border-radius:50%;border:9px solid #f1c232;background:radial-gradient(circle at 30% 24%,rgba(255,255,255,.92) 0 6%,rgba(255,255,255,.2) 7% 58%,rgba(150,240,228,.3));box-shadow:0 0 0 4px #b8860b,inset -12px -12px 26px rgba(0,80,80,.28),inset 10px 10px 22px rgba(255,255,255,.45)}
.dv .cl{position:absolute;left:130px;top:284px;width:150px;height:36px;border-radius:14px 14px 22px 22px;background:linear-gradient(180deg,#ffe07a,#f1c232 45%,#b8860b);box-shadow:0 0 0 3px #8a6508}
.dv .ai{position:absolute;left:60px;top:170px;width:var(--s);height:var(--s);border-radius:50%;border:2.5px solid #fff;background:radial-gradient(circle at 30% 28%,#fff 0 12%,rgba(255,255,255,.2) 14%);opacity:0;animation:b2Air 1s ease-out var(--t) infinite}
@keyframes b2Air{0%{transform:translate(0,0) scale(.3);opacity:1}100%{transform:translate(var(--x),-240px) scale(1);opacity:0}}
.ph{position:absolute;left:500px;top:0;width:330px;height:640px;border-radius:58px;padding:22px;background:linear-gradient(160deg,rgba(255,255,255,.55),rgba(160,240,228,.35));box-shadow:0 0 0 6px rgba(255,255,255,.7),0 26px 46px rgba(3,40,45,.4);transform:rotate(8deg)}
.ph .fr{height:100%;border-radius:40px;background:#0f2238;padding:12px}
.ph .sc{position:relative;height:100%;border-radius:30px;overflow:hidden;background:linear-gradient(170deg,#5fd3c1,#1c7a6c 70%);text-align:center;padding-top:80px;color:#fff}
.ph .sc::after{content:'';position:absolute;top:0;bottom:0;left:0;width:90px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);animation:b2Sh 2.4s ease-in-out infinite}
@keyframes b2Sh{0%,30%{transform:translateX(-120px) skewX(-18deg)}100%{transform:translateX(420px) skewX(-18deg)}}
.ph .sc img{width:126px;height:126px;border-radius:30px;box-shadow:0 10px 20px rgba(0,40,40,.35)}
.ph .sc b{display:block;font-size:38px;font-weight:900;margin-top:14px}.ph .sc span{display:block;font-size:20px;font-weight:700;opacity:.9;padding:0 14px}
.ph .sc i{display:block;height:46px;margin:16px 24px 0;border-radius:16px;background:rgba(255,255,255,.22)}.ph .sc i + i{margin-top:10px;width:70%}
.inv{position:absolute;left:0;right:0;top:1170px;text-align:center;opacity:0;z-index:5}
.skintr.go .inv{animation:b2Inv 4.6s both}
@keyframes b2Inv{0%,34%{opacity:0;transform:translateY(40px)}42%,70%{opacity:1;transform:none}78%,100%{opacity:0}}
.inv p{display:inline-block;font-size:36px;font-weight:800;color:#0f4f46;background:rgba(255,255,255,.95);border-radius:40px;padding:12px 34px;box-shadow:0 10px 24px rgba(3,40,45,.3)}.inv p b{color:#1c7a6c}
.ap-bd{display:flex;justify-content:center;gap:18px;margin-top:18px}.ap-bd img{height:72px}
`;
exports.html = `<div class="gp"><i><div class="dv"><img src="img/ninja-luot.webp" alt=""><b class="cl"></b><b class="hm"></b>${range(5, (i) => `<b class="ai" style="--s:${18 + i * 6}px;--x:${-30 - i * 22}px;--t:-${(i * .2).toFixed(1)}s"></b>`)}</div>
<div class="ph"><div class="fr"><div class="sc"><img src="${ICON}" alt=""><b>${NAME}</b><span>${TAG}</span><i></i><i></i></div></div></div></i></div>
<div class="inv"><p>📲 Ôn lại từ vừa chơi trong app <b>${NAME}</b></p>${BADGES}</div>`;
