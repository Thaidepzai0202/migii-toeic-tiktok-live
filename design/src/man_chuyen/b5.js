// Đại dương 5 · Sứa phát sáng: lúc bọt nước che kín, một con sứa lớn phát sáng nhịp nhàng bơi lên giữa màn, trong chuông sứa là biểu tượng app,
// xúc tu dài đung đưa; dưới là thẻ kính: tên Migii TOEIC, câu giới thiệu, nút App Store / Google Play; rồi sứa co bóp bơi tiếp lên khỏi màn.
const { ICON, NAME, TAG, BADGES, BIEN_LONG, range } = require('./chung');

exports.name = 'Sứa phát sáng';
exports.note = 'Lúc bọt nước che kín, con sứa lớn phát sáng bơi lên giữa màn, trong chuông sứa là biểu tượng app, xúc tu dài đung đưa; dưới là tên app, câu giới thiệu, nút tải; rồi sứa bơi tiếp lên.';
exports.total = 4.6; exports.swap = 1.6;
exports.css = BIEN_LONG(4.6) + `
.skintr .sb-dv{top:1260px;scale:1}
.jl{position:absolute;left:290px;top:420px;width:500px;height:560px;opacity:0;z-index:5}
.skintr.go .jl{animation:b5Up 4.6s both}
@keyframes b5Up{0%,16%{opacity:1;transform:translateY(1500px)}24%{transform:translateY(900px)}28%{transform:translateY(860px)}36%{transform:translateY(40px)}40%,70%{transform:none}76%{transform:translateY(-60px)}80%{transform:translateY(-80px)}100%{opacity:1;transform:translateY(-1500px)}}
.bell{position:absolute;left:0;top:0;width:500px;height:330px;border-radius:50% 50% 24% 24% / 78% 78% 22% 22%;display:grid;place-items:center;padding-top:40px;
  background:radial-gradient(70% 70% at 40% 30%,rgba(255,255,255,.92),rgba(210,170,255,.75) 55%,rgba(150,100,230,.8));box-shadow:0 0 60px rgba(210,170,255,.9),inset 0 -16px 30px rgba(255,255,255,.4);transform-origin:50% 100%;animation:b5Pulse 1.1s ease-in-out infinite alternate}
@keyframes b5Pulse{from{transform:scale(1,1)}to{transform:scale(1.06,.9)}}
.bell::before{content:'';position:absolute;left:8%;right:8%;bottom:-10px;height:34px;border-radius:50%;background:repeating-radial-gradient(circle at 50% 0,rgba(255,255,255,.7) 0 8px,transparent 8px 20px)}
.bell img{width:190px;height:190px;border-radius:46px;box-shadow:0 0 0 6px rgba(255,255,255,.8),0 12px 24px rgba(60,20,90,.35)}
.tt{position:absolute;top:300px;width:12px;height:var(--h);border-radius:6px;background:linear-gradient(180deg,rgba(210,170,255,.95),rgba(210,170,255,0));transform-origin:50% 0;animation:b5Tt 1.4s ease-in-out var(--k) infinite alternate}
@keyframes b5Tt{from{transform:rotate(-9deg) skewX(-10deg)}to{transform:rotate(9deg) skewX(10deg)}}
.tx{position:absolute;left:150px;right:150px;top:1000px;padding:24px 30px 28px;text-align:center;border-radius:40px;background:rgba(255,255,255,.94);box-shadow:0 0 30px rgba(210,170,255,.6),0 18px 36px rgba(3,40,45,.3);opacity:0;z-index:6}
.skintr.go .tx{animation:b5Tx 4.6s both}
@keyframes b5Tx{0%,36%{opacity:0;transform:translateY(40px)}44%,70%{opacity:1;transform:none}78%,100%{opacity:0;transform:translateY(-20px)}}
.tx b{display:block;font-size:62px;font-weight:900;color:#6a3fb0;line-height:1.05}.tx span{display:block;font-size:30px;font-weight:700;color:#506762;margin-top:4px}
.ap-bd{display:flex;justify-content:center;gap:16px;margin-top:18px}.ap-bd img{height:70px}
`;
exports.html = `<div class="jl">${range(7, (i) => `<i class="tt" style="left:${70 + i * 58}px;--h:${200 + (i % 3) * 60}px;--k:-${(i * .2).toFixed(1)}s"></i>`)}<div class="bell"><img src="${ICON}" alt=""></div></div>
<div class="tx"><b>${NAME}</b><span>${TAG}</span>${BADGES}</div>`;
