// Mảnh dùng chung cho 10 phương án màn chờ (design/src/man_cho_10.js): ảnh, dữ liệu mẫu, các khối thông tin, CSS nền.
// Mỗi phương án (v01.js … v10.js) trả về { name, note, css, html }; CSS của phương án nào phải bắt đầu bằng "#vN " để không lẫn sang bản khác.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..', '..');
const PUB = path.join(ROOT, 'public');
const LV = path.join(ROOT, 'design', 'out', 'linh-vat'); // ảnh Ninja chép từ asset app (ngoài git); thiếu thì dùng ảnh trong public/img
const b64 = (f, mime = 'image/png') => `data:${mime};base64,${fs.readFileSync(f).toString('base64')}`;
const lv = (name, fallback) => b64(fs.existsSync(path.join(LV, name)) ? path.join(LV, name) : path.join(PUB, 'img', fallback));
const IMG = {
  app: b64(path.join(PUB, 'img/appicon.png')),
  hero: b64(path.join(PUB, 'img/ninja-hero.png')),            // Ninja cầm kiếm, cả người
  head: b64(path.join(PUB, 'img/ninja.png')),                 // đầu Ninja nháy mắt
  wave: lv('ic_ninja_1.png', 'ninja.png'),                    // đầu Ninja vẫy tay
  listen: lv('ic_character_listen.png', 'ninja.png'),         // đầu Ninja đeo tai nghe
  exam: lv('img_character_exam_2.png', 'ninja-hero.png'),     // Ninja đứng ôm cuộn giấy
  dance: lv('img_character_top_3.png', 'ninja-hero.png'),     // Ninja nhảy mừng
  cup: lv('img_character_top_1.png', 'ninja-hero.png'),       // Ninja nâng cúp
  may1: b64(path.join(PUB, 'img/nen/may-1.png')),
  may2: b64(path.join(PUB, 'img/nen/may-2.png')),
  may3: b64(path.join(PUB, 'img/nen/may-3.png')),
};
const FONT_SERIF = b64(path.join(PUB, 'fonts/MigiiSerif-Bold.ttf'), 'font/ttf');

// Dữ liệu mẫu = đúng những gì màn chờ đang có: tên game sắp chơi, đếm ngược, luật, bảng vàng hôm nay, dãy game của kênh, thẻ tải app.
const D = {
  luot: 1, giay: 20,
  game: { name: 'Word', sub: 'Đua phi cơ từ vựng', kind: 'Giờ học' },
  rules: [
    { ic: 'clock', html: '<b>20 câu</b> · mỗi câu <b>10 giây</b>' },
    { ic: 'plane', html: 'Mỗi người một <b>phi cơ</b> · gõ <b>A, B, C</b> hoặc <b>D</b>, đúng thì <b>tăng tốc</b>' },
    { ic: 'bolt', html: 'Đúng nhanh nhất <b>+10 km/h</b> · rồi <b>+5</b>, <b>+3</b> · còn lại <b>+1</b>' },
    { ic: 'alert', html: 'Sai hoặc bỏ câu: <b>hỏng động cơ</b> · câu cuối <b>về đích</b>' },
    { ic: 'cup', html: '<b>Top 3</b> người điểm cao nhất sẽ được vinh danh' },
  ],
  top: [{ name: 'Kim Chi', score: 146 }, { name: 'Bảo Ngân', score: 138 }, { name: 'Đức Anh', score: 121 }, { name: 'Thu Trang', score: 97 }, { name: 'Minh Tuấn', score: 85 }],
  lineup: ['Word', 'Đoán emoji', 'Chia động từ', 'Ghép chữ', 'Start or End', 'Đoán quốc kỳ', 'Tìm bất quy tắc', 'Bricky', 'Hái từ', 'Nghe – nghĩa', 'Thêm bớt 1 chữ', 'Săn từ', 'Thế chữ'],
};

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const rnd = (i, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); }; // giả ngẫu nhiên: lần nào dựng cũng ra cùng hình
const range = (n, fn) => [...Array(n)].map((_, i) => fn(i)).join('');
const px = (v) => `${Math.round(v)}px`;

const ICON = {
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  plane: '<path d="M3 11.5l18-7.5-6.5 17-3-7.5z"/><path d="M11.5 13.5L21 4"/>',
  bolt: '<path d="M13.5 2.5L5 13.5h6.5L10.5 21.5 19 10.5h-6.5z"/>',
  alert: '<path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.2v.3"/>',
  cup: '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 5.5H4.2c0 3 1.2 4.6 3.3 5M17 5.5h2.8c0 3-1.2 4.6-3.3 5M12 14v4M8.5 20.5h7"/>',
  chat: '<path d="M4 5.5h16v11H10l-4.5 3.5v-3.5H4z"/>',
  star: '<path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3 6.3 20.3l1.1-6.3L2.8 9.5l6.4-.9z"/>',
};
const icon = (k, fill = 'none') => `<svg viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${ICON[k]}</svg>`;

// ---------- các khối thông tin (mỗi phương án tự đặt vị trí và tô màu)
const site = () => `<div class="site"><i class="mi appic"></i><div class="nm"><b>Migii TOEIC</b><span>Luyện thi TOEIC trên điện thoại</span></div><div class="live"><i></i>LIVE</div></div>`;
const rules = (n = D.rules.length) => `<div class="rules">${D.rules.slice(0, n).map((r, i) => `<div class="r" style="--i:${i}"><i class="ic">${icon(r.ic)}</i><span>${r.html}</span></div>`).join('')}</div>`;
const gold = (n = 3, title = 'Bảng vàng hôm nay') => `<div class="goldw"><div class="gt">${title}</div><div class="gold">${D.top.slice(0, n).map((p, i) => `<div class="g g${i + 1}" style="--i:${i}"><span class="rk">${i + 1}</span><span class="nm">${esc(p.name)}</span><span class="pt">${p.score}</span></div>`).join('')}</div></div>`;
const app = () => `<div class="app"><i class="mi appic"></i><div class="tx"><div class="t1">Ôn lại từ vừa chơi trong app</div><div class="t2"><b>Migii TOEIC</b>: Luyện thi TOEIC trên điện thoại</div></div></div>`;
// Số đếm ngược: trang xem tự chạy 20 → 1 rồi lặp. pad = 2 thì luôn 2 chữ số ("09"); go = chữ hiện lúc hết giờ.
const cd = (o = {}) => `<b class="cd ${o.cls || ''}" data-cd${o.pad ? ` data-pad="${o.pad}"` : ''}${o.go ? ` data-go="${esc(o.go)}"` : ''}>${D.giay}</b>`;
// Vòng tiến độ SVG: nét chạy hết một vòng theo --p (0 → 1) mà trang xem đặt trên khung.
const ring = (size, w, cls = '') => { const r = (size - w) / 2, len = 2 * Math.PI * r; return `<svg class="ring ${cls}" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle class="rb" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke-width="${w}"/><circle class="rp" cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${len.toFixed(1)}" style="stroke-dashoffset:calc(${len.toFixed(1)}px * var(--p,0))" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`; };
// Chữ tách từng ký tự để cho nhấp nhô / lật lần lượt (--i = thứ tự).
const chars = (t, cls = 'ch') => [...t].map((c, i) => `<span class="${cls}" style="--i:${i}">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('');
// Dải game của kênh chạy ngang (lặp 2 lần cho liền mạch).
const ticker = (sep = '•') => { const one = D.lineup.map((g, i) => `<span class="${i ? '' : 'now'}">${esc(g)}</span><i>${sep}</i>`).join(''); return `<div class="tick"><div class="tk">${one}${one}</div></div>`; };

const BASE = `
@font-face{font-family:'Migii Serif';src:url(${FONT_SERIF}) format('truetype');font-weight:700}
.f{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:"Avenir Next","Be Vietnam Pro",-apple-system,"Segoe UI",sans-serif;color:#10201e;font-weight:500;line-height:1.25;--teal:#48bcaa;--ink:#1c7a6c;--deep:#0f4f46;--orange:#f7a033;--yellow:#ffc93c;--red:#e5484d}
.f,.f *,.f *::before,.f *::after{box-sizing:border-box;margin:0;padding:0}
.f b{font-weight:700}.f i{font-style:normal}
.f.off,.f.off *,.f.off *::before,.f.off *::after{animation-play-state:paused!important}
.mi{display:block;background:center/contain no-repeat;flex:none}
.mi.appic{background-image:url(${IMG.app})}.mi.hero{background-image:url(${IMG.hero})}.mi.head{background-image:url(${IMG.head})}.mi.wave{background-image:url(${IMG.wave})}.mi.listen{background-image:url(${IMG.listen})}
.mi.exam{background-image:url(${IMG.exam})}.mi.dance{background-image:url(${IMG.dance})}.mi.cup{background-image:url(${IMG.cup})}.mi.may1{background-image:url(${IMG.may1})}.mi.may2{background-image:url(${IMG.may2})}.mi.may3{background-image:url(${IMG.may3})}
.site{position:absolute;left:56px;right:56px;top:146px;height:106px;background:#fff;border-radius:60px;display:flex;align-items:center;gap:20px;padding:0 26px;z-index:30}
.site .mi{width:74px;height:74px;border-radius:18px}
.site .nm b{display:block;font-size:36px;color:#1c7a6c;line-height:1.1}.site .nm span{font-size:24px;color:#3b524e}
.site .live{margin-left:auto;font-size:24px;font-weight:700;color:#1c7a6c;background:#e3f4f0;border-radius:40px;padding:8px 20px;display:flex;gap:10px;align-items:center}
.site .live i{width:16px;height:16px;border-radius:50%;background:#e5484d;animation:mcLive 1.2s ease-in-out infinite}
@keyframes mcLive{50%{opacity:.25;transform:scale(.7)}}
.rules{position:absolute;left:56px;right:56px;display:flex;flex-direction:column;gap:16px;padding:32px 36px;border-radius:36px;z-index:10}
.rules .r{display:flex;gap:20px;align-items:center;font-size:30px;line-height:1.3}
.rules .ic{flex:none;width:52px;height:52px;display:grid;place-items:center;border-radius:16px}
.rules svg{width:32px;height:32px}
.goldw{position:absolute;left:56px;right:56px;z-index:10}
.goldw .gt{font-size:24px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin:0 0 10px 8px}
.gold{display:flex;gap:14px}
.gold .g{flex:1;min-width:0;display:flex;align-items:center;gap:12px;padding:14px 18px;border-radius:26px;font-size:27px}
.gold .rk{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:24px}
.gold .nm{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600}
.gold .pt{font-weight:700;font-variant-numeric:tabular-nums}
.app{position:absolute;left:56px;right:56px;bottom:320px;height:124px;border-radius:36px;display:flex;align-items:center;gap:22px;padding:0 30px;z-index:10}
.app .mi{width:84px;height:84px;border-radius:22px}
.app .t1{font-size:26px}.app .t2{font-size:30px}
.cd{font-variant-numeric:tabular-nums;display:inline-block}
.ring{display:block}
.tick{position:absolute;left:0;right:0;overflow:hidden;white-space:nowrap;z-index:10}
.tick .tk{display:inline-flex;align-items:center;animation:mcTick 38s linear infinite}
.tick span{font-size:28px;font-weight:600;padding:0 6px}.tick i{padding:0 18px;opacity:.5}
@keyframes mcTick{to{transform:translateX(-50%)}}
`;

module.exports = { ROOT, IMG, D, esc, rnd, range, px, icon, site, rules, gold, app, cd, ring, chars, ticker, BASE };
