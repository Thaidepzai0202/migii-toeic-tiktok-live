// Bầu trời 1 · Khinh khí cầu: ba khinh khí cầu sọc xanh trắng chở Top 3 bay lên (hạng 1 ở giữa, to nhất, có vương miện), Ninja vẫy tay trên mây,
// phi cơ giấy kéo dải "Cảm ơn!" bay ngang, tim bay lên; tên người tặng quà bật ra từng ô, số liệu trên ba đám mây, lời hẹn + mời tải app ở thẻ cuối.
const { D, LV, cu, initial, CTA1, CTA2, range, rnd, esc, chars } = require('./chung');

const BAL = [[1, 405, 572, 270, .9], [2, 96, 636, 220, .55], [3, 764, 636, 220, .35]]; // [hạng, trái, trên, rộng, giây bắt đầu bay lên]
exports.name = 'Khinh khí cầu';
exports.note = 'Ba khinh khí cầu chở Top 3 bay lên (hạng 1 to nhất, có vương miện), Ninja vẫy tay trên mây, phi cơ giấy kéo dải "Cảm ơn!", tim bay lên. Số liệu nằm trên ba đám mây.';
exports.css = `
.ttl{position:absolute;left:0;right:0;top:278px;text-align:center;color:#fff;z-index:8}
.ttl h1{font-family:'Migii Serif',serif;font-size:108px;line-height:1.05;text-shadow:0 6px 0 #1565c0,0 18px 34px rgba(13,60,120,.4)}
.ttl h1 .ch{display:inline-block;animation:kIn .7s cubic-bezier(.2,.9,.3,1.3) calc(.1s + var(--i)*.05s) both,tWave 2.6s ease-in-out calc(1.2s + var(--i)*.12s) infinite}
@keyframes tWave{0%,100%{transform:none}30%{transform:translateY(-16px) rotate(-3deg)}60%{transform:translateY(4px)}}
.ttl h2{font-size:50px;font-weight:800;margin-top:2px;text-shadow:0 4px 0 rgba(21,101,192,.7),0 10px 24px rgba(13,60,120,.35)}
.ttl h2 b{color:#fff8c2}
.ttl p{display:inline-block;margin-top:14px;font-size:28px;font-weight:700;color:#0d3c78;background:rgba(255,255,255,.9);border-radius:40px;padding:8px 28px}
/* Ninja vẫy tay ngồi trên mây */
.nj{position:absolute;left:24px;top:452px;width:220px;height:200px;z-index:9;animation:kIn .8s .4s both,tFloat 3.4s ease-in-out 1.2s infinite}
.nj img{position:absolute;left:30px;top:0;width:160px;height:150px;object-fit:contain;transform-origin:50% 100%;animation:tWaveNj 1.2s ease-in-out infinite alternate}
.nj b{position:absolute;left:0;top:112px;width:220px;height:96px;background:url(img/nen/may-3.png) center/contain no-repeat}
@keyframes tFloat{0%,100%{translate:0 0}50%{translate:0 -14px}}
@keyframes tWaveNj{from{rotate:-6deg}to{rotate:6deg}}
/* khinh khí cầu */
.bl{position:absolute;width:var(--w);z-index:7;animation:tRise 1.6s cubic-bezier(.2,.8,.3,1.05) var(--t) both}
.bl > i{display:block;animation:tBob var(--b) ease-in-out calc(var(--t) + 1.6s) infinite alternate}
@keyframes tRise{from{transform:translateY(1100px)}to{transform:none}}
@keyframes tBob{from{transform:translateY(-10px) rotate(-2deg)}to{transform:translateY(12px) rotate(2deg)}}
.env{display:block;position:relative;width:var(--w);height:calc(var(--w)*1.08);border-radius:50% 50% 50% 50% / 46% 46% 54% 54%;
  background:radial-gradient(60% 50% at 30% 24%,rgba(255,255,255,.6),transparent 70%),repeating-linear-gradient(90deg,#1565c0 0 calc(var(--w)/8),#fff 0 calc(var(--w)/4),#3d9df2 0 calc(var(--w)*3/8),#fff 0 calc(var(--w)/2));
  box-shadow:inset -26px -20px 44px rgba(13,60,120,.38),inset 18px 14px 36px rgba(255,255,255,.45),0 24px 40px rgba(13,60,120,.28)}
.r1 .env{background:radial-gradient(60% 50% at 30% 24%,rgba(255,255,255,.6),transparent 70%),linear-gradient(180deg,transparent 52%,#f1c232 52% 60%,transparent 60%),repeating-linear-gradient(90deg,#1565c0 0 calc(var(--w)/8),#fff 0 calc(var(--w)/4),#3d9df2 0 calc(var(--w)*3/8),#fff 0 calc(var(--w)/2))}
.rk{position:absolute;left:50%;top:38%;width:96px;height:96px;margin:-48px;border-radius:50%;display:grid;place-items:center;font-family:'Migii Serif',serif;font-size:58px;color:#fff;
  background:radial-gradient(circle at 35% 30%,#fff6c8,#f1c232 55%,#b8860b);box-shadow:0 0 0 6px #fff,0 8px 16px rgba(13,60,120,.3);text-shadow:0 3px 0 rgba(122,82,0,.5)}
.r2 .rk{width:80px;height:80px;margin:-40px;font-size:46px;background:radial-gradient(circle at 35% 30%,#fff,#cfd8de 55%,#8a9ba8);text-shadow:0 3px 0 rgba(60,70,80,.5)}
.r3 .rk{width:80px;height:80px;margin:-40px;font-size:46px;background:radial-gradient(circle at 35% 30%,#ffe6d0,#e5a877 55%,#a8693a);text-shadow:0 3px 0 rgba(100,50,10,.5)}
.crown{position:absolute;left:50%;top:-58px;width:104px;height:66px;margin-left:-52px;background:linear-gradient(180deg,#fff3b0,#f1c232 50%,#c9971a);clip-path:polygon(0 100%,0 22%,25% 58%,50% 0,75% 58%,100% 22%,100% 100%);filter:drop-shadow(0 4px 6px rgba(122,82,0,.4));animation:tCrown 1.6s ease-in-out infinite alternate}
@keyframes tCrown{from{transform:rotate(-6deg) translateY(0)}to{transform:rotate(6deg) translateY(-8px)}}
.rope{position:absolute;top:calc(var(--w)*1.06);width:3px;height:46px;background:#0d3c78;transform-origin:50% 0}
.rope.a{left:calc(50% - 30px);transform:rotate(14deg)}.rope.c{left:calc(50% + 27px);transform:rotate(-14deg)}
.bsk{position:absolute;left:calc(50% - 40px);top:calc(var(--w)*1.06 + 42px);width:80px;height:42px;border-radius:8px 8px 16px 16px;background:repeating-linear-gradient(90deg,#0d3c78 0 10px,#1565c0 10px 20px);box-shadow:0 8px 14px rgba(13,60,120,.3)}
.tag{position:absolute;left:50%;top:calc(var(--w)*1.06 + 96px);transform:translateX(-50%);white-space:nowrap;text-align:center;background:#fff;border-radius:22px;padding:8px 22px 10px;box-shadow:0 10px 24px rgba(13,60,120,.22)}
.tag b{display:block;font-size:34px;color:#0d3c78;max-width:300px;overflow:hidden;text-overflow:ellipsis}.tag span{font-size:24px;font-weight:700;color:#1565c0}
.r1 .tag{box-shadow:0 0 0 4px #f1c232,0 10px 24px rgba(13,60,120,.22)}
/* phi cơ giấy kéo dải Cảm ơn */
.tow{position:absolute;left:0;top:520px;z-index:5;display:flex;align-items:center;animation:tTow 13s linear 1s infinite;transform:translateX(-700px)}
@keyframes tTow{from{transform:translateX(-700px)}to{transform:translateX(1200px)}}
.tow u{display:block;font-size:30px;font-weight:800;color:#1565c0;background:#fff;border-radius:8px 30px 30px 8px;padding:6px 26px;box-shadow:0 8px 16px rgba(13,60,120,.2);clip-path:polygon(0 0,100% 0,94% 50%,100% 100%,0 100%,4% 50%)}
.tow i{display:block;width:120px;height:2px;background:rgba(255,255,255,.9)}
.tow svg{width:84px;height:62px;filter:drop-shadow(0 8px 10px rgba(13,60,120,.3))}
/* tim bay lên */
.ht{position:absolute;bottom:-60px;width:var(--s);height:var(--s);background:#fff;clip-path:path('M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z');transform-origin:center;scale:calc(var(--s)/24);opacity:0;animation:tHeart var(--d) linear var(--t) infinite}
.ht{width:24px;height:24px}
@keyframes tHeart{0%{transform:translate(0,0);opacity:0}10%{opacity:.85}100%{transform:translate(var(--x),-1500px);opacity:0}}
/* quà */
.gift{position:absolute;left:56px;right:56px;top:1072px;background:rgba(255,255,255,.93);border-radius:40px;padding:22px 28px 26px;text-align:center;box-shadow:0 0 0 3px #fff,0 18px 40px rgba(13,60,120,.2);z-index:8}
.gift h3{font-size:32px;font-weight:800;color:#0d3c78;margin-bottom:14px}
.gift h3 i{display:inline-block;animation:tBeat 1.1s ease-in-out infinite}
@keyframes tBeat{50%{transform:scale(1.25)}}
.chips{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}
.chips span{font-size:28px;font-weight:700;color:#1565c0;background:#d4e8fd;border-radius:30px;padding:6px 22px}
/* số liệu trên ba đám mây */
.stats{position:absolute;left:40px;right:40px;top:1300px;display:flex;justify-content:space-between;z-index:8}
.cl{position:relative;width:316px;height:124px;text-align:center;padding-top:16px}
.cl::before{content:'';position:absolute;inset:0;background:#fff;border-radius:60px;box-shadow:0 14px 30px rgba(13,60,120,.2)}
.cl::after{content:'';position:absolute;left:60px;top:-34px;width:96px;height:96px;border-radius:50%;background:#fff;box-shadow:96px 14px 0 -10px #fff}
.cl > *{position:relative;z-index:1}
.cl b{display:block;font-size:56px;line-height:1;color:#1565c0}.cl span{font-size:23px;font-weight:700;color:#4b6482}
.cl{animation:kIn .8s cubic-bezier(.2,.9,.3,1.2) var(--t) both,tFloat var(--d) ease-in-out calc(var(--t) + .8s) infinite}
/* thẻ cuối: hẹn gặp lại + mời tải app */
.cta{position:absolute;left:56px;right:56px;top:1446px;height:150px;background:#fff;border-radius:40px;display:flex;align-items:center;gap:24px;padding:0 30px;box-shadow:0 14px 30px rgba(13,60,120,.2);z-index:8}
.cta img{width:96px;height:96px;border-radius:24px;flex:none}
.cta .t1{font-size:38px;font-weight:800;color:#0d3c78}.cta .t1 b{color:#1565c0}
.cta .t2{font-size:24px;color:#4b6482;margin-top:4px}.cta .t2 b{color:#1565c0}
.cta .pl{margin-left:auto;flex:none;width:70px;height:52px;animation:tPl 2.4s ease-in-out infinite}
@keyframes tPl{0%,100%{transform:translate(0,0) rotate(-6deg)}50%{transform:translate(10px,-12px) rotate(6deg)}}
`;
const PLANE = '<svg viewBox="0 0 64 48"><path d="M2 22L62 2 40 46 28 30z" fill="#fff"/><path d="M28 30L62 2 22 26z" fill="#d6e9fb"/><path d="M28 30l-2 14 8-8z" fill="#b5d5f5"/></svg>';
const PLANE_B = '<svg viewBox="0 0 64 48"><path d="M2 22L62 2 40 46 28 30z" fill="#3d9df2"/><path d="M28 30L62 2 22 26z" fill="#1565c0"/><path d="M28 30l-2 14 8-8z" fill="#0d3c78"/></svg>';
exports.html = `
${range(12, (i) => `<i class="ht" style="left:${Math.round(40 + rnd(i, 3) * 1000)}px;scale:${(1 + rnd(i, 5) * 1.6).toFixed(2)};--x:${Math.round(rnd(i, 7) * 200 - 100)}px;--d:${(7 + rnd(i, 9) * 5).toFixed(1)}s;--t:${(1 + rnd(i, 11) * 8).toFixed(1)}s"></i>`)}
<div class="tow"><u>Cảm ơn! ♥</u><i></i>${PLANE}</div>
<div class="ttl"><h1>${chars('Cảm ơn mọi người')}</h1><h2 class="in" style="--t:.7s">đã chơi cùng <b>Migii TOEIC!</b></h2><p class="in" style="--t:1s">Phiên live hôm nay đến đây là hết rồi</p></div>
<div class="nj"><img src="${LV('ic_ninja_1.png')}" alt=""><b></b></div>
${BAL.map(([r, l, t, w, d]) => { const p = D.top[r - 1]; return `<div class="bl r${r}" style="left:${l}px;top:${t}px;--w:${w}px;--t:${d}s;--b:${(2.6 + r * .4).toFixed(1)}s"><i>${r === 1 ? '<i class="crown"></i>' : ''}<i class="env"><b class="rk">${r}</b></i><i class="rope a"></i><i class="rope c"></i><i class="bsk"></i><div class="tag"><b>${esc(p.name)}</b><span>${p.score} điểm</span></div></i></div>`; }).join('')}
<div class="gift in" style="--t:2.2s"><h3><i>💝</i> Cảm ơn những bạn đã tặng quà</h3><div class="chips">${D.gifters.map((g, i) => `<span class="pop" style="--t:${(2.6 + i * .12).toFixed(2)}s">${esc(g)}</span>`).join('')}</div></div>
<div class="stats">${[[D.stats.rounds, 'câu đã chơi'], [D.stats.players, 'người chơi'], [D.stats.correct, 'lượt trả lời đúng']].map(([n, l], i) => `<div class="cl" style="--t:${(2.9 + i * .15).toFixed(2)}s;--d:${(3 + i * .5).toFixed(1)}s">${cu(n, 3.1 + i * .15)}<span>${l}</span></div>`).join('')}</div>
<div class="cta in" style="--t:3.4s"><img src="img/appicon.png" alt=""><div><div class="t1">Hẹn gặp lại: <b>${D.next}</b></div><div class="t2">${CTA1} · ${CTA2}</div></div><i class="pl">${PLANE_B}</i></div>
`;
