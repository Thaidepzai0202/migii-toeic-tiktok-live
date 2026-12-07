// Mảnh dùng chung cho 10 phương án MÀN CẢM ƠN cuối phiên (#outro), 5 bản mỗi bộ giao diện (người dùng yêu cầu 07/12/2026).
// Mỗi phương án (t1…t5 = Bầu trời, b1…b5 = Đại dương) trả về { name, note, css, html }; trang so sánh (man_ket_10.js) đặt mỗi bản trong
// một khung riêng có nền động của bộ giao diện (skins/troi.js, skins/bien.js), nên CSS của bản nào không lẫn sang bản khác.
// Ảnh: đường dẫn tương đối tới public/ (khung có <base href="../../public/">); ảnh Ninja trong app ở design/out/linh-vat (ngoài git).
const fs = require('fs');
const path = require('path');
const { rnd, range, esc, chars } = require('../man_cho/chung');

const ROOT = path.join(__dirname, '..', '..', '..');
// Dữ liệu mẫu = đúng những gì màn cảm ơn đang có: 3 người điểm cao nhất hôm nay, người tặng quà, số câu / người chơi / lượt đúng, giờ hẹn phiên sau.
const D = {
  top: [{ name: 'Minh Tuấn', score: 30 }, { name: 'Lan Anh', score: 20 }, { name: 'Thu Hà', score: 14 }],
  gifters: ['Minh Tuấn', 'Lan Anh', 'Thu Hà', 'Hoàng Nam', 'Thảo My', 'Gia Bảo'],
  stats: { rounds: 64, players: 238, correct: 1120 },
  next: '20h tối mai',
};
const LV = (f) => `../design/out/linh-vat/${f}`; // ảnh Ninja của app (vẫy tay ic_ninja_1, nhảy img_character_top_3, cúp img_character_top_1, cuộn giấy ic_score_90_character…)
const num = (n) => n.toLocaleString('vi-VN');
// Số đếm từ 0 lên (script COUNT trong khung chạy): data-t = giây bắt đầu đếm
const cu = (n, t = 1.2) => `<b class="cu" data-n="${n}" data-t="${t}">0</b>`;
const initial = (n) => esc([...n][0].toUpperCase());
const site = () => `<div class="site"><img src="img/appicon.png" alt=""><div class="nm"><b>Migii TOEIC</b><span>Luyện thi TOEIC trên điện thoại</span></div><div class="live"><i></i>LIVE</div></div>`;
const CTA1 = 'Ôn lại các từ hôm nay trong app <b>Migii TOEIC</b>';
const CTA2 = 'Follow kênh để không lỡ phiên sau';

const FONT = `@font-face{font-family:'Migii Serif';src:url(data:font/ttf;base64,${fs.readFileSync(path.join(ROOT, 'public', 'fonts', 'MigiiSerif-Bold.ttf')).toString('base64')}) format('truetype');font-weight:700}`;
const BASE = `
*{box-sizing:border-box;margin:0;padding:0}
html,body{margin:0;overflow:hidden;background:transparent}
.f{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:"Avenir Next","Be Vietnam Pro",-apple-system,"Segoe UI",sans-serif;color:#10201e;font-weight:500;line-height:1.25}
.f i,.f u,.f em{font-style:normal;text-decoration:none}.f b{font-weight:700}
.site{position:absolute;left:56px;right:56px;top:146px;height:106px;background:#fff;border-radius:60px;display:flex;align-items:center;gap:20px;padding:0 26px;z-index:30}
.site img{width:74px;height:74px;border-radius:18px}
.site .nm b{display:block;font-size:36px;line-height:1.1}.site .nm span{font-size:24px;color:#3b524e}
.site .live{margin-left:auto;font-size:24px;font-weight:700;border-radius:40px;padding:8px 20px;display:flex;gap:10px;align-items:center}
.site .live i{display:block;width:16px;height:16px;border-radius:50%;background:#e5484d;animation:kLive 1.2s ease-in-out infinite}
@keyframes kLive{50%{opacity:.25;transform:scale(.7)}}
.cu{font-variant-numeric:tabular-nums}
/* hiện lần lượt: --t = giây bắt đầu */
.in{animation:kIn .8s cubic-bezier(.2,.9,.3,1.15) var(--t,0s) both}
@keyframes kIn{from{opacity:0;transform:translateY(46px) scale(.96)}to{opacity:1;transform:none}}
.pop{animation:kPop .6s cubic-bezier(.3,1.7,.5,1) var(--t,0s) both}
@keyframes kPop{from{opacity:0;transform:scale(.3)}to{opacity:1;transform:none}}
`;
// Đếm số từ 0 lên, chạy một lần lúc khung mở
const COUNT = `document.querySelectorAll('.cu').forEach((el) => { const n = +el.dataset.n, t0 = performance.now() + (+el.dataset.t || 0) * 1000, d = 1400;
  (function f(now) { const k = Math.min(1, Math.max(0, (now - t0) / d)), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(n * e).toLocaleString('vi-VN'); if (k < 1) requestAnimationFrame(f); })(performance.now()); });`;

const STATS = [[D.stats.rounds, 'câu đã chơi'], [D.stats.players, 'người chơi'], [D.stats.correct, 'lượt trả lời đúng']];
// Thẻ cuối: hẹn gặp lại + mời ôn từ trong app + follow kênh (mỗi bản tự tô .cta)
const cta = (t, extra = '') => `<div class="cta in" style="--t:${t}s"><img src="img/appicon.png" alt=""><div class="tx"><div class="t1">Hẹn gặp lại: <b>${D.next}</b></div><div class="t2">${CTA1} · ${CTA2}</div></div>${extra}</div>`;
// Tên người tặng quà, bật ra lần lượt từ giây t
const chips = (t, cls = 'pop') => D.gifters.map((g, i) => `<span class="${cls}" style="--t:${(t + i * .12).toFixed(2)}s;--i:${i}">${esc(g)}</span>`).join('');
const PLANE = (a = '#fff', b = '#d6e9fb', c = '#b5d5f5') => `<svg viewBox="0 0 64 48"><path d="M2 22L62 2 40 46 28 30z" fill="${a}"/><path d="M28 30L62 2 22 26z" fill="${b}"/><path d="M28 30l-2 14 8-8z" fill="${c}"/></svg>`;
const MEDAL = ['radial-gradient(circle at 35% 30%,#fff6c8,#f1c232 55%,#b8860b)', 'radial-gradient(circle at 35% 30%,#fff,#cfd8de 55%,#8a9ba8)', 'radial-gradient(circle at 35% 30%,#ffe6d0,#e5a877 55%,#a8693a)'];
module.exports = { ROOT, D, LV, num, cu, initial, site, CTA1, CTA2, FONT, BASE, COUNT, STATS, cta, chips, PLANE, MEDAL, rnd, range, esc, chars };
