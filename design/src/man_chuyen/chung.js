// Mảnh dùng chung cho 10 phương án CHUYỂN CẢNH CÓ APP (người dùng yêu cầu 07/12/2026: mỗi lần chuyển màn hiện app Migii TOEIC "spam người dùng
// một cách dịu dàng nhất", khuyên tải app; 5 bản mỗi bộ giao diện). Mỗi bản (t1…t5 = Bầu trời, b1…b5 = Đại dương) trả về
// { name, note, total, swap, css, html }: html chèn vào trong lớp chuyển cảnh .skintr của bộ giao diện (skins/*.js), css phủ thêm (kéo dài nhịp,
// thêm khối app). total / swap tính bằng giây: hết hiệu ứng / lúc đã che kín (đổi màn).
// Chữ trên khối app chỉ dùng câu đã có trên màn live hoặc trong CLAUDE.md ("phần miễn phí là Part 1, 2, 5"). Chưa có mã QR (link tải còn chờ Marketing).
const { rnd, range, esc } = require('../man_cho/chung');

const ICON = 'img/appicon.png';
const NAME = 'Migii TOEIC';
const TAG = 'Luyện thi TOEIC trên điện thoại';
const BADGES = '<div class="ap-bd"><img src="img/appstore.svg" alt="App Store"><img src="img/googleplay.svg" alt="Google Play"></div>';
const PLANE = (a = '#fff', b = '#d6e9fb', c = '#b5d5f5') => `<svg viewBox="0 0 64 48"><path d="M2 22L62 2 40 46 28 30z" fill="${a}"/><path d="M28 30L62 2 22 26z" fill="${b}"/><path d="M28 30l-2 14 8-8z" fill="${c}"/></svg>`;
// Kéo dài chuyển cảnh mây (Bầu trời) cho app kịp đọc: T = tổng giây, out = giây mây bắt đầu tản
const TROI_LONG = (T, out) => `
.skintr.go .sb-veil{animation-duration:${T}s}
.skintr.go .sb-tc{animation:sbTcIn .72s cubic-bezier(.15,.85,.3,1) var(--d) both,sbTcOut .78s cubic-bezier(.6,0,.85,.35) calc(${out}s + var(--o)) forwards}
.skintr.go .sb-tn{animation-duration:${T}s}`;
// Kéo dài chuyển cảnh bong bóng (Đại dương): khối nước sủi bọt dâng lên, đứng lại che kín một lúc rồi mới trôi qua
const BIEN_LONG = (T) => `
.skintr.go .sb-surge{animation:bxSurge ${(T - .3).toFixed(2)}s linear .3s both,sbChurn 1.2s linear infinite}
@keyframes bxSurge{0%{transform:translateY(1920px)}28%{transform:translateY(-760px)}72%{transform:translateY(-1720px)}100%{transform:translateY(-4500px)}}
.skintr.go .sb-dv{animation-duration:${T}s}`;
// Thẻ chữ cạnh biểu tượng app (mỗi bản tự tô)
const LINE = (extra = '') => `<div class="ap-tx"><b>${NAME}</b><span>${TAG}</span>${extra}</div>`;

module.exports = { ICON, NAME, TAG, BADGES, PLANE, TROI_LONG, BIEN_LONG, LINE, rnd, range, esc };
