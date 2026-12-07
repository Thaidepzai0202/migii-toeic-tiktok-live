# Màn live Migii TOEIC cho Figma

HTML tĩnh dựng lại màn live theo Design System của app (`../migii_design_system/docs/design/`), để import vào Figma bằng
plugin html.to.design (cách team đã làm ở nhánh `feature/MigiiToeic-KB-19573-redesign-onboarding-v2` của `migii_toeic_ios`).
Đây là bản thiết kế để chỉnh trong Figma, **chưa thay `public/index.html`** (màn live đang chạy).

## Màn đang chạy của mọi game (`xuat_man_that.js`)

Bản vẽ tay bên dưới chỉ có 13 khung của game gốc. Muốn có đủ mọi dạng bài đúng như đang lên sóng (các game kênh 300–900,
hiệu ứng 3 giây cuối, màn chung), dùng `xuat_man_that.js`. Script chạy từng game với khán giả ảo (server riêng ở cổng 18950+,
không đụng gateway hay server live), chụp DOM và CSS thật của `public/index.html` ở các lúc đang chơi, công bố đáp án…,
rồi nhúng ảnh và font Migii Serif vào file:

```sh
npm run design:figma                                # tất cả, khoảng 5 phút; cần Google Chrome
node design/src/xuat_man_that.js --only word,hunt   # vài game
```

Ghi ra `design/out/migii-live-man-that.html` (mọi khung trên một bảng vẽ, nhóm theo kênh) và `design/out/man-that/`
(mỗi khung một file 1080 × 1920). Chữ dùng Be Vietnam Pro (Google Fonts, Figma có sẵn). Tên người chơi là tên ảo của `sim.js`.
Chip góc phải đổi thành "● LIVE" như trên sóng thật. Thêm game hay đổi kênh thì sửa bảng `GROUPS` trong script (chép từ `gateway.js`).

## Phương án màn vinh danh (`vinh_danh_mau.js`)

`node design/src/vinh_danh_mau.js` vẽ 4 phương án màn vinh danh (bục 3 bậc, quán quân + Ninja, bảng xếp hạng, thẻ chúc mừng)
theo ngôn ngữ màn chuẩn bị đã duyệt (Figma 46:12, thẻ tải app 46:119), ra `design/out/vinh-danh-phuong-an.html` và
`design/out/vinh-danh-phuong-an/<a–d>.html`. Màn vinh danh đang chạy: `node design/src/xuat_man_that.js --only vinh-danh --file man-vinh-danh`
(script chơi ~40 giây rồi gửi lệnh kết thúc game để vào màn vinh danh).

## Dựng lại file

Chạy từ thư mục gốc repo:

```sh
python3 -I design/src/build.py                 # bản sáng (mặc định)
python3 -I design/src/build.py --theme dark    # bản tối
```

Ghi ra `design/out/` (nằm ngoài git vì file có nhúng font SVN-Avo, giấy phép chưa xác nhận):

- `migii-live-figma-sang.html`: cả 13 khung trên một bảng vẽ rộng 4800 px.
- `frames-sang/NN-<tên>.html`: mỗi khung một file rộng 1080 px, dùng khi import từng khung.

Font lấy từ `../migii_toeic_ios/Migii Toeic/viewmodel/source/font/` (đổi bằng `--fonts <thư mục>`).
Ảnh Ninja và icon app lấy từ `public/img/`. Mã QR là mẫu trỏ `https://example.com` (`design/src/qr-mau.svg`), thay bằng link thật.

## Sửa giao diện

- `styles.css`: kiểu dáng. Mọi số viết bằng dp, build đổi 1 dp = 3 px (khung 360 × 640 dp = 1080 × 1920 px).
- `build.py`: token màu cho cả hai theme (chép từ `design-tokens.json`), icon, và nội dung từng khung.
- Thêm `--preview <thư mục>` để ghi bản có script đo tràn nội dung: khung nào có `over1600` > 0 là đang lấn vào vùng TikTok che.

## Luật đã áp

Không đổ bóng, không viền (trừ viền ô màu trong bảng token). 3 lớp nền background, surface, surfaceInner. Mỗi màn tối đa
một điểm cam (accent). Chữ chỉ có 2 độ đậm 400 và 700, Migii Serif chỉ cho cấp `title`. Nội dung chính nằm trong y 150–1600 px.

## Lệch so với Design System (có chủ ý, cần designer duyệt)

- Thanh đồng hồ cao 8 dp (DS: 4 dp) vì video live bị nén mạnh.
- Câu miễn trừ ETS cỡ 12 dp (mức nhỏ nhất của DS) để vừa 2 dòng; bản cũ chỉ ~6 dp.
- Vệt sáng `glow` nâng tâm lên 90% chiều cao khung (DS: đáy màn) vì đáy khung live bị TikTok che.
- Khung "Câu trả lời" của bản cũ gộp vào bảng điểm top 3.
- Không có khung So găng 2 đội: thiết kế chỉ gồm chơi lớp bình thường (người chơi chung một lớp, không chia đội).
- Icon nét dạng tạm, chưa phải bộ Phosphor của DS (app iOS/Android hiện cũng chưa thống nhất bộ icon, xem `assets/icons/README.md` của design system).

## Font

SVN-Avo không có ký tự phiên âm IPA, ®, dấu `·`, `–`, `→`, `✓`. Phiên âm dùng font hệ thống; các dấu phân cách đã thay bằng hình vẽ.
Tên nội bộ trong file font SVN-Avo là "UTM Aptima": Figma cần cài font này (và Migii Serif) thì chữ mới đúng.

## 10 phương án màn vinh danh (`vinh_danh_10.js`)

`node design/src/vinh_danh_10.js` ghi `design/out/vinh-danh-10.html` (cả 10 khung thu nhỏ, bấm để xem cỡ lớn) và `design/out/vinh-danh-10/<số>.html`.
Người dùng chọn bản nào thì port bản đó vào `#podiumScr` (`public/index.html` + `public/theme-light.css`).

## Ba thẻ bài: 5 biến thể (`vinh_danh_the_bai.js`)

Người dùng chọn phương án 7 (ba thẻ bài) ngày 13/11/2026. `node design/src/vinh_danh_the_bai.js` ghi `design/out/vinh-danh-the-bai.html` và 5 file cỡ lớn; dùng chung mảnh ghép của `vinh_danh_10.js`.

**Đã chốt (13/11/2026):** người dùng chọn bản 2 "Thẻ sưu tầm ánh kim", tự chỉnh trên canvas Claude Design rồi cho đưa vào game.
Màn đang chạy: `renderPodium()` trong `public/index.html`, kiểu dáng và hiệu ứng xuất hiện ở cuối `public/theme-light.css` (khối "Màn vinh danh: ba thẻ bài ánh kim").
Khác bản vẽ: bỏ nhãn "Kết thúc <game>", chữ "Vinh danh" kim loại (Playfair Display, tải từ Google Fonts), nội dung giữ trong y 262–1590 thay vì kéo xuống 1756 như trên canvas.

## 10 phương án màn chờ (`man_cho_10.js`)

Người dùng xin 10 bản màn chờ trước khi vào game (`#breakScr`), nhiều hiệu ứng động, gom vào một file để chọn (04/12/2026).
`node design/src/man_cho_10.js` ghi **một file** `design/out/man-cho-10.html` (ảnh và font nhúng sẵn): 10 khung thu nhỏ chạy hiệu ứng thật,
bấm vào khung để xem cỡ lớn, đồng hồ mẫu tự đếm 20 → 0 rồi lặp. Thêm số bản sau lệnh (`… man_cho_10.js 3 7`) để chỉ dựng vài bản lúc sửa.

- Mỗi bản một file `man_cho/vNN.js` trả về `{ name, note, css, html }`; CSS của bản nào bắt đầu bằng `#vN` để không lẫn sang bản khác.
- `man_cho/chung.js`: ảnh, dữ liệu mẫu (game Word), các khối thông tin dùng chung (thanh tên kênh, luật, bảng vàng, thẻ tải app, số đếm).
  Tên class của các khối này (`rk`, `nm`, `pt`, `g`, `r`, `ic`, `cd`, `ring`, `tick`…) đừng dùng lại cho hình trang trí trong từng bản.
- Trang xem đặt trên khung: `--p` (0 → 1), `--n` (giây còn lại), class `urgent` (5 giây cuối), `go` (hết giờ), `beat` (mỗi giây); số nào đổi thì có class `chg`.
- Chưa chốt bản nào. Chốt xong thì port vào `renderBreak()` (`public/index.html`) + `public/theme-light.css`; lúc port phải lo tên game dài
  (mẫu chỉ có "Word") và game nhiều dòng luật hơn (Săn từ 7 dòng).

## Bầu trời hay Đại dương: 2 phong cách, có cả màn chơi (`man_cho_2.js`)

Từ 10 bản màn chờ, người dùng giữ lại **Bầu trời** và **Đại dương** (04/12/2026) và muốn so sánh trực tiếp, kèm màn chơi của từng game.
Góp ý đã làm theo: Bầu trời chỉ màu xanh, bỏ mặt trời, thêm tượng Nữ thần Tự do mờ, nhỏ ở nền; Đại dương ưu tiên hiệu ứng giọt nước.

```bash
node design/src/man_cho/chup.js     # chụp DOM màn chơi thật của 13 game kênh dưới 450 → design/out/man-choi/ (cổng thử 8793, mất vài phút)
node design/src/man_cho_2.js        # → design/out/man-cho-2.html
```

- Màn chơi không vẽ tay: `chup.js` lấy DOM thật lúc đang hỏi, `man_cho_2.js` khoác phong cách lên bằng (1) đổi bảng màu (`map`, `rgb`),
  (2) lớp nền động `.skinbg` chèn vào đầu `#stage`, (3) vài luật CSS phủ (`css`). Mỗi phong cách một file: `man_cho/s-troi.js`, `man_cho/s-bien.js`
  (`cho` = màn chờ vẽ mẫu, `bg` + `bgCss` = nền dùng chung cho màn chờ và màn chơi). Class của lớp nền có tiền tố `sb-` để không đụng CSS của game.
- Ảnh của game giữ đường dẫn tương đối tới `public/` (thẻ `<base>`), nên `man-cho-2.html` phải nằm trong `design/out/` của repo, không gửi rời được.
- `man_cho/tuong-tu-do.svg`: Wikimedia Commons "Silhouette of the Statue of Liberty in New York.svg", giấy phép CC0, đã lược còn 5 path.
- **Đã chốt 04/12/2026: dùng cả hai, mỗi bản một kênh.** Giao diện nằm ở `skins/troi.js`, `skins/bien.js` (game thật đọc qua `skin.js`, bật bằng
  `--skin`); `man_cho/s-troi.js`, `s-bien.js` chỉ còn thêm màn chờ vẽ mẫu (`cho`) cho trang so sánh. Màn chờ, vinh danh, màn kết của game thật
  cũng đã có trong `skins/` (phần `MÀN CHỜ, VINH DANH, MÀN KẾT`).
- **Màn về đích** (`#stage.fire`, người dùng gợi ý 04/12/2026): `node design/src/man_cho/chup.js --fire` chụp màn đỏ thật của 13 game
  (lượt 2 câu rồi bấm `next` tới câu cuối; Thêm bớt 1 chữ cần lượt 4 câu) → `<id>-fire.json`, hiện ở phần "Màn về đích" của trang (`#ve-dich`).
  Bầu trời → giông bão: lớp `.sb-f` (mưa, gió, chớp, sét) + lớp phủ trước `.skinfg`, bảng màu lửa của game đổi sang xanh điện bằng `fireRgb`
  (chỉ áp lên các luật có `.fire`, `#embers`, `#boost`; vàng giữ làm màu sét). Đại dương → dung nham: giữ giao diện lửa sẵn có của game,
  nền thành đáy biển nứt dung nham (hồ dung nham, núi lửa ngầm, giọt nước hoá giọt dung nham).

## 10 phương án màn cảm ơn cuối phiên (`man_ket_10.js`, 07/12/2026)

Người dùng muốn đổi màn cảm ơn cuối phiên (`#outro`), xin 5 bản cho mỗi bộ giao diện để chọn.

```bash
node design/src/man_ket_10.js        # → design/out/man-ket-10.html
```

- `man_ket/t1…t5.js` = Bầu trời (khinh khí cầu, chữ viết bằng khói, sân bay, thư cảm ơn, đêm sao), `man_ket/b1…b5.js` = Đại dương
  (thư trong chai, rương báu, cá voi, bong bóng tên, tàu ngầm). Mỗi bản một khung riêng (iframe) có nền động thật của bộ giao diện (`skins/`).
- Ô "Hiện tại" là ảnh chụp game thật: `design/out/man-ket/hien-tai-<troi|bien>.png` (chụp lại khi màn đang dùng đổi).
- Ảnh Ninja lấy từ `design/out/linh-vat/` (ảnh của app, ngoài git): bản nào được chốt thì chép ảnh đó vào `public/img/` khi port.
  Bản 2 và 4 của Bầu trời dùng font viết tay Dancing Script (Google Fonts), game chưa tải font này.
- **Đã chốt 07/12/2026:** Bầu trời bản 2 (Chữ viết bằng khói), Đại dương bản 2 (Rương báu) với hạng 1 2 3 đổi thành vỏ sò. Bản chạy thật nằm ở
  `skins/troi.js`, `skins/bien.js` (`outroCss`, `outroHtml`); `man_ket/t2.js`, `b2.js` chỉ còn là bản vẽ mẫu (b2 vẫn là đồng xu).

## 10 phương án chuyển cảnh có app (`man_chuyen_10.js`, 07/12/2026)

Người dùng muốn mỗi lần chuyển màn hiện app Migii TOEIC để mời tải "một cách dịu dàng nhất", xin 5 bản mỗi bộ giao diện.

```bash
node design/src/man_chuyen/chup.js     # chụp nền: màn chờ + màn hỏi thật của từng bộ → design/out/man-chuyen/*.png
node design/src/man_chuyen_10.js       # → design/out/man-chuyen-10.html
```

- `man_chuyen/t1…t5.js` (Bầu trời), `b1…b5.js` (Đại dương): `{ name, note, total, swap, css, html }`; html chèn vào lớp `.skintr` của bộ giao diện
  (`skins/*.js` `trHtml`), css kéo dài nhịp (`TROI_LONG`, `BIEN_LONG` trong `man_chuyen/chung.js`) và thêm khối app.
- Các bản dài hơn chuyển cảnh đang dùng khoảng 1–1,3 giây (che kín ~1,8 giây thay vì ~0,7) để kịp đọc tên app. Khi port: sửa `exports.tr` trong
  `skins/` theo `total`/`swap` của bản được chọn, và cân nhắc cho đồng hồ câu đầu lượt đứng thêm chừng đó.
- Chữ chỉ dùng câu đã có trên màn live hoặc trong CLAUDE.md ("Luyện miễn phí Part 1, 2, 5"). Chưa có mã QR (link tải chờ Marketing).
- **Đã chốt 07/12/2026:** Bầu trời bản 1 (Phi cơ kéo băng rôn), Đại dương bản 4 (Rương báu mở ra app); đã đưa vào `skins/` (trCss, trHtml, exports.tr).
