#!/usr/bin/env node
// Dựng sẵn bộ đề cho khung ✂️ Thêm bớt 1 chữ (kênh dưới 450) → data/mot-chu.json
//
//   node build_mot_chu.js           dựng lại toàn bộ, GHI ĐÈ file (npm run build:motchu)
//   node build_mot_chu.js --list    in thêm 40 câu thường ngẫu nhiên để soát bằng mắt
//   node build_mot_chu.js --out <file>  ghi ra file khác (vd dựng thử khi server live đang chạy)
//
// Luật (người dùng chốt 19/11/2026): màn hiện một chữ viết sai kèm nghĩa tiếng Việt và lệnh THÊM 1 chữ hoặc BỚT 1 chữ;
// người xem thêm / bớt đúng 1 chữ cái để thành từ có nghĩa rồi gõ cả từ vào bình luận. "Về đích" (các câu cuối lượt) là từ rất dễ nhầm.
//
// questions: câu thường, sinh tự động từ bộ từ của kênh (data/word-300.json + word-400.json, cùng nguồn với khung Word), từ 4–8 chữ cái.
//   add (THÊM): bỏ 1 chữ cái của từ (không bỏ chữ đầu), ưu tiên kiểu sai người học hay mắc: bỏ một chữ của cặp chữ đôi (office → ofice).
//   cut (BỚT): chèn thêm 1 chữ cái (không chèn trước chữ đầu) theo ~27 kiểu viết sai (markeat, mutch, develope, excam, happey, tabele…), chia đều
//   cho các kiểu. Người dùng chê 07/12/2026 bản cũ câu BỚT nào cũng là chữ nhân đôi (buddget) nên chỉ cần tìm cặp chữ giống nhau: kiểu chữ đôi
//   giờ chỉ còn khoảng 1/10 số câu BỚT, đừng để nó (hay bất kỳ kiểu nào) chiếm đa số trở lại. Xem cutCands và CUT_MAX.
//   Điều kiện để mỗi câu chỉ có MỘT đáp án: chữ hiện ra không phải từ có thật (tra dict.js), và trong mọi cách thêm (hoặc bớt)
//   1 chữ cái vào chữ hiện ra chỉ có đúng từ đáp án là từ có trong từ điển.
// red: câu về đích, soạn tay ở RED bên dưới, hai loại:
//   a) cặp từ thật dễ nhầm (desert ↔ dessert, lunch ↔ launch…): chữ hiện ra là từ có thật, `sm` = nghĩa của nó (hiện lúc công bố để so sánh)
//   b) lỗi chính tả hay gặp (adress, untill, wellcome…)
//   Nghĩa trên màn là nghĩa của TỪ ĐÁP ÁN nên câu về đích không cần duy nhất theo từ điển.
//
// Mỗi câu: { k: 'add'|'cut', s: chữ hiện ra, w: đáp án, m: nghĩa, pos?, i: vị trí trong `s` (add: chỗ chèn; cut: chữ thừa), ch: chữ cái thêm/bớt, sm? }
const fs = require('fs');
const path = require('path');
const dict = require('./dict');

const OUT = process.argv.includes('--out') ? path.resolve(process.argv[process.argv.indexOf('--out') + 1]) : path.join(__dirname, 'data', 'mot-chu.json');
const MIN_LEN = 4, MAX_LEN = 8;
const ABC = 'abcdefghijklmnopqrstuvwxyz';
const VOWEL = new Set('aeiou');
const DOUBLE_OK = new Set('bcdfglmnprst' + 'eo'); // chữ hay bị nhân đôi nhầm (ll, ss, tt, ee, oo…); không nhân đôi h, w, y, j, q, x, v, k

// Về đích. [k, s, w, m, sm]: sm chỉ có ở loại a (từ thật dễ nhầm). Nghĩa ngắn, đúng nghĩa của từ đáp án.
const RED = [
  // a) THÊM: từ thật → từ thật
  ['add', 'desert', 'dessert', 'món tráng miệng', 'sa mạc'],
  ['add', 'lose', 'loose', 'lỏng, rộng', 'đánh mất'],
  ['add', 'breath', 'breathe', 'thở (động từ)', 'hơi thở'],
  ['add', 'later', 'latter', 'cái sau (trong hai cái)', 'lát nữa, sau đó'],
  ['add', 'lunch', 'launch', 'ra mắt (sản phẩm)', 'bữa trưa'],
  ['add', 'rise', 'raise', 'nâng lên, tăng (cái gì)', 'tự tăng lên'],
  ['add', 'were', 'where', 'ở đâu', 'đã là (quá khứ của be)'],
  ['add', 'hole', 'whole', 'toàn bộ', 'cái lỗ'],
  ['add', 'our', 'hour', 'giờ (60 phút)', 'của chúng ta'],
  ['add', 'now', 'know', 'biết', 'bây giờ'],
  ['add', 'cost', 'coast', 'bờ biển', 'chi phí'],
  ['add', 'diner', 'dinner', 'bữa tối', 'thực khách'],
  ['add', 'chose', 'choose', 'chọn', 'đã chọn'],
  ['add', 'moral', 'morale', 'tinh thần (làm việc)', 'đạo đức'],
  ['add', 'bought', 'brought', 'đã mang đến', 'đã mua'],
  ['add', 'though', 'thought', 'đã nghĩ; suy nghĩ', 'mặc dù'],
  ['add', 'quit', 'quite', 'khá là', 'bỏ, nghỉ (việc)'],
  ['add', 'sit', 'site', 'địa điểm, công trường', 'ngồi'],
  ['add', 'not', 'note', 'ghi chú', 'không'],
  ['add', 'plan', 'plane', 'máy bay', 'kế hoạch'],
  ['add', 'mad', 'made', 'đã làm, đã tạo ra', 'điên, tức giận'],
  ['add', 'through', 'thorough', 'kỹ lưỡng', 'xuyên qua'],
  ['add', 'here', 'there', 'ở đó', 'ở đây'],
  ['add', 'ever', 'every', 'mỗi, mọi', 'từng, bao giờ'],
  ['add', 'state', 'statue', 'bức tượng', 'tình trạng; bang'],
  ['add', 'contact', 'contract', 'hợp đồng', 'liên hệ'],
  ['add', 'beside', 'besides', 'ngoài ra', 'bên cạnh'],
  ['add', 'broad', 'abroad', 'ở nước ngoài', 'rộng'],
  ['add', 'live', 'alive', 'còn sống', 'sống'],
  ['add', 'like', 'alike', 'giống nhau', 'thích'],
  ['add', 'head', 'ahead', 'phía trước', 'cái đầu'],
  // a) BỚT: từ thật → từ thật
  ['cut', 'dessert', 'desert', 'sa mạc', 'món tráng miệng'],
  ['cut', 'loose', 'lose', 'đánh mất', 'lỏng, rộng'],
  ['cut', 'breathe', 'breath', 'hơi thở (danh từ)', 'thở'],
  ['cut', 'latter', 'later', 'lát nữa, sau đó', 'cái sau (trong hai cái)'],
  ['cut', 'launch', 'lunch', 'bữa trưa', 'ra mắt (sản phẩm)'],
  ['cut', 'raise', 'rise', 'tự tăng lên', 'nâng lên, tăng (cái gì)'],
  ['cut', 'where', 'were', 'đã là (quá khứ của be)', 'ở đâu'],
  ['cut', 'whole', 'hole', 'cái lỗ', 'toàn bộ'],
  ['cut', 'coast', 'cost', 'chi phí', 'bờ biển'],
  ['cut', 'dinner', 'diner', 'thực khách', 'bữa tối'],
  ['cut', 'choose', 'chose', 'đã chọn', 'chọn'],
  ['cut', 'morale', 'moral', 'đạo đức', 'tinh thần (làm việc)'],
  ['cut', 'brought', 'bought', 'đã mua', 'đã mang đến'],
  ['cut', 'through', 'though', 'mặc dù', 'xuyên qua'],
  ['cut', 'quite', 'quit', 'bỏ, nghỉ (việc)', 'khá là'],
  ['cut', 'plane', 'plan', 'kế hoạch', 'máy bay'],
  ['cut', 'thorough', 'through', 'xuyên qua; thông qua', 'kỹ lưỡng'],
  ['cut', 'contract', 'contact', 'liên hệ', 'hợp đồng'],
  ['cut', 'statue', 'state', 'tình trạng; bang', 'bức tượng'],
  ['cut', 'besides', 'beside', 'bên cạnh', 'ngoài ra'],
  ['cut', 'every', 'ever', 'từng, bao giờ', 'mỗi, mọi'],
  ['cut', 'abroad', 'broad', 'rộng', 'ở nước ngoài'],
  ['cut', 'alive', 'live', 'sống', 'còn sống'],
  ['cut', 'there', 'here', 'ở đây', 'ở đó'],
  ['cut', 'know', 'now', 'bây giờ', 'biết'],
  ['cut', 'hour', 'our', 'của chúng ta', 'giờ (60 phút)'],
  ['cut', 'made', 'mad', 'điên, tức giận', 'đã làm, đã tạo ra'],
  ['cut', 'note', 'not', 'không', 'ghi chú'],
  // b) THÊM: lỗi chính tả hay gặp (thiếu 1 chữ)
  ['add', 'adress', 'address', 'địa chỉ'],
  ['add', 'goverment', 'government', 'chính phủ'],
  ['add', 'enviroment', 'environment', 'môi trường'],
  ['add', 'begining', 'beginning', 'sự bắt đầu'],
  ['add', 'recomend', 'recommend', 'giới thiệu, đề xuất'],
  ['add', 'comittee', 'committee', 'ủy ban'],
  ['add', 'necesary', 'necessary', 'cần thiết'],
  ['add', 'sucess', 'success', 'thành công'],
  ['add', 'tomorow', 'tomorrow', 'ngày mai'],
  ['add', 'busness', 'business', 'kinh doanh'],
  ['add', 'libary', 'library', 'thư viện'],
  ['add', 'diffrent', 'different', 'khác nhau'],
  ['add', 'intresting', 'interesting', 'thú vị'],
  ['add', 'restarant', 'restaurant', 'nhà hàng'],
  ['add', 'coleague', 'colleague', 'đồng nghiệp'],
  ['add', 'realy', 'really', 'thật sự'],
  ['add', 'finaly', 'finally', 'cuối cùng'],
  ['add', 'stoped', 'stopped', 'đã dừng lại'],
  ['add', 'shoping', 'shopping', 'mua sắm'],
  ['add', 'studing', 'studying', 'đang học'],
  ['add', 'ninty', 'ninety', 'chín mươi'],
  ['add', 'exellent', 'excellent', 'xuất sắc'],
  ['add', 'occured', 'occurred', 'đã xảy ra'],
  ['add', 'probaly', 'probably', 'có lẽ'],
  ['add', 'hapened', 'happened', 'đã xảy ra'],
  ['add', 'mispell', 'misspell', 'viết sai chính tả'],
  ['add', 'tomatos', 'tomatoes', 'những quả cà chua'],
  ['add', 'knowlege', 'knowledge', 'kiến thức'],
  ['add', 'intrest', 'interest', 'sự quan tâm; lãi suất'],
  ['add', 'temprature', 'temperature', 'nhiệt độ'],
  ['add', 'vegtable', 'vegetable', 'rau củ'],
  ['add', 'choclate', 'chocolate', 'sô-cô-la'],
  ['add', 'accomodate', 'accommodate', 'cung cấp chỗ ở'],
  ['add', 'managment', 'management', 'sự quản lý'],
  ['add', 'planed', 'planned', 'đã lên kế hoạch'],
  // b) BỚT: lỗi chính tả hay gặp (thừa 1 chữ)
  ['cut', 'writting', 'writing', 'việc viết'],
  ['cut', 'comming', 'coming', 'đang đến'],
  ['cut', 'untill', 'until', 'cho đến khi'],
  ['cut', 'accross', 'across', 'băng qua'],
  ['cut', 'usefull', 'useful', 'hữu ích'],
  ['cut', 'carefull', 'careful', 'cẩn thận'],
  ['cut', 'beautifull', 'beautiful', 'đẹp'],
  ['cut', 'fourty', 'forty', 'bốn mươi'],
  ['cut', 'allready', 'already', 'đã… rồi'],
  ['cut', 'truely', 'truly', 'thật sự'],
  ['cut', 'arguement', 'argument', 'cuộc tranh luận'],
  ['cut', 'dissappoint', 'disappoint', 'làm thất vọng'],
  ['cut', 'wellcome', 'welcome', 'chào mừng'],
  ['cut', 'hopeing', 'hoping', 'đang hy vọng'],
  ['cut', 'makeing', 'making', 'đang làm'],
  ['cut', 'mounth', 'month', 'tháng'],
  ['cut', 'nineth', 'ninth', 'thứ chín'],
  ['cut', 'occassion', 'occasion', 'dịp'],
  ['cut', 'loosing', 'losing', 'đang thua, đang mất'],
  // ---- thêm 07/12/2026 (người dùng muốn gấp đôi số câu) ----
  // a) THÊM: từ thật → từ thật
  ['add', 'cloth', 'clothe', 'mặc quần áo cho', 'vải'],
  ['add', 'bath', 'bathe', 'tắm (động từ)', 'bồn tắm'],
  ['add', 'envelop', 'envelope', 'phong bì', 'bao bọc'],
  ['add', 'father', 'farther', 'xa hơn', 'bố'],
  ['add', 'led', 'lead', 'dẫn dắt', 'đã dẫn (quá khứ)'],
  ['add', 'red', 'read', 'đọc', 'màu đỏ'],
  ['add', 'met', 'meet', 'gặp', 'đã gặp'],
  ['add', 'fed', 'feed', 'cho ăn', 'đã cho ăn'],
  ['add', 'hoping', 'hopping', 'nhảy lò cò', 'đang hy vọng'],
  ['add', 'hoped', 'hopped', 'đã nhảy lò cò', 'đã hy vọng'],
  ['add', 'super', 'supper', 'bữa tối', 'siêu, tuyệt'],
  ['add', 'filing', 'filling', 'đổ đầy; nhân bánh', 'sắp xếp hồ sơ'],
  ['add', 'taping', 'tapping', 'gõ nhẹ', 'dán băng keo'],
  ['add', 'staring', 'starring', 'có sự tham gia của', 'nhìn chằm chằm'],
  ['add', 'griping', 'gripping', 'hấp dẫn, lôi cuốn', 'càu nhàu'],
  ['add', 'aid', 'aide', 'trợ lý', 'sự giúp đỡ'],
  ['add', 'suit', 'suite', 'phòng hạng sang', 'bộ com-lê'],
  ['add', 'car', 'care', 'chăm sóc, quan tâm', 'xe hơi'],
  ['add', 'far', 'fare', 'giá vé', 'xa'],
  ['add', 'rat', 'rate', 'tỷ lệ, mức giá', 'con chuột'],
  ['add', 'win', 'wine', 'rượu vang', 'chiến thắng'],
  ['add', 'hug', 'huge', 'khổng lồ', 'ôm'],
  ['add', 'us', 'use', 'sử dụng', 'chúng tôi'],
  ['add', 'cut', 'cute', 'dễ thương', 'cắt'],
  ['add', 'tap', 'tape', 'băng dính', 'vòi nước; gõ nhẹ'],
  ['add', 'bit', 'bite', 'cắn', 'một chút'],
  ['add', 'kit', 'kite', 'con diều', 'bộ dụng cụ'],
  ['add', 'rid', 'ride', 'đi (xe), cưỡi', 'loại bỏ'],
  ['add', 'hop', 'hope', 'hy vọng', 'nhảy lò cò'],
  ['add', 'cod', 'code', 'mã', 'cá tuyết'],
  ['add', 'tub', 'tube', 'ống; tàu điện ngầm', 'bồn tắm'],
  ['add', 'star', 'stare', 'nhìn chằm chằm', 'ngôi sao'],
  ['add', 'scar', 'scare', 'làm sợ', 'vết sẹo'],
  ['add', 'wag', 'wage', 'tiền công', 'vẫy (đuôi)'],
  ['add', 'of', 'off', 'tắt; rời khỏi', 'của'],
  ['add', 'to', 'too', 'cũng; quá', 'đến, tới'],
  ['add', 'an', 'and', 'và', 'một (mạo từ)'],
  ['add', 'no', 'now', 'bây giờ', 'không'],
  ['add', 'on', 'one', 'một', 'ở trên'],
  ['add', 'it', 'its', 'của nó', 'nó'],
  ['add', 'who', 'whom', 'ai (làm tân ngữ)', 'ai (làm chủ ngữ)'],
  ['add', 'ware', 'aware', 'nhận thức được', 'đồ dùng, hàng hoá'],
  ['add', 'long', 'along', 'dọc theo', 'dài'],
  ['add', 'way', 'away', 'đi xa, rời đi', 'con đường, cách'],
  ['add', 'board', 'aboard', 'trên (tàu, máy bay)', 'tấm bảng'],
  ['add', 'round', 'around', 'xung quanh', 'tròn'],
  ['add', 'wake', 'awake', 'tỉnh táo, còn thức', 'thức dậy'],
  ['add', 'sleep', 'asleep', 'đang ngủ', 'ngủ'],
  ['add', 'side', 'aside', 'sang một bên', 'bên, phía'],
  ['add', 'loud', 'aloud', 'thành tiếng', 'to, ồn'],
  ['add', 'ward', 'award', 'giải thưởng', 'khu (bệnh viện)'],
  ['add', 'void', 'avoid', 'tránh', 'khoảng trống'],
  ['add', 'mount', 'amount', 'số lượng', 'lắp, gắn'],
  ['add', 'fried', 'friend', 'bạn bè', 'chiên, rán'],
  ['add', 'bake', 'brake', 'phanh (xe)', 'nướng (bánh)'],
  ['add', 'seat', 'sweat', 'mồ hôi', 'chỗ ngồi'],
  ['add', 'heat', 'heart', 'trái tim', 'hơi nóng'],
  ['add', 'ear', 'earn', 'kiếm (tiền)', 'cái tai'],
  ['add', 'pace', 'place', 'nơi, chỗ', 'nhịp độ'],
  ['add', 'pay', 'play', 'chơi', 'trả tiền'],
  ['add', 'bank', 'blank', 'chỗ trống', 'ngân hàng'],
  ['add', 'fee', 'free', 'miễn phí', 'phí, lệ phí'],
  ['add', 'tip', 'trip', 'chuyến đi', 'tiền boa; mẹo'],
  ['add', 'fight', 'flight', 'chuyến bay', 'đánh nhau'],
  ['add', 'rain', 'train', 'tàu hoả; đào tạo', 'mưa'],
  ['add', 'sale', 'scale', 'quy mô; cái cân', 'việc bán hàng'],
  ['add', 'pending', 'spending', 'chi tiêu', 'đang chờ xử lý'],
  ['add', 'lock', 'clock', 'đồng hồ', 'khoá'],
  ['add', 'able', 'table', 'cái bàn; bảng', 'có thể'],
  ['add', 'rice', 'price', 'giá', 'gạo, cơm'],
  ['add', 'range', 'orange', 'quả cam', 'phạm vi'],
  // a) BỚT: từ thật → từ thật
  ['cut', 'clothe', 'cloth', 'vải', 'mặc quần áo cho'],
  ['cut', 'bathe', 'bath', 'bồn tắm', 'tắm (động từ)'],
  ['cut', 'lightening', 'lightning', 'tia chớp', 'làm sáng lên'],
  ['cut', 'farther', 'father', 'bố', 'xa hơn'],
  ['cut', 'lead', 'led', 'đã dẫn (quá khứ)', 'dẫn dắt'],
  ['cut', 'read', 'red', 'màu đỏ', 'đọc'],
  ['cut', 'meet', 'met', 'đã gặp', 'gặp'],
  ['cut', 'hopping', 'hoping', 'đang hy vọng', 'nhảy lò cò'],
  ['cut', 'supper', 'super', 'siêu, tuyệt', 'bữa tối'],
  ['cut', 'filling', 'filing', 'sắp xếp hồ sơ', 'đổ đầy; nhân bánh'],
  ['cut', 'starring', 'staring', 'nhìn chằm chằm', 'có sự tham gia của'],
  ['cut', 'boarder', 'border', 'biên giới', 'người ở trọ'],
  ['cut', 'suite', 'suit', 'bộ com-lê', 'phòng hạng sang'],
  ['cut', 'care', 'car', 'xe hơi', 'chăm sóc, quan tâm'],
  ['cut', 'fare', 'far', 'xa', 'giá vé'],
  ['cut', 'wine', 'win', 'chiến thắng', 'rượu vang'],
  ['cut', 'huge', 'hug', 'ôm', 'khổng lồ'],
  ['cut', 'cute', 'cut', 'cắt', 'dễ thương'],
  ['cut', 'tape', 'tap', 'vòi nước; gõ nhẹ', 'băng dính'],
  ['cut', 'bite', 'bit', 'một chút', 'cắn'],
  ['cut', 'ride', 'rid', 'loại bỏ', 'đi (xe), cưỡi'],
  ['cut', 'hope', 'hop', 'nhảy lò cò', 'hy vọng'],
  ['cut', 'stare', 'star', 'ngôi sao', 'nhìn chằm chằm'],
  ['cut', 'off', 'of', 'của', 'tắt; rời khỏi'],
  ['cut', 'too', 'to', 'đến, tới', 'cũng; quá'],
  ['cut', 'now', 'no', 'không', 'bây giờ'],
  ['cut', 'its', 'it', 'nó', 'của nó'],
  ['cut', 'whom', 'who', 'ai (làm chủ ngữ)', 'ai (làm tân ngữ)'],
  ['cut', 'along', 'long', 'dài', 'dọc theo'],
  ['cut', 'away', 'way', 'con đường, cách', 'đi xa, rời đi'],
  ['cut', 'aboard', 'board', 'tấm bảng', 'trên (tàu, máy bay)'],
  ['cut', 'around', 'round', 'tròn', 'xung quanh'],
  ['cut', 'awake', 'wake', 'thức dậy', 'tỉnh táo, còn thức'],
  ['cut', 'aside', 'side', 'bên, phía', 'sang một bên'],
  ['cut', 'aloud', 'loud', 'to, ồn', 'thành tiếng'],
  ['cut', 'friend', 'fried', 'chiên, rán', 'bạn bè'],
  ['cut', 'brake', 'bake', 'nướng (bánh)', 'phanh (xe)'],
  ['cut', 'sweat', 'seat', 'chỗ ngồi', 'mồ hôi'],
  ['cut', 'heart', 'heat', 'hơi nóng', 'trái tim'],
  ['cut', 'place', 'pace', 'nhịp độ', 'nơi, chỗ'],
  ['cut', 'play', 'pay', 'trả tiền', 'chơi'],
  ['cut', 'blank', 'bank', 'ngân hàng', 'chỗ trống'],
  ['cut', 'free', 'fee', 'phí, lệ phí', 'miễn phí'],
  ['cut', 'trip', 'tip', 'tiền boa; mẹo', 'chuyến đi'],
  ['cut', 'flight', 'fight', 'đánh nhau', 'chuyến bay'],
  ['cut', 'train', 'rain', 'mưa', 'tàu hoả; đào tạo'],
  ['cut', 'scale', 'sale', 'việc bán hàng', 'quy mô; cái cân'],
  ['cut', 'spending', 'pending', 'đang chờ xử lý', 'chi tiêu'],
  ['cut', 'clock', 'lock', 'khoá', 'đồng hồ'],
  ['cut', 'price', 'rice', 'gạo, cơm', 'giá'],
  ['cut', 'orange', 'range', 'phạm vi', 'quả cam'],
  // b) lỗi chính tả hay gặp: THIẾU 1 chữ
  ['add', 'embarass', 'embarrass', 'làm xấu hổ'],
  ['add', 'occurence', 'occurrence', 'sự việc xảy ra'],
  ['add', 'refered', 'referred', 'đã nhắc tới'],
  ['add', 'prefered', 'preferred', 'đã thích hơn'],
  ['add', 'transfered', 'transferred', 'đã chuyển'],
  ['add', 'commited', 'committed', 'tận tâm; đã cam kết'],
  ['add', 'comitment', 'commitment', 'sự cam kết'],
  ['add', 'agressive', 'aggressive', 'hung hăng; quyết liệt'],
  ['add', 'apear', 'appear', 'xuất hiện'],
  ['add', 'aproach', 'approach', 'cách tiếp cận'],
  ['add', 'apointment', 'appointment', 'cuộc hẹn'],
  ['add', 'oportunity', 'opportunity', 'cơ hội'],
  ['add', 'ocasion', 'occasion', 'dịp'],
  ['add', 'acident', 'accident', 'tai nạn'],
  ['add', 'acount', 'account', 'tài khoản'],
  ['add', 'adition', 'addition', 'sự thêm vào'],
  ['add', 'colection', 'collection', 'bộ sưu tập'],
  ['add', 'comunication', 'communication', 'giao tiếp'],
  ['add', 'corect', 'correct', 'đúng'],
  ['add', 'diferent', 'different', 'khác nhau'],
  ['add', 'dilema', 'dilemma', 'tình thế khó xử'],
  ['add', 'disapear', 'disappear', 'biến mất'],
  ['add', 'efect', 'effect', 'ảnh hưởng, tác dụng'],
  ['add', 'eficient', 'efficient', 'hiệu quả'],
  ['add', 'equiped', 'equipped', 'được trang bị'],
  ['add', 'exagerate', 'exaggerate', 'phóng đại'],
  ['add', 'excelent', 'excellent', 'xuất sắc'],
  ['add', 'familar', 'familiar', 'quen thuộc'],
  ['add', 'gramar', 'grammar', 'ngữ pháp'],
  ['add', 'imediately', 'immediately', 'ngay lập tức'],
  ['add', 'labratory', 'laboratory', 'phòng thí nghiệm'],
  ['add', 'litrature', 'literature', 'văn học'],
  ['add', 'mesage', 'message', 'tin nhắn'],
  ['add', 'noticable', 'noticeable', 'dễ nhận thấy'],
  ['add', 'oficial', 'official', 'chính thức'],
  ['add', 'paralel', 'parallel', 'song song'],
  ['add', 'particulary', 'particularly', 'đặc biệt là'],
  ['add', 'posible', 'possible', 'có thể'],
  ['add', 'profesional', 'professional', 'chuyên nghiệp'],
  ['add', 'questionaire', 'questionnaire', 'bảng câu hỏi'],
  ['add', 'refrence', 'reference', 'sự tham khảo'],
  ['add', 'religous', 'religious', 'thuộc tôn giáo'],
  ['add', 'resturant', 'restaurant', 'nhà hàng'],
  ['add', 'sincerly', 'sincerely', 'chân thành'],
  ['add', 'sucessful', 'successful', 'thành công'],
  ['add', 'suprise', 'surprise', 'sự bất ngờ'],
  ['add', 'tecnology', 'technology', 'công nghệ'],
  ['add', 'unforseen', 'unforeseen', 'không lường trước'],
  ['add', 'wether', 'whether', 'liệu, có… không'],
  ['add', 'writen', 'written', 'được viết'],
  ['add', 'accomodation', 'accommodation', 'chỗ ở'],
  ['add', 'advertisment', 'advertisement', 'quảng cáo'],
  ['add', 'changable', 'changeable', 'hay thay đổi'],
  ['add', 'collegue', 'colleague', 'đồng nghiệp'],
  ['add', 'completly', 'completely', 'hoàn toàn'],
  ['add', 'concious', 'conscious', 'có ý thức'],
  ['add', 'happend', 'happened', 'đã xảy ra'],
  ['add', 'hight', 'height', 'chiều cao'],
  ['add', 'liason', 'liaison', 'sự liên lạc'],
  ['add', 'posession', 'possession', 'sự sở hữu'],
  ['add', 'potatos', 'potatoes', 'khoai tây (số nhiều)'],
  ['add', 'rythm', 'rhythm', 'nhịp điệu'],
  ['add', 'shedule', 'schedule', 'lịch trình'],
  ['add', 'stoping', 'stopping', 'đang dừng'],
  ['add', 'tatoo', 'tattoo', 'hình xăm'],
  ['add', 'wich', 'which', 'cái nào'],
  ['add', 'beginer', 'beginner', 'người mới bắt đầu'],
  ['add', 'carefuly', 'carefully', 'cẩn thận'],
  ['add', 'fasinating', 'fascinating', 'hấp dẫn'],
  ['add', 'foward', 'forward', 'về phía trước'],
  ['add', 'intrested', 'interested', 'thấy thích, quan tâm'],
  ['add', 'lisen', 'listen', 'nghe'],
  ['add', 'lonly', 'lonely', 'cô đơn'],
  ['add', 'moring', 'morning', 'buổi sáng'],
  ['add', 'peple', 'people', 'mọi người'],
  ['add', 'plesant', 'pleasant', 'dễ chịu'],
  ['add', 'shoud', 'should', 'nên'],
  ['add', 'sudenly', 'suddenly', 'đột nhiên'],
  ['add', 'unfortunatly', 'unfortunately', 'thật không may'],
  // b) lỗi chính tả hay gặp: THỪA 1 chữ
  ['cut', 'bussiness', 'business', 'kinh doanh'],
  ['cut', 'harrass', 'harass', 'quấy rầy'],
  ['cut', 'mischievious', 'mischievous', 'tinh nghịch'],
  ['cut', 'neccessary', 'necessary', 'cần thiết'],
  ['cut', 'pronounciation', 'pronunciation', 'cách phát âm'],
  ['cut', 'threshhold', 'threshold', 'ngưỡng'],
  ['cut', 'useing', 'using', 'đang dùng'],
  ['cut', 'fullfill', 'fulfill', 'hoàn thành, đáp ứng'],
  ['cut', 'humourous', 'humorous', 'hài hước'],
  ['cut', 'immitate', 'imitate', 'bắt chước'],
  ['cut', 'jewelery', 'jewelry', 'trang sức'],
  ['cut', 'millionnaire', 'millionaire', 'triệu phú'],
  ['cut', 'tommorrow', 'tomorrow', 'ngày mai'],
  ['cut', 'carreer', 'career', 'sự nghiệp'],
  ['cut', 'helpfull', 'helpful', 'hữu ích'],
  ['cut', 'hopefull', 'hopeful', 'đầy hy vọng'],
  ['cut', 'trully', 'truly', 'thật sự'],
  ['cut', 'enought', 'enough', 'đủ'],
  ['cut', 'allways', 'always', 'luôn luôn'],
  ['cut', 'allmost', 'almost', 'gần như'],
  ['cut', 'alltogether', 'altogether', 'hoàn toàn; tổng cộng'],
  ['cut', 'governement', 'government', 'chính phủ'],
  ['cut', 'developement', 'development', 'sự phát triển'],
  ['cut', 'excercise', 'exercise', 'bài tập; tập thể dục'],
  ['cut', 'finnally', 'finally', 'cuối cùng'],
  ['cut', 'openning', 'opening', 'khai trương; chỗ trống'],
  ['cut', 'listenning', 'listening', 'đang nghe'],
  ['cut', 'tomatoe', 'tomato', 'cà chua'],
  ['cut', 'potatoe', 'potato', 'khoai tây'],
  ['cut', 'familly', 'family', 'gia đình'],
  ['cut', 'wonderfull', 'wonderful', 'tuyệt vời'],
  ['cut', 'successfull', 'successful', 'thành công'],
];

// RNG có hạt giống: build lại ra cùng bộ đề (dễ so diff)
let seed = 20261119;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const pick = (a) => a[Math.floor(rnd() * a.length)];
const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

// Chữ sai hiện lên màn không được thành từ tục / chứa gốc tục (07/12/2026 soát ra count → "cunt", country → "cuntry"): dict.che che chữ nào thì bỏ.
// Đáp án là từ ẩn (dict.isHidden: death, hate…) cũng bỏ vì lúc công bố đáp án hiện lên màn.
const sach = (s) => dict.che(s) === s && !dict.isBanned(s);
// mọi từ có trong từ điển khi thêm 1 chữ cái vào s (ở bất kỳ vị trí nào) / khi bớt 1 chữ cái của s
const adds = (s) => { const o = new Set(); for (let i = 0; i <= s.length; i++) for (const c of ABC) { const x = s.slice(0, i) + c + s.slice(i); if (dict.isWord(x)) o.add(x); } return o; };
const cuts = (s) => { const o = new Set(); for (let i = 0; i < s.length; i++) { const x = s.slice(0, i) + s.slice(i + 1); if (dict.isWord(x)) o.add(x); } return o; };
const only = (set, w) => set.size === 1 && set.has(w);
// Chữ hiện ra cũng không được chỉ cách MỘT chữ cái với một từ tục (cook → "coock" bớt chữ o là ra từ tục): dict.isWord không tính từ tục
// nên phép kiểm "một đáp án" ở trên không thấy, phải soát riêng.
const ganTucCut = (s) => { for (let i = 0; i < s.length; i++) if (!sach(s.slice(0, i) + s.slice(i + 1))) return true; return false; };
const ganTucAdd = (s) => { for (let i = 0; i <= s.length; i++) for (const c of ABC) if (!sach(s.slice(0, i) + c + s.slice(i))) return true; return false; };
// Từ điển của game theo chính tả Mỹ: chữ "sai" của câu BỚT không được trùng cách viết kiểu Anh hay một từ có thật mà dict.js thiếu
// (neighbor → neighbour, mold → mould, story → storey, judgment → judgement…). Soát thêm bằng /usr/share/dict/words mỗi lần đổi luật sinh câu.
const BRIT_OUR = /(col|lab|fav|hon|hum|neighb|behavi|harb|flav|rum|vap|od|arm|endeav|savi|sav|parl|tum|vig|cand|clam|glam|rig|val|ferv|splend|succ|demean)our/;
const THAT = new Set(('mould moult smoulder storey whiskey judgement acknowledgement ageing likeable loveable moveable sizeable saleable useable ' +
  'traveller travelled travelling cancelled cancelling modelling modelled labelled labelling counsellor counselling jeweller marvellous woollen ' +
  'skillful willful fulfill enroll installment focussed benefitted worshipped axe annexe tonne gramme omelette pointe hight baise finnish masse').split(' '));
const coThat = (s) => BRIT_OUR.test(s) || THAT.has(s);
// Chữ chèn vào cũng không được làm mọc ra gốc từ nhạy cảm mà từ gốc không có (work → "whork", help → "heilp")
const GOC_XAU = ['whor', 'heil', 'cock', 'cunt', 'fuc', 'fuk', 'shit', 'dick', 'puss', 'piss', 'slut', 'porn', 'sex', 'rape', 'nigg', 'fag', 'boob', 'cum', 'anal', 'arse', 'ass', 'poop', 'penis', 'homo', 'gay', 'damn', 'crap', 'bitch', 'wank', 'twat', 'prick', 'nazi'];
const mocGocXau = (s, w) => GOC_XAU.some((g) => s.includes(g) && !w.includes(g));

// Chữ hiện ra phải đọc được: không sinh ra cụm 3 phụ âm liền nhau mà từ gốc không có (chrch, cnfirm, momnt; còn helth, extr giữ được), hai chữ đầu không thành cặp phụ âm mới (bcome). y tính là nguyên âm.
const readable = (s, w) => { if (!/[aeiouy]/.test(s.slice(0, 2)) && s.slice(0, 2) !== w.slice(0, 2)) return false; /* bcome, mjority */ for (let k = 0; k + 3 <= s.length; k++) { const x = s.slice(k, k + 3); if (!/[aeiouy]/.test(x) && !w.includes(x)) return false; } return true; };
// Ứng viên THÊM của từ w: bỏ chữ ở vị trí j (j ≥ 1). Điểm ưu tiên: chữ đôi 3 · nguyên âm 2 · phụ âm 1.
function addCands(w) {
  const out = [], seen = new Set();
  if (w.length < 5) return out; // từ 4 chữ bỏ 1 chữ còn 3 chữ: quá ít để đoán (sfe, jmp)
  for (let j = 1; j < w.length; j++) {
    const s = w.slice(0, j) + w.slice(j + 1);
    if (seen.has(s) || !readable(s, w) || dict.isWord(s) || !sach(s) || !only(adds(s), w) || ganTucAdd(s)) continue;
    seen.add(s);
    const dbl = w[j] === w[j - 1] || w[j] === w[j + 1];
    out.push({ k: 'add', s, i: j, ch: w[j], score: dbl ? 3 : VOWEL.has(w[j]) ? 2 : 1 });
  }
  return out;
}
// Ứng viên BỚT của từ w: chèn thêm 1 chữ cái (không chèn trước chữ đầu) theo các kiểu viết sai có thật.
// Người dùng chê 07/12/2026: trước đó câu BỚT nào cũng là nhân đôi một chữ (foorward, shappe), người xem chỉ cần tìm cặp chữ giống nhau rồi bỏ một chữ.
// Nên giờ chữ thừa phần lớn KHÁC hai chữ đứng cạnh nó; kiểu chữ đôi ('dbl') chỉ còn tối đa CUT_MAX.dbl số câu BỚT và không kiểu nào khác vượt
// CUT_MAX.khac (kẻo thành mẹo mới, vd "cứ bỏ chữ e cuối"). Từ có sẵn chữ đôi càng hay (office → officie): cặp chữ đôi thật thành bẫy.
// Không chèn chữ lạ (balol, toaol): từ không khớp kiểu nào thì chỉ ra câu THÊM. Mỗi ứng viên có `kind` (kiểu) và `wt` (càng giống lỗi thật càng cao).
const isV = (c) => VOWEL.has(c);
const isC = (c) => c !== undefined && !'aeiouyw'.includes(c);
const CUT_OK3 = ['tch', 'ght', 'nck'], CUT_OK2 = ['wh', 'sc']; // cụm phụ âm mới mà vẫn đọc được (mutch, enought, banck, whant, scite)
const G_CUNG = /^(together|altogether|begin|beginner|beginning|began|begun|eager|tiger)$/, G_MEM = /^(gen|gem|ger|gin|gia|gy)/; // g cứng thì không chèn d (bedgin), g mềm thì không chèn u (gueneral)
const readableCut = (s, w) => {
  if (!/[aeiouy]/.test(s.slice(0, 2)) && s.slice(0, 2) !== w.slice(0, 2) && !CUT_OK2.includes(s.slice(0, 2))) return false;
  for (let k = 0; k + 3 <= s.length; k++) { const x = s.slice(k, k + 3); if (!/[aeiouy]/.test(x) && !w.includes(x) && !CUT_OK3.includes(x)) return false; }
  return true;
};
function cutCands(w) {
  const n = w.length, raw = [];
  const put = (j, c, kind, wt) => raw.push({ j, c, kind, wt }); // chèn c vào trước w[j]
  for (let p = 0; p < n; p++) {
    const L = w[p], A = w[p - 1], B = w[p + 1], end = p === n - 1;
    // dbl · nhân đôi một chữ ở chỗ hay nhân đôi nhầm: phụ âm giữa hai nguyên âm (posittive), e/o giữa hai phụ âm (leevel), l/f cuối từ sau nguyên âm (untill)
    if (p >= 1 && L !== A && L !== B && DOUBLE_OK.has(L)) {
      if (end) { if ('lf'.includes(L) && isV(A)) put(n, L, 'dbl', 2); }
      else if (isV(L) ? !isV(A) && !isV(B) : isV(A) && isV(B)) put(p + 1, L, 'dbl', 3);
    }
    // nguyên âm đứng một mình → thành cặp nguyên âm quen mắt (markeat, mairket, wourk, tomatoe)
    if (p >= 1 && isV(L) && !isV(A) && !isV(B) && B !== 'y' && B !== 'w') { // không đụng nguyên âm đầu từ (aigree, oapen trông gượng)
      if (!end) {
        if (L === 'e') { put(p + 1, 'a', 'ea', 3); put(p, 'i', 'ie', 2); put(p + 1, 'i', 'ei', 2); }
        if (L === 'a') { put(p + 1, 'i', 'ai', 3); put(p + 1, 'u', 'au', 2); put(p, 'e', 'ea', 2); }
        if (L === 'o') { put(p + 1, 'u', 'ou', 3); put(p + 1, 'a', 'oa', 2); }
        if (L === 'u') put(p, 'o', 'ou', 2);
        if (L === 'i') { put(p + 1, 'e', 'ie', 2); if (isC(B) && w[p + 2] === 'e' && p + 2 === n - 1) put(p, 'a', 'ai', 2); /* time → taime */ }
      } else {
        if (L === 'o') { put(n, 'e', 'oe', 3); put(n, 'w', 'ow', 2); } // tomatoe, photow
        if (L === 'a') put(n, 'r', 'ar', 2); // camerar
      }
    }
    // phụ âm
    if (L === 'k' && p >= 1 && (isV(A) || A === 'n')) put(p, 'c', 'ck', isV(A) ? 3 : 2); // marcket, banck
    if (L === 'c' && end && A === 'i') put(n, 'k', 'ck', 2); // musick
    if (L === 'c' && B === 'h' && isV(A)) put(p, 't', 'tch', 3); // mutch, teatcher
    if (L === 'g' && 'ei'.includes(B || '-') && isV(A) && !G_CUNG.test(w)) put(p, 'd', 'dg', 3); // manadge, colledge
    if (L === 'w' && p === 0 && isV(B)) put(1, 'h', 'wh', 3); // whant, whait
    if (L === 'g' && p === 0 && 'aei'.includes(B || '-') && !G_MEM.test(w)) put(1, 'u', 'gu', 2); // guarden
    if (L === 'c' && p >= 1 && 'ei'.includes(B || '-') && isV(A)) put(p, 's', 'sc', 2); // descide, rescent
    if (L === 's' && 'ei'.includes(B || '-') && A !== 's' && w[p + 2] !== undefined) put(p + 1, 'c', 'sc', 2); // scite, inscide
    if (L === 'x' && p === 1 && w[0] === 'e' && isV(B)) put(2, 'c', 'xc', 3); // excam, excit
    if (L === 'a' && isC(A) && (B === 's' || B === 'f') && isC(w[p + 2])) put(p + 1, 'r', 'ar', 1); // larst, arfter
  }
  // e câm: cuối từ (develope) · trước hậu tố (quickely, equipement, makeing, fameous) · -ey (happey) · -ele (tabele)
  const last = w[n - 1], prev = w[n - 2];
  if (isC(last) && last !== 'h') put(n, 'e', 'e-cuoi', 3);
  for (const suf of ['ly', 'ment', 'ful', 'ness', 'less', 'ing', 'able', 'ous']) {
    const st = w.slice(0, n - suf.length);
    if (!w.endsWith(suf) || st.length < 3 || !isC(st[st.length - 1])) continue;
    if (['ing', 'able', 'ous'].includes(suf) ? dict.isWord(st + 'e') : true) put(st.length, 'e', 'e-giua', 3);
  }
  if (last === 'y' && isC(prev)) put(n - 1, 'e', 'ey', 2);
  if (w.endsWith('le') && isC(w[n - 3])) put(n - 2, 'e', 'ele', 2);
  // đuôi từ: lesson → lession · famous → famious · total → totual / totial · enough → enought
  if (/[st]on$/.test(w)) put(n - 2, 'i', 'ion', 3);
  if (w.endsWith('ous') && isC(w[n - 4])) put(n - 3, 'i', 'ious', 2);
  if (w.endsWith('al') && isC(w[n - 3])) { put(n - 2, 'i', 'ial', 2); if ('tsn'.includes(w[n - 3])) put(n - 2, 'u', 'ual', 2); }
  if (w.endsWith('gh')) put(n, 't', 'ght', 2);

  const out = [], seen = new Set();
  for (const { j, c, kind, wt } of raw) {
    if (j < 1 || (kind !== 'dbl' && (c === w[j - 1] || c === w[j]))) continue; // kiểu khác mà vô tình ra chữ đôi thì bỏ
    const s = w.slice(0, j) + c + w.slice(j);
    if (seen.has(s) || dict.isWord(s) || coThat(s) || mocGocXau(s, w) || !sach(s) || !readableCut(s, w) || !only(cuts(s), w) || ganTucCut(s)) continue;
    seen.add(s);
    out.push({ k: 'cut', s, i: j, ch: c, kind, wt });
  }
  return out;
}
// chọn một ứng viên: ưu tiên điểm cao nhất, cùng điểm thì ngẫu nhiên
const best = (cands) => { if (!cands.length) return null; const top = Math.max(...cands.map((c) => c.score)); return pick(cands.filter((c) => c.score === top)); };

// ---------- câu thường ----------
let exclude = new Set();
try { exclude = new Set(JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'exclude.json'), 'utf8')).map((x) => x.w)); } catch {}
const words = new Map();
for (const n of [300, 400]) {
  const d = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', `word-${n}.json`), 'utf8'));
  for (const x of d.words || d) {
    const w = String(x.w || '');
    const m = String((x.vi || [])[0] || '').trim();
    if (new RegExp(`^[a-z]{${MIN_LEN},${MAX_LEN}}$`).test(w) && m && !exclude.has(w) && !dict.BAD_IN_GRID.has(w) && !dict.isHidden(w) && dict.isWord(w) && !words.has(w)) words.set(w, { w, m, pos: x.pos || '' });
  }
}
// 07/12/2026 người dùng muốn gấp đôi số câu: từ làm được cả hai kiểu thì ra HAI câu (một câu THÊM, một câu BỚT) thay vì chọn một.
// Câu BỚT chia đều cho các kiểu viết sai: kiểu nào đang ít câu so với trọng số thì được chọn, không kiểu nào vượt trần CUT_MAX
// (từ chỉ còn kiểu đã chạm trần thì thôi không ra câu BỚT). Từ ít kiểu được xếp trước để không bị hết chỗ.
const CUT_MAX = { dbl: 0.2, khac: 0.12 };
const rows = shuffle([...words.values()]).map((x) => ({ x, a: best(addCands(x.w)), cs: cutCands(x.w), c: null }));
const kinds = (r) => new Set(r.cs.map((c) => c.kind)).size;
const order = rows.filter((r) => r.cs.length).map((r, i) => ({ r, i })).sort((p, q) => kinds(p.r) - kinds(q.r) || p.i - q.i).map((p) => p.r);
let cutN = {}, total = order.length;
for (let lap = 0; lap < 4; lap++) { // trần tính theo tổng số câu BỚT, mà tổng lại tuỳ trần: lặp vài vòng cho khớp
  cutN = {};
  const lapSeed = seed;
  for (const r of order) {
    const cap = (k) => Math.floor(total * (CUT_MAX[k] || CUT_MAX.khac));
    const ok = r.cs.filter((c) => (cutN[c.kind] || 0) < cap(c.kind));
    r.c = null;
    if (!ok.length) continue;
    const need = (c) => (cutN[c.kind] || 0) / c.wt;
    const low = Math.min(...ok.map(need));
    r.c = pick(ok.filter((c) => need(c) === low));
    cutN[r.c.kind] = (cutN[r.c.kind] || 0) + 1;
  }
  const got = order.filter((r) => r.c).length;
  if (got === total) break;
  total = got;
  if (lap < 3) seed = lapSeed;
}
const questions = [];
let nAdd = 0, nCut = 0, none = 0;
for (const { x, a, c } of rows) {
  if (!a && !c) { none++; continue; }
  for (const q of [a, c].filter(Boolean)) {
    q.k === 'add' ? nAdd++ : nCut++;
    questions.push({ k: q.k, s: q.s, w: x.w, m: x.m, ...(x.pos && { pos: x.pos }), i: q.i, ch: q.ch });
  }
}
console.log('   kiểu câu BỚT: ' + Object.entries(cutN).sort((p, q) => q[1] - p[1]).map(([k, v]) => `${k} ${v}`).join(' · '));
if (process.argv.includes('--kieu')) { // soát bằng mắt: mọi câu BỚT xếp theo kiểu
  const by = {};
  for (const r of rows) if (r.c) (by[r.c.kind] = by[r.c.kind] || []).push(`${r.c.s}→${r.x.w}`);
  for (const [k, v] of Object.entries(by)) console.log(`\n[${k}] ${v.length}\n  ` + v.join('  '));
}

// ---------- về đích ----------
const red = [], bad = [];
for (const [k, s, w, m, sm] of RED) {
  // tìm vị trí: add = chèn ch vào s ở i ra w · cut = bỏ s[i] ra w
  let i = -1, ch = '';
  if (k === 'add' && w.length === s.length + 1) for (let j = 0; j < w.length && i < 0; j++) if (w.slice(0, j) + w.slice(j + 1) === s) { i = j; ch = w[j]; }
  if (k === 'cut' && s.length === w.length + 1) for (let j = 0; j < s.length && i < 0; j++) if (s.slice(0, j) + s.slice(j + 1) === w) { i = j; ch = s[j]; }
  const why = i < 0 ? 'không đúng 1 chữ' : !dict.isWord(w) ? 'đáp án không có trong từ điển' : sm && !dict.isWord(s) ? 'loại a mà chữ hiện ra không phải từ' : null;
  if (why) { bad.push(`${s} → ${w}: ${why}`); continue; }
  red.push({ k, s, w, m, i, ch, ...(sm && { sm }) });
}
if (bad.length) { console.error('❌ Câu về đích hỏng:\n  ' + bad.join('\n  ')); process.exit(1); }

fs.writeFileSync(OUT, JSON.stringify({
  note: 'Sinh bởi build_mot_chu.js (npm run build:motchu), build lại sẽ ghi đè. questions: câu thường · red: câu về đích (từ rất dễ nhầm, soạn tay trong RED của build_mot_chu.js).',
  questions, red,
}, null, 0).replace(/},{/g, '},\n{').replace(/\[{/g, '[\n{'));
console.log(`✂️ ${path.relative(__dirname, OUT)}: ${questions.length} câu thường (THÊM ${nAdd} · BỚT ${nCut}; ${none} từ không ra được đề duy nhất) + ${red.length} câu về đích (THÊM ${red.filter((x) => x.k === 'add').length} · BỚT ${red.filter((x) => x.k === 'cut').length})`);
if (process.argv.includes('--list')) for (const q of shuffle(questions).slice(0, 40)) console.log(`  ${q.k === 'add' ? 'THÊM' : 'BỚT '} ${q.s.padEnd(10)} → ${q.w.padEnd(9)} ${q.m}`);
