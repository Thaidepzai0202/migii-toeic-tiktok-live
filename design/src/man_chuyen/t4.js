// Bầu trời 4 · Khinh khí cầu Migii: lúc mây che kín, khinh khí cầu sọc xanh trắng in biểu tượng app bay lên giữa biển mây, Ninja đứng trong giỏ
// vẫy tay, dải ruy băng dưới giỏ ghi "Tải app Migii TOEIC · Luyện thi TOEIC trên điện thoại"; rồi bay vút lên khỏi màn.
const { ICON, NAME, TAG, TROI_LONG } = require('./chung');

exports.name = 'Khinh khí cầu Migii';
exports.note = 'Lúc mây che kín, khinh khí cầu sọc xanh trắng in biểu tượng app bay lên giữa màn, Ninja đứng trong giỏ vẫy tay, ruy băng dưới giỏ ghi "Tải app Migii TOEIC"; rồi bay vút lên.';
exports.total = 4.2; exports.swap = 1.3;
exports.css = TROI_LONG(4.2, 3.05) + `
.skintr .sb-tn{display:none}
.bl{position:absolute;left:330px;top:440px;width:420px;opacity:0;z-index:5}
.skintr.go .bl{animation:t4Up 4.2s both}
@keyframes t4Up{0%,18%{opacity:1;transform:translateY(1500px)}38%{transform:translateY(-16px);animation-timing-function:ease-in-out}54%{transform:translateY(10px) rotate(1.5deg)}70%{transform:translateY(-6px) rotate(-1.5deg);animation-timing-function:cubic-bezier(.6,0,.9,.4)}88%,100%{opacity:1;transform:translateY(-1500px)}}
.bl .env{position:relative;width:420px;height:450px;border-radius:50% 50% 50% 50% / 46% 46% 54% 54%;
  background:radial-gradient(60% 50% at 30% 24%,rgba(255,255,255,.6),transparent 70%),repeating-linear-gradient(90deg,#1565c0 0 52px,#fff 52px 105px,#3d9df2 105px 157px,#fff 157px 210px);
  box-shadow:inset -30px -24px 50px rgba(13,60,120,.38),inset 20px 16px 40px rgba(255,255,255,.45),0 30px 50px rgba(13,60,120,.3)}
.bl .badge{position:absolute;left:50%;top:44%;width:230px;height:230px;margin:-115px;border-radius:50%;background:#fff;box-shadow:0 0 0 8px rgba(255,255,255,.6),0 10px 24px rgba(13,60,120,.3);display:grid;place-items:center}
.bl .badge img{width:170px;height:170px;border-radius:42px}
.bl .rope{position:absolute;top:438px;width:4px;height:70px;background:#0d3c78;transform-origin:50% 0}
.bl .rope.a{left:150px;transform:rotate(14deg)}.bl .rope.c{left:266px;transform:rotate(-14deg)}
.bl .bsk{position:absolute;left:140px;top:498px;width:140px;height:80px;border-radius:10px 10px 22px 22px;background:repeating-linear-gradient(90deg,#0d3c78 0 12px,#1565c0 12px 24px);box-shadow:0 10px 18px rgba(13,60,120,.3);z-index:2}
.bl .nj{position:absolute;left:150px;top:400px;width:120px;height:120px;background:url(img/ninja.png) center bottom/contain no-repeat;transform-origin:50% 100%;animation:t4Wv 1s ease-in-out infinite alternate;z-index:1}
@keyframes t4Wv{from{transform:rotate(-8deg)}to{transform:rotate(8deg)}}
.bl .rb{position:absolute;left:50%;top:600px;transform:translateX(-50%);white-space:nowrap;text-align:center;background:#fff;border-radius:22px;padding:14px 34px 16px;box-shadow:0 0 0 4px #3d9df2,0 14px 28px rgba(13,60,120,.28)}
.bl .rb b{display:block;font-size:46px;font-weight:900;color:#1565c0}.bl .rb span{font-size:26px;font-weight:700;color:#4b6482}
`;
exports.html = `<div class="bl"><i class="env"><b class="badge"><img src="${ICON}" alt=""></b></i><i class="rope a"></i><i class="rope c"></i><i class="nj"></i><i class="bsk"></i><div class="rb"><b>Tải app ${NAME}</b><span>${TAG}</span></div></div>`;
