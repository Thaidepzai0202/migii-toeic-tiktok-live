// Đại dương 1 · Bong bóng app: lúc bọt nước che kín, một bong bóng kính lớn chứa biểu tượng app nổi từ đáy lên giữa màn, rung rinh; bên dưới hiện
// thẻ kính: tên Migii TOEIC, câu giới thiệu, nút App Store / Google Play; rồi bong bóng nổi tiếp lên và vỡ. Ninja thợ lặn bơi ngang phía dưới.
const { ICON, NAME, TAG, BADGES, BIEN_LONG } = require('./chung');

const GLASS = 'radial-gradient(circle at 30% 26%,rgba(255,255,255,.98) 0 5%,rgba(255,255,255,0) 7%),radial-gradient(circle at 70% 76%,rgba(255,255,255,.55) 0 3%,rgba(255,255,255,0) 6%),radial-gradient(circle at 50% 50%,rgba(255,255,255,0) 0 58%,rgba(255,255,255,.22) 72%,rgba(255,255,255,.9) 93%,rgba(255,255,255,.3) 100%),radial-gradient(circle at 62% 68%,rgba(0,95,100,.25),rgba(160,240,228,.2) 52%,rgba(255,255,255,.18))';
exports.name = 'Bong bóng app';
exports.note = 'Lúc bọt nước che kín, bong bóng kính lớn chứa biểu tượng app nổi lên giữa màn, rung rinh; bên dưới hiện tên app, câu giới thiệu, nút tải; rồi bong bóng nổi tiếp lên và vỡ.';
exports.total = 4.6; exports.swap = 1.6;
exports.css = BIEN_LONG(4.6) + `
.skintr .sb-dv{top:1240px;scale:1}
.bb{position:absolute;left:310px;top:430px;width:460px;height:460px;opacity:0;z-index:5}
.skintr.go .bb{animation:b1Up 4.6s both}
@keyframes b1Up{0%,16%{opacity:1;transform:translateY(1500px) scale(.7)}34%{transform:translateY(-20px) scale(1.03)}42%,70%{transform:none}84%{opacity:1;transform:translateY(-520px) scale(1.05)}88%{opacity:0;transform:translateY(-560px) scale(1.35)}100%{opacity:0;transform:translateY(-560px) scale(1.35)}}
.bb > div{position:absolute;inset:0;border-radius:50%;background:${GLASS};box-shadow:0 0 0 3px rgba(255,255,255,.55),inset 0 0 40px rgba(255,255,255,.6),inset -20px -26px 46px rgba(0,80,90,.3),0 24px 40px rgba(3,40,45,.3);display:grid;place-items:center;animation:b1Jig 1.2s ease-in-out infinite alternate}
@keyframes b1Jig{from{transform:scale(1.04,.96)}to{transform:scale(.96,1.04)}}
.bb img{width:220px;height:220px;border-radius:54px;box-shadow:0 14px 26px rgba(3,40,45,.35);animation:b1Ic 2.4s ease-in-out infinite alternate}
@keyframes b1Ic{from{transform:rotate(-6deg)}to{transform:rotate(6deg) translateY(-10px)}}
.tx{position:absolute;left:150px;right:150px;top:930px;padding:24px 30px 28px;text-align:center;border-radius:40px;background:rgba(255,255,255,.93);box-shadow:0 0 0 3px rgba(255,255,255,.7),0 18px 36px rgba(3,40,45,.3);opacity:0;z-index:5}
.skintr.go .tx{animation:b1Tx 4.6s both}
@keyframes b1Tx{0%,34%{opacity:0;transform:translateY(40px)}42%,70%{opacity:1;transform:none}78%,100%{opacity:0;transform:translateY(-20px)}}
.tx b{display:block;font-size:62px;font-weight:900;color:#1c7a6c;line-height:1.05}.tx span{display:block;font-size:30px;font-weight:700;color:#506762;margin-top:4px}
.ap-bd{display:flex;justify-content:center;gap:16px;margin-top:18px}.ap-bd img{height:70px}
`;
exports.html = `<div class="bb"><div><img src="${ICON}" alt=""></div></div><div class="tx"><b>${NAME}</b><span>${TAG}</span>${BADGES}</div>`;
