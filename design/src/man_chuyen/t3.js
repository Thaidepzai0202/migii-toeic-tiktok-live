// Bầu trời 3 · Thẻ app giữa mây: lúc mây che kín, một thẻ kính trắng nổi lên giữa biển mây: biểu tượng app lớn nảy nhẹ có vệt sáng lướt qua,
// tên Migii TOEIC, câu giới thiệu, "Luyện miễn phí Part 1, 2, 5", nút App Store / Google Play; Ninja nhỏ ngồi trên góc thẻ vẫy tay.
const { ICON, NAME, TAG, BADGES, TROI_LONG } = require('./chung');

exports.name = 'Thẻ app giữa mây';
exports.note = 'Lúc mây che kín, thẻ kính trắng nổi lên giữa biển mây: biểu tượng app lớn nảy nhẹ có vệt sáng lướt, tên app, câu giới thiệu, "Luyện miễn phí Part 1, 2, 5", nút tải. Ninja nhỏ ngồi góc thẻ.';
exports.total = 4.2; exports.swap = 1.3;
exports.css = TROI_LONG(4.2, 3.05) + `
.skintr .sb-tn{display:none}
.cd{position:absolute;left:140px;top:560px;width:800px;padding:56px 40px 46px;border-radius:56px;text-align:center;background:rgba(255,255,255,.93);box-shadow:0 0 0 4px #fff,0 30px 60px rgba(13,60,120,.28);opacity:0;z-index:5}
.skintr.go .cd{animation:t3Cd 4.2s both}
@keyframes t3Cd{0%,22%{opacity:0;transform:scale(.6) translateY(80px)}32%{opacity:1;transform:scale(1.04)}38%,70%{opacity:1;transform:none}80%,100%{opacity:0;transform:scale(.85) translateY(-40px)}}
.cd .ic{position:relative;width:220px;height:220px;margin:0 auto;border-radius:54px;overflow:hidden;box-shadow:0 18px 34px rgba(13,60,120,.3);animation:t3Ic 1.6s cubic-bezier(.3,1.6,.5,1) 1.4s infinite}
.cd .ic img{display:block;width:100%;height:100%}
.cd .ic::after{content:'';position:absolute;top:0;bottom:0;left:0;width:80px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);animation:t3Sh 2s ease-in-out 1.5s infinite}
@keyframes t3Ic{0%,60%,100%{transform:none}70%{transform:scale(1.1,.9)}80%{transform:scale(.95,1.06) translateY(-14px)}}
@keyframes t3Sh{0%,40%{transform:translateX(-120px) skewX(-18deg)}100%{transform:translateX(320px) skewX(-18deg)}}
.cd h3{font-size:76px;font-weight:900;color:#1565c0;margin-top:26px;line-height:1.05}
.cd p{font-size:34px;font-weight:700;color:#4b6482;margin-top:6px}
.cd em{display:inline-block;margin-top:18px;font-size:30px;font-weight:800;color:#0d3c78;background:#d4e8fd;border-radius:30px;padding:8px 26px}
.ap-bd{display:flex;justify-content:center;gap:18px;margin-top:26px}.ap-bd img{height:76px}
.nj{position:absolute;left:770px;top:440px;width:210px;height:210px;opacity:0;z-index:6}
.skintr.go .nj{animation:t3Nj 4.2s both}
@keyframes t3Nj{0%,30%{opacity:0;transform:translateY(-60px) scale(.6)}38%,70%{opacity:1;transform:none}80%,100%{opacity:0}}
.nj img{width:100%;height:100%;transform:scaleX(-1);animation:t3Wv 1s ease-in-out infinite alternate}
@keyframes t3Wv{from{rotate:-5deg}to{rotate:5deg}}
`;
exports.html = `<div class="cd"><div class="ic"><img src="${ICON}" alt=""></div><h3>${NAME}</h3><p>${TAG}</p><em>✨ Luyện miễn phí Part 1, 2, 5</em>${BADGES}</div>
<div class="nj"><img src="img/ninja-luot.webp" alt=""></div>`;
