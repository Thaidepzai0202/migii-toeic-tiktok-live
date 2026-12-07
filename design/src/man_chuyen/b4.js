// Đại dương 4 · Rương báu mở ra app: lúc bọt nước che kín, rương báu nhỏ trồi lên giữa màn, mở nắp, ánh vàng toả lên, biểu tượng app nổi lên từ trong
// rương có tia sáng lấp lánh; bên dưới hiện tên Migii TOEIC, câu giới thiệu và nút App Store / Google Play (cùng họ với màn cảm ơn Rương báu).
const { ICON, NAME, TAG, BADGES, BIEN_LONG, rnd, range } = require('./chung');

exports.name = 'Rương báu mở ra app';
exports.note = 'Lúc bọt nước che kín, rương báu nhỏ trồi lên, mở nắp, ánh vàng toả lên, biểu tượng app nổi lên từ trong rương lấp lánh; dưới là tên app, câu giới thiệu, nút tải. Cùng họ với màn cảm ơn Rương báu.';
exports.total = 4.6; exports.swap = 1.6;
exports.css = BIEN_LONG(4.6) + `
.skintr .sb-dv{top:1280px;scale:1}
.sc{position:absolute;inset:0;opacity:0;z-index:5}
.skintr.go .sc{animation:b4Sc 4.6s both}
@keyframes b4Sc{0%,22%{opacity:0}30%,72%{opacity:1}82%,100%{opacity:0}}
.ch{position:absolute;left:380px;top:860px;width:320px;height:150px;perspective:900px}
.skintr.go .ch{animation:b4Ch .8s cubic-bezier(.2,.9,.3,1.2) 1s both}
@keyframes b4Ch{from{transform:translateY(400px)}to{transform:none}}
.ch .bd{position:absolute;inset:0;border-radius:12px 12px 20px 20px;background:linear-gradient(90deg,transparent 0 12%,#e3b62c 12% 16%,transparent 16% 84%,#e3b62c 84% 88%,transparent 88%),repeating-linear-gradient(180deg,#8a5a2b 0 32px,#6b421c 32px 36px),#8a5a2b;box-shadow:inset 0 -12px 18px rgba(0,0,0,.35),0 18px 26px rgba(3,30,34,.5),0 0 0 5px #c9971a}
.ch .lk{position:absolute;left:50%;top:20px;width:48px;height:56px;margin-left:-24px;border-radius:10px 10px 20px 20px;background:linear-gradient(180deg,#fff1a8,#e3b62c 50%,#9a7209)}
.ch .ld{position:absolute;left:-6px;right:-6px;top:-66px;height:72px;border-radius:100px 100px 10px 10px / 60px 60px 10px 10px;transform-origin:50% 100%;background:linear-gradient(90deg,transparent 0 12%,#e3b62c 12% 16%,transparent 16% 84%,#e3b62c 84% 88%,transparent 88%),linear-gradient(180deg,#a36f3c,#6b421c);box-shadow:0 0 0 5px #c9971a}
.skintr.go .ch .ld{animation:b4Lid .8s cubic-bezier(.3,1.5,.5,1) 1.6s both}
@keyframes b4Lid{to{transform:rotateX(-118deg)}}
.gl{position:absolute;left:330px;top:400px;width:420px;height:470px;background:linear-gradient(0deg,rgba(255,225,120,.85),rgba(255,225,120,.2) 55%,transparent);clip-path:polygon(30% 100%,70% 100%,100% 0,0 0);opacity:0}
.skintr.go .gl{animation:b4Gl 4.6s both}
@keyframes b4Gl{0%,36%{opacity:0}44%,70%{opacity:.8}80%,100%{opacity:0}}
.ic{position:absolute;left:430px;top:560px;width:220px;height:220px;border-radius:54px;overflow:hidden;box-shadow:0 0 0 6px #f1c232,0 0 50px rgba(255,220,120,.9),0 16px 30px rgba(3,30,34,.45);opacity:0}
.ic img{display:block;width:100%;height:100%}
.ic::after{content:'';position:absolute;top:0;bottom:0;left:0;width:80px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.8),transparent);animation:b4Sh 1.8s ease-in-out 2.4s infinite}
@keyframes b4Sh{0%,30%{transform:translateX(-120px) skewX(-18deg)}100%{transform:translateX(320px) skewX(-18deg)}}
.skintr.go .ic{animation:b4Ic 1s cubic-bezier(.2,.9,.3,1.3) 1.8s both}
@keyframes b4Ic{from{opacity:0;transform:translateY(300px) scale(.3)}to{opacity:1;transform:none}}
.spk{position:absolute;width:var(--s);height:var(--s);background:#fff3b0;clip-path:polygon(50% 0,58% 42%,100% 50%,58% 58%,50% 100%,42% 58%,0 50%,42% 42%);opacity:0;animation:b4Spk var(--d) ease-in-out var(--t) infinite}
@keyframes b4Spk{0%,100%{transform:scale(0) rotate(0);opacity:0}50%{transform:scale(1) rotate(45deg);opacity:1}}
.tx{position:absolute;left:150px;right:150px;top:1060px;text-align:center;opacity:0;padding:22px 30px 26px;border-radius:40px;background:rgba(10,79,85,.88);box-shadow:0 0 0 4px #e3b62c,0 0 40px rgba(255,210,90,.45),0 18px 36px rgba(3,30,34,.4)}
.skintr.go .tx{animation:b4Tx 1s ease-out 2.2s both}
@keyframes b4Tx{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:none}}
.tx b{display:block;font-size:66px;font-weight:900;line-height:1.05;color:transparent;background:linear-gradient(120deg,#8a6508,#d9a520 25%,#fff1a8 40%,#e3b62c 55%,#9a7209 75%,#ffe07a);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 3px 0 #052b2e)}
.tx span{display:block;font-size:32px;font-weight:800;color:#fff;margin-top:6px;text-shadow:0 3px 0 rgba(10,79,85,.6)}
.ap-bd{display:flex;justify-content:center;gap:16px;margin-top:20px}.ap-bd img{height:70px}
`;
exports.html = `<div class="sc"><i class="gl"></i>${range(14, (i) => `<i class="spk" style="left:${Math.round(320 + rnd(i, 2) * 440)}px;top:${Math.round(480 + rnd(i, 4) * 420)}px;--s:${Math.round(18 + rnd(i, 6) * 26)}px;--d:${(1.4 + rnd(i, 8) * 1.6).toFixed(1)}s;--t:${(1.8 + rnd(i, 3) * 1.6).toFixed(1)}s"></i>`)}
<div class="ch"><i class="ld"></i><i class="bd"></i><i class="lk"></i></div><div class="ic"><img src="${ICON}" alt=""></div>
<div class="tx"><b>${NAME}</b><span>${TAG}</span>${BADGES}</div></div>`;
