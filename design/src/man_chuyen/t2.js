// Bầu trời 2 · Ninja khoe điện thoại: lúc mây che kín, chiếc điện thoại lớn mở app Migii TOEIC bật lên giữa màn (màn hình app: biểu tượng, tên,
// vài thẻ bài học), Ninja ngồi trên mây cạnh điện thoại; dưới là lời mời "Ôn lại từ vừa chơi trong app" và hai nút App Store / Google Play.
const { ICON, NAME, TAG, BADGES, TROI_LONG } = require('./chung');

exports.name = 'Ninja khoe điện thoại';
exports.note = 'Lúc mây che kín, điện thoại lớn đang mở app Migii TOEIC bật lên giữa màn, Ninja ngồi mây cạnh bên; dưới là lời mời "Ôn lại từ vừa chơi trong app" và nút App Store / Google Play.';
exports.total = 4.2; exports.swap = 1.3;
exports.css = TROI_LONG(4.2, 3.05) + `
.skintr .sb-tn{display:none}
.ph{position:absolute;left:390px;top:470px;width:320px;height:640px;opacity:0;z-index:5}
.skintr.go .ph{animation:t2Ph 4.2s both}
@keyframes t2Ph{0%,20%{opacity:0;transform:translateY(700px) rotate(10deg)}32%{opacity:1;transform:translateY(-24px) rotate(-7deg)}38%,70%{opacity:1;transform:rotate(-5deg)}80%,100%{opacity:0;transform:translateY(-60px) rotate(-5deg) scale(.9)}}
.ph .fr{position:absolute;inset:0;border-radius:52px;background:#0f2238;box-shadow:0 0 0 4px #3a4d66,0 30px 50px rgba(13,60,120,.35);padding:16px}
.ph .sc{position:relative;height:100%;border-radius:38px;overflow:hidden;background:linear-gradient(170deg,#5fd3c1,#1c7a6c 70%);text-align:center;padding-top:96px;color:#fff}
.ph .sc::before{content:'';position:absolute;left:50%;top:12px;width:96px;height:24px;margin-left:-48px;border-radius:12px;background:#0f2238}
.ph .sc::after{content:'';position:absolute;top:0;bottom:0;left:0;width:90px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);animation:t2Sh 2.4s ease-in-out infinite}
@keyframes t2Sh{0%,30%{transform:translateX(-120px) skewX(-18deg)}100%{transform:translateX(420px) skewX(-18deg)}}
.ph .sc img{width:132px;height:132px;border-radius:32px;box-shadow:0 10px 20px rgba(0,40,40,.35);animation:t2Ic 1.1s cubic-bezier(.3,1.6,.5,1) infinite alternate}
@keyframes t2Ic{from{transform:scale(1)}to{transform:scale(1.08)}}
.ph .sc b{display:block;font-size:40px;font-weight:900;margin-top:14px}.ph .sc span{display:block;font-size:20px;font-weight:700;opacity:.9;padding:0 18px}
.ph .sc i{display:block;height:50px;margin:16px 26px 0;border-radius:16px;background:rgba(255,255,255,.22)}.ph .sc i + i{margin-top:10px;width:70%}
.nj{position:absolute;left:96px;top:720px;width:330px;height:330px;opacity:0;z-index:4}
.skintr.go .nj{animation:t2Nj 4.2s both}
@keyframes t2Nj{0%,22%{opacity:0;transform:translateX(-500px)}34%,72%{opacity:1;transform:none}84%,100%{opacity:0;transform:translateX(-520px)}}
.nj img{position:absolute;left:0;top:0;width:300px;height:300px;transform:scaleX(-1)}
.nj b{position:absolute;left:-10px;top:220px;width:340px;height:140px;background:url(img/nen/may-3.png) center/contain no-repeat}
.inv{position:absolute;left:0;right:0;top:1150px;text-align:center;opacity:0;z-index:5}
.skintr.go .inv{animation:t2Inv 4.2s both}
@keyframes t2Inv{0%,30%{opacity:0;transform:translateY(40px)}38%,72%{opacity:1;transform:none}80%,100%{opacity:0}}
.inv p{display:inline-block;font-size:36px;font-weight:800;color:#0d3c78;background:#fff;border-radius:40px;padding:12px 34px;box-shadow:0 10px 24px rgba(13,60,120,.2)}
.inv p b{color:#1565c0}
.ap-bd{display:flex;justify-content:center;gap:18px;margin-top:18px}.ap-bd img{height:74px}
`;
exports.html = `<div class="nj"><img src="img/ninja-luot.webp" alt=""><b></b></div>
<div class="ph"><div class="fr"><div class="sc"><img src="${ICON}" alt=""><b>${NAME}</b><span>${TAG}</span><i></i><i></i></div></div></div>
<div class="inv"><p>📲 Ôn lại từ vừa chơi trong app <b>${NAME}</b></p>${BADGES}</div>`;
