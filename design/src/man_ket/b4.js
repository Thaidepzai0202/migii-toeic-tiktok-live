// Đại dương 4 · Bong bóng tên: chữ "Cảm ơn" làm bằng giọt nước nhỏ xuống từng chữ (dẹt ra khi chạm rồi nảy), Top 3 trong ba bong bóng kính lớn nổi
// lên rồi rung rinh, tên người tặng quà trong bong bóng nhỏ trôi lững lờ, số liệu trong ba ô cửa tàu, Ninja thợ lặn (ảnh động, mũ chụp) bơi tại chỗ.
const { D, cu, STATS, cta, MEDAL, range, rnd, esc, chars } = require('./chung');

const BIG = [[1, 370, 532, 340, 1.1], [2, 70, 612, 260, .8], [3, 750, 612, 260, .95]]; // [hạng, trái, trên, cỡ, giây nổi lên]
const GLASS = 'radial-gradient(circle at 30% 26%,rgba(255,255,255,.98) 0 5%,rgba(255,255,255,0) 7%),radial-gradient(circle at 70% 76%,rgba(255,255,255,.55) 0 3%,rgba(255,255,255,0) 6%),radial-gradient(circle at 50% 50%,rgba(255,255,255,0) 0 58%,rgba(255,255,255,.22) 72%,rgba(255,255,255,.9) 93%,rgba(255,255,255,.3) 100%),radial-gradient(circle at 62% 68%,rgba(0,95,100,.3),rgba(120,225,210,.14) 52%,rgba(255,255,255,.1))';
exports.name = 'Bong bóng tên';
exports.note = 'Chữ "Cảm ơn" làm bằng giọt nước nhỏ xuống từng chữ, Top 3 trong ba bong bóng kính lớn nổi lên rồi rung rinh, tên người tặng quà trong bong bóng nhỏ trôi lững lờ, số liệu trong ba ô cửa tàu, Ninja thợ lặn bơi tại chỗ.';
exports.css = `
.ttl{position:absolute;left:0;right:0;top:268px;text-align:center;z-index:8}
.ttl h1{font-family:'Migii Serif',serif;font-size:112px;line-height:1.08;filter:drop-shadow(0 0 1.5px #0a4f55) drop-shadow(0 0 1.5px #0a4f55) drop-shadow(0 6px 0 rgba(10,79,85,.7)) drop-shadow(0 0 16px rgba(255,255,255,.35))}
.ttl h1 .ch{display:inline-block;color:transparent;-webkit-background-clip:text;background-clip:text;background-image:linear-gradient(180deg,#fff 0 30%,#c8fff5 55%,#5fe0cc 80%,#2fbfae);transform-origin:50% 100%;animation:b4Drip 1s cubic-bezier(.5,0,.6,1) calc(.15s + var(--i)*.07s) both,b4Wob 2.6s ease-in-out calc(1.4s + var(--i)*.1s) infinite alternate}
@keyframes b4Drip{0%{opacity:0;transform:translateY(-260px) scale(.6,1.5)}55%{opacity:1;transform:translateY(0) scale(1.25,.7)}75%{transform:translateY(-14px) scale(.92,1.1)}100%{opacity:1;transform:none}}
@keyframes b4Wob{from{transform:translateY(-4px)}to{transform:translateY(5px)}}
.ttl h2{font-size:46px;font-weight:800;color:#fff;margin-top:-2px;text-shadow:0 4px 0 rgba(10,79,85,.6)}.ttl h2 b{color:#fff3b0}
.ttl p{display:inline-block;margin-top:10px;font-size:26px;font-weight:700;color:#fff;background:rgba(255,255,255,.2);border:2px solid rgba(255,255,255,.6);border-radius:40px;padding:6px 24px}
/* bong bóng lớn */
.bg3{position:absolute;width:var(--s);height:var(--s);z-index:7;animation:b4Rise 1.4s cubic-bezier(.2,.8,.3,1.1) var(--t) both}
@keyframes b4Rise{from{transform:translateY(1300px)}to{transform:none}}
.bg3 > div{position:absolute;inset:0;border-radius:50%;background:${GLASS};box-shadow:0 0 0 2px rgba(0,95,100,.25),inset 0 0 calc(var(--s)*.12) rgba(255,255,255,.6),inset calc(var(--s)*-.05) calc(var(--s)*-.07) calc(var(--s)*.14) rgba(0,80,90,.3),0 16px 30px rgba(3,40,45,.3);
  display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;animation:b4Jig calc(1.8s + var(--b)) ease-in-out calc(var(--t) + 1.4s) infinite alternate}
@keyframes b4Jig{0%{transform:translateY(-8px) scale(1.04,.96)}100%{transform:translateY(10px) scale(.96,1.04)}}
.bg3 i{width:calc(var(--s)*.26);height:calc(var(--s)*.26);border-radius:50%;background:var(--mg);font-family:'Migii Serif',serif;font-size:calc(var(--s)*.15);line-height:calc(var(--s)*.26);color:#fff;box-shadow:0 0 0 4px rgba(255,255,255,.85),0 6px 12px rgba(0,0,0,.2);text-shadow:0 2px 0 rgba(0,0,0,.25)}
.bg3 b{display:block;font-size:calc(var(--s)*.11);color:#fff;margin-top:10px;max-width:84%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 3px 0 rgba(10,79,85,.6)}
.bg3 span{font-size:calc(var(--s)*.08);font-weight:700;color:#fff3b0;text-shadow:0 2px 0 rgba(10,79,85,.6)}
/* bong bóng tên người tặng quà */
.gh{position:absolute;left:0;right:0;top:960px;text-align:center;font-size:30px;font-weight:800;color:#fff;text-shadow:0 3px 0 rgba(10,79,85,.6);z-index:8}
.sb2{position:absolute;width:166px;height:166px;z-index:8;animation:kPop .7s cubic-bezier(.3,1.7,.5,1) var(--t) both}
.sb2 > div{position:absolute;inset:0;border-radius:50%;background:${GLASS};box-shadow:0 0 0 2px rgba(0,95,100,.22),inset 0 0 20px rgba(255,255,255,.55),0 10px 18px rgba(3,40,45,.25);display:grid;place-items:center;text-align:center;padding:0 14px;
  font-size:25px;font-weight:800;color:#fff;line-height:1.1;text-shadow:0 2px 0 rgba(10,79,85,.6);animation:b4Drift calc(3s + var(--i)*.4s) ease-in-out calc(var(--t) + .7s) infinite alternate}
@keyframes b4Drift{from{transform:translate(-10px,-8px) scale(1.03,.97)}to{transform:translate(10px,8px) scale(.97,1.03)}}
/* ba ô cửa tàu */
.ports{position:absolute;left:46px;top:1236px;display:flex;gap:22px;z-index:8}
.pt{position:relative;width:196px;height:196px;border-radius:50%;background:radial-gradient(circle,#0c5a5e 0 60%,#06353a);box-shadow:0 0 0 12px #e3b62c,0 0 0 16px #8a6508,0 14px 24px rgba(3,30,34,.45);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;animation:kIn .8s var(--t) both}
.pt::before{content:'';position:absolute;left:26px;top:22px;width:44px;height:70px;border-radius:50%;background:rgba(255,255,255,.35);transform:rotate(30deg);filter:blur(1px)}
.pt b{font-size:46px;line-height:1;color:#fff}.pt span{font-size:20px;font-weight:700;color:#bdf5ec;margin-top:4px;padding:0 18px}
/* Ninja thợ lặn */
.dv{position:absolute;left:740px;top:1196px;width:320px;height:320px;z-index:9;animation:kIn .8s 3.4s both}
.dv > i{position:absolute;inset:0;animation:b4Dv 2s ease-in-out infinite alternate}
@keyframes b4Dv{from{transform:translateY(-10px) rotate(-4deg)}to{transform:translateY(10px) rotate(4deg)}}
.dv img{position:absolute;inset:0;width:100%;height:100%;transform:scaleX(-1)}
.dv .hm{position:absolute;left:76px;top:70px;width:174px;height:174px;border-radius:50%;border:8px solid #f1c232;background:radial-gradient(circle at 30% 24%,rgba(255,255,255,.92) 0 6%,rgba(255,255,255,.2) 7% 58%,rgba(150,240,228,.3));box-shadow:0 0 0 3px #b8860b,inset -10px -10px 22px rgba(0,80,80,.28),inset 8px 8px 18px rgba(255,255,255,.45)}
.dv .cl{position:absolute;left:104px;top:228px;width:120px;height:30px;border-radius:12px 12px 18px 18px;background:linear-gradient(180deg,#ffe07a,#f1c232 45%,#b8860b);box-shadow:0 0 0 3px #8a6508}
.dv .ai{position:absolute;left:60px;top:136px;width:var(--s);height:var(--s);border-radius:50%;border:2.5px solid #fff;background:radial-gradient(circle at 30% 28%,#fff 0 12%,rgba(255,255,255,.2) 14%);opacity:0;animation:b4Air 1s ease-out var(--t) infinite}
@keyframes b4Air{0%{transform:translate(0,0) scale(.3);opacity:1}100%{transform:translate(var(--x),-220px) scale(1);opacity:0}}
.cta{position:absolute;left:56px;right:56px;top:1452px;height:142px;background:rgba(255,255,255,.95);border-radius:40px;display:flex;align-items:center;gap:24px;padding:0 30px;box-shadow:0 14px 30px rgba(3,50,54,.35);z-index:10}
.cta img{width:90px;height:90px;border-radius:24px;flex:none}
.cta .t1{font-size:37px;font-weight:800;color:#0f4f46}.cta .t1 b{color:#1c7a6c}.cta .t2{font-size:23px;color:#506762;margin-top:4px}.cta .t2 b{color:#1c7a6c}
`;
const SMALL = [[60, 1010], [236, 1060], [412, 1006], [588, 1060], [764, 1008], [900, 1064]];
exports.html = `
<div class="ttl"><h1>${chars('Cảm ơn mọi người!')}</h1><h2 class="in" style="--t:1.2s">đã chơi cùng <b>Migii TOEIC</b></h2><p class="in" style="--t:1.5s">Phiên live hôm nay đến đây là hết rồi</p></div>
${BIG.map(([r, l, t, s, d]) => { const p = D.top[r - 1]; return `<div class="bg3" style="left:${l}px;top:${t}px;--s:${s}px;--t:${d}s;--b:${(r * .3).toFixed(1)}s;--mg:${MEDAL[r - 1]}"><div><i>${r}</i><b>${esc(p.name)}</b><span>${p.score} điểm</span></div></div>`; }).join('')}
<div class="gh in" style="--t:2.2s">💝 Cảm ơn những bạn đã tặng quà</div>
${D.gifters.map((g, i) => `<div class="sb2" style="left:${SMALL[i][0]}px;top:${SMALL[i][1]}px;--t:${(2.4 + i * .12).toFixed(2)}s;--i:${i}"><div>${esc(g)}</div></div>`).join('')}
<div class="ports">${STATS.map(([n, l], i) => `<div class="pt" style="--t:${(2.9 + i * .15).toFixed(2)}s">${cu(n, 3.1 + i * .15)}<span>${l}</span></div>`).join('')}</div>
<div class="dv"><i><img src="img/ninja-luot.webp" alt=""><b class="cl"></b><b class="hm"></b>${range(5, (i) => `<b class="ai" style="--s:${16 + i * 5}px;--x:${-30 - i * 20}px;--t:-${(i * .2).toFixed(1)}s"></b>`)}</i></div>
${cta(3.6)}
`;
