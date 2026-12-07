// Kiểm tra một chuỗi có phải từ tiếng Anh thật không (cho khung Start or End).
//
// Dùng từ điển Hunspell en_US (gói dictionary-en, giấy phép MIT/BSD) qua nspell. Đã đo trên 5.901 từ TOEIC của app: phủ 99,7%,
// có đủ dạng chia từ (cars, walked, students) và từ hiện đại (email, online); từ điển có sẵn của macOS (/usr/share/dict/words)
// thì thiếu hết dạng chia từ nên không dùng được. Nạp mất ~90ms, 20.000 lần kiểm tra mất ~5ms.
// Hunspell phân biệt hoa thường nên tên riêng/địa danh viết thường (london, paris, vietnam…) tự bị từ chối.
const fs = require('fs');
const path = require('path');

// Vài tên/địa danh Hunspell vẫn nhận khi viết thường vì còn nghĩa khác (john, china = đồ sứ, japan = sơn mài…).
// Luật khung: không được dùng tên người, địa danh → chặn tay ở đây, thêm dần khi gặp trên live.
// (Tên trùng từ thường như bill, art, case, dawn vẫn nhận: đó là từ thật.)
const BLOCK = new Set(['john', 'google', 'china', 'japan', 'qwerty', 'barney', 'fritz', 'dieter', 'dirk']);

// Từ tục tĩu / xúc phạm: Hunspell vẫn coi là từ thật, nhưng từ người xem gõ (và chữ trong ma trận Săn từ) hiện công khai trên màn live
// của một thương hiệu giáo dục → không bao giờ được chấp nhận và không được xuất hiện trong ma trận. Thêm dần khi gặp.
// Cố ý KHÔNG đưa từ nhẹ như hell, damn (đề bài Thế chữ của người dùng có help → hell).
const OFFENSIVE = new Set(['fuck', 'fucks', 'fucked', 'fucker', 'shit', 'shits', 'shitty', 'cunt', 'cunts', 'dick', 'dicks', 'cock', 'cocks', 'piss', 'pissed',
  'slut', 'sluts', 'whore', 'whores', 'bitch', 'bitches', 'bastard', 'bastards', 'asshole', 'ass', 'arse', 'anal', 'anus', 'rape', 'raped', 'rapes', 'rapist',
  'nazi', 'nazis', 'porn', 'porno', 'sex', 'sexy', 'tits', 'tit', 'boob', 'boobs', 'penis', 'vagina', 'nigger', 'nigga', 'fag', 'fags', 'faggot', 'retard',
  'retarded', 'kike', 'spic', 'chink', 'gook', 'dyke', 'tranny', 'cum', 'jizz', 'wank', 'wanker', 'twat', 'prick', 'hooker', 'milf', 'hitler', 'dildo',
  'incest', 'molest', 'pedo', 'horny', 'wog', 'wogs', 'yid', 'yids', 'clit', 'clits', 'limey', 'limeys']);
// Từ nhạy cảm nhẹ: người xem gõ vẫn được chấp nhận (không đáng loại) nhưng không để xuất hiện trong ma trận Săn từ vì ma trận do mình dựng sẵn
const MILD = new Set(['damn', 'dammit', 'crap', 'butt', 'screw', 'naked', 'nude', 'nudes']);
const BAD_IN_GRID = new Set([...OFFENSIVE, ...MILD]);

// Thứ Hunspell nhận nhưng không phải "từ có nghĩa" để chấm điểm: chữ viết tắt (etc, amt, govt), dạng cổ / phương ngữ (hast, nae), mảnh từ chỉ
// đi trong cụm (situ). Dùng chung cho Bricky (build_bricky.js) và Săn từ (san-tu.js). Nhóm đầu soát từ các bộ chữ của Bricky 19/11/2026; nhóm sau
// soát 26/11/2026 từ mọi mục 3–4 chữ cái của Hunspell không có trong từ điển hệ thống (bảng Săn từ 16×16 mọc ra chuỗi ngắn bất kỳ).
// Chữ viết tắt không có nguyên âm (bbl, mph, bldg) và số La Mã (xiv) do isPlayable chặn bằng luật, không cần liệt kê. Thêm dần khi gặp trên live.
const BO = new Set(('attn cert ctn def enc furn ind inf rehi thru wot adv amt cal cir cor ctr diam div dob ecu ecus est etc ext fer gen hast hes hist hon hrs idem int lbw med meg nae neg nos obs org ' +
  'rec reg rel res rte sen situ tel tho thous trad tron twas wast yer yest ' +
  'adj ans arr aux ave avg cis cit col com deg doz dpi eds emf ens esp exp fem fol fut fwy gov hwy isl jun lav lib liq mes mos mun mus mys obj opp qty rem riv sci seq sim soc sqq syn ' +
  'uhf ult usu val var veg viz vol xor yrs abbr acct advt asap assn asst atty avdp biog biol capt chem chge comm comp cons cont corr dded dict dist dost eccl ecol econ educ elem elev encl ency ' +
  'erst excl foll freq geog geom govt hosp incl inst ital mach masc mdse meas misc mtge natl neut orig phys pkwy pref pres prov ques recd secy shew subj supp supt terr xref ' +
  'assoc contd equiv illus instr suppl treas abbrev approx colloq imperf interj specif transl canst hadst mayst saith ' +
  // 07/12/2026 soát khi Bricky thêm từ mốc 500 (node build_bricky.js --list)
  'chm cwt dbl dept dpt mfr mgr pct rps tsp lvi alt sec lat moi dis bani derv ole hath ope weest caner').split(' '));
// Từ thô / nhạy cảm nhẹ: là từ thật nhưng không cộng điểm và không hiện trên màn live của thương hiệu giáo dục (từ tục nặng đã ở OFFENSIVE).
const THO = new Set(('fart hos hots nob nobs nuder prat teat teats tush ' +
  'poo poos poop poops pee pees peed peeing pis turd turds wop wops gyp gyps gypped perv pervs barf barfs narc wino winos honky dago dagoes darkie whitey pinko nympho bimbo bimbos busty ' +
  'balls arsed arsing bitchy crappy condom condoms sexpot sexily niggaz nookie boink tarty spliff homo homos coon coons fanny boner boners pimp pimps puke pukes puked snot fatso pissy ' +
  'eff effing').split(' '));
// Từ ẨN (người dùng chốt 04/12/2026, sau khi live bị TikTok giới hạn vì "Quấy rối và bắt nạt"): từ chê bai, chửi, bạo lực, xu hướng tính dục
// hay bị dùng để trêu. Là từ thật nên người gõ VẪN được điểm, nhưng chữ không bao giờ hiện lên màn (bảng gạch, "Từ thêm", "Còn nữa", ô Câu trả lời).
// Hiện đang áp cho Bricky (server.js). Thêm dần khi đọc nhật ký bình luận (npm run binh-luan).
const AN = new Set(('stupid stupider idiot idiots idiocy idiotic moron morons moronic loser losers dumb dumber dumbest dumbo dummy dummies ' +
  'berk berks baldy runt runts rube rubes cad cads ' +
  'dork dorks dorky dweeb dweebs nerd nerds nerdy jerk jerks freak freaks freaky creep creeps creepy psycho psychos weirdo weirdos ' +
  'ugly uglier ugliest hideous fatty fatties fat fats fatter fattest obese lame lamer lamest suck sucks sucked sucker suckers sucky ' +
  'trash trashy scum scummy scumbag pathetic useless worthless clown clowns bozo bozos noob noobs twit twits nitwit nitwits dimwit dimwits ' +
  'halfwit imbecile cretin cretins dope dopey airhead slob slobs coward cowards wimp wimps wimpy crybaby sissy sissies brat brats ' +
  'loony loonies lunatic lunatics nutcase nutjob crazy crazier insane maniac maniacs liar liars cheat cheats cheater cheaters fool fools foolish ' +
  'shame shameful shameless disgrace pig pigs swine kill kills killed killer killers killing murder murders die dies died dying dead death deaths ' +
  'suicide stab stabs stabbed hate hates hated hater haters hatred gay gays queer queers lesbian lesbians bully bullies bullied').split(' '));
const ROMAN = /^m{0,3}(cm|cd|d?c{0,3})(xc|xl|l?x{0,3})(ix|iv|v?i{0,3})$/; // 'mix' trùng dạng số La Mã nhưng là từ thật

let sp = null;
function load() {
  if (sp) return sp;
  const nspell = require('nspell');
  const dir = path.join(__dirname, 'node_modules', 'dictionary-en'); // gói ESM-only nên đọc thẳng file .aff/.dic
  sp = nspell(fs.readFileSync(path.join(dir, 'index.aff')), fs.readFileSync(path.join(dir, 'index.dic')));
  return sp;
}

// w: chữ thường a–z, từ 2 chữ cái trở lên
exports.isWord = (w) => /^[a-z]{2,30}$/.test(w) && !BLOCK.has(w) && !OFFENSIVE.has(w) && load().correct(w);
// Săn từ: "từ có nghĩa" để chấm điểm = từ điển nhận, từ 3 chữ cái, có nguyên âm, không phải chữ viết tắt / số La Mã / từ thô.
exports.isPlayable = (w) => w.length >= 3 && /[aeiouy]/.test(w) && !BO.has(w) && !THO.has(w) && !MILD.has(w) && (w === 'mix' || !ROMAN.test(w)) && exports.isWord(w);
exports.BO = BO;
exports.THO = THO;
exports.isOffensive = (w) => OFFENSIVE.has(w);
exports.BAD_IN_GRID = BAD_IN_GRID; // từ không được mọc ra trên bảng chữ Săn từ (san-tu.js) và trong các bộ đề dựng sẵn
exports.isHidden = (w) => AN.has(w) || cam().tu.has(w); // tính điểm ngầm, không hiện chữ lên màn (kể cả tu_en trong data/tu-cam.json)
// Từ không được hiện lên màn dưới bất kỳ dạng nào: tục (OFFENSIVE), nhạy cảm nhẹ (MILD), thô (THO), ẩn (AN)
exports.isBanned = (w) => AN.has(w) || BAD_IN_GRID.has(w) || THO.has(w) || cam().tu.has(w);

// ---- Che từ cấm trong bình luận hiện lên màn (ô Câu trả lời), người dùng chốt 04/12/2026: mỗi từ / cụm cấm thành ***** ----
// Tiếng Việt viết có dấu: so nguyên dấu, để không che nhầm từ thường (cho ≠ chó, đi ≠ đĩ, các ≠ cặc, buổi ≠ buồi).
// 'cút' không để đứng một mình: "trứng cút" là món ăn (tên người xem "Bánh Tráng Trứng Cút" bị che nhầm 04/12) → chỉ che cụm "cút đi"…
const VN_TU = new Set('đm đmm đcm đcmm đcmn đkm đkmm địt đụ đéo lồn buồi cặc đĩ cứt ngu đần điếm đù'.split(' '));
// Viết tắt / không dấu chỉ dùng để chửi (so sau khi bỏ dấu, đ → d)
const VN_TAT = new Set(('dm dmm dcm dcmm dcmn dkm dkmm cmm cmn dmn vcl vkl vcc vl vlz vloz loz lozz cc cl clm clgt dit ditme dume duma dmay dme ' +
  'occho cak kac').split(' '));
// Cụm từ: có dấu (so nguyên dấu) và không dấu (so sau khi bỏ dấu)
const VN_CUM = new Set(['óc chó', 'đồ chó', 'thằng chó', 'súc vật', 'súc sinh', 'khốn nạn', 'mất dạy', 'mẹ mày', 'bố mày', 'rác rưởi', 'óc lợn', 'óc heo',
  'óc bò', 'não tôm', 'đầu buồi', 'mặt lồn', 'con đĩ', 'đồ đĩ', 'đụ má', 'đụ mẹ', 'địt mẹ', 'vãi lồn', 'đù má', 'chết đi', 'chết mẹ', 'câm mồm', 'câm miệng',
  'im mồm', 'đồ khốn', 'thằng khốn', 'đồ điên', 'thằng điên', 'con điên', 'đồ rác',
  'địt con mẹ', 'đụ con mẹ', 'con mẹ mày', 'đĩ mẹ mày', 'địt mẹ mày', 'cút đi', 'cút ngay', 'cút mẹ', 'cút xéo', 'cút đê']);
const VN_CUM_A = new Set(['oc cho', 'suc vat', 'suc sinh', 'khon nan', 'mat day', 'dit me', 'du ma', 'du me', 'vai lon', 'cam mom', 'im mom', 'dau buoi', 'mat lon']);
// Tiếng Anh viết dính / biến thể (fucking, bullshit, dickhead…): chứa gốc tục là che
const EN_GOC = /fuck|shit|bitch|cunt|dick|nigg|fagg|whore|slut|asshole|bastard|motherf/;
const fold = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/gi, 'd').toLowerCase();

// ---- Danh sách cấm dự đoán: data/tu-cam.json (07/12/2026, sau lần live bị giới hạn vì tên người xem). Sửa file là có hiệu lực
// sau vài giây, không cần bật lại server. Cách ghi: xem _ghi_chu trong file. ----
const CAM_FILE = path.join(__dirname, 'data', 'tu-cam.json');
let CAM = { at: 0, m: null, tu: new Set(), cum: new Map(), cumA: new Map(), mau: [], chuoi: [] };
const toksOf = (p) => String(p).normalize('NFC').toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
function cam() {
  const now = Date.now();
  if (now - CAM.at < 3000) return CAM;
  CAM.at = now;
  let m = null;
  try { m = fs.statSync(CAM_FILE).mtimeMs; } catch {}
  if (m === CAM.m) return CAM;
  try {
    const j = m == null ? {} : JSON.parse(fs.readFileSync(CAM_FILE, 'utf8'));
    // cụm → Map(chữ đầu → [dãy chữ]) để so nhanh theo từng vị trí
    const index = (list, f) => { const M = new Map(); for (const p of list) { const t = toksOf(p).map(f); if (t.length) (M.get(t[0]) || M.set(t[0], []).get(t[0])).push(t); } return M; };
    const groups = j.nhom || [];
    CAM = {
      at: now, m,
      tu: new Set((j.tu_en || []).map((w) => String(w).toLowerCase())),
      cum: index(groups.flatMap((g) => g.cum || []), (x) => x),
      cumA: index(groups.flatMap((g) => g.khong_dau || []), fold),
      mau: (j.mau || []).map((x) => { try { return { re: new RegExp(x.re, 'gu'), a: !!x.khong_dau }; } catch { console.log(`⚠️ tu-cam.json: mẫu hỏng ${x.re}`); return null; } }).filter(Boolean),
      chuoi: (j.chuoi || []).map((x) => String(x).normalize('NFC')).filter(Boolean),
    };
  } catch (e) {
    CAM.m = m; // file hỏng: giữ danh sách cũ, không đọc lại tới khi file đổi
    console.log(`⚠️ Không đọc được data/tu-cam.json: ${e.message}`);
  }
  return CAM;
}
exports.cam = cam;
// Chữ kiểu giả chữ Latin trong tên (chữ Trung 匚卂…, Kirin а е о, Hy Lạp α ο, chữ toán 𝐀𝐁 qua NFKC) quy về chữ Latin để so.
// Chỉ dùng để so; chữ hiện trên màn vẫn là chữ gốc (hoặc ***** nếu khớp).
const GIA = {
  '卂': 'a', '乃': 'b', '匚': 'c', 'ᗪ': 'd', '刀': 'd', '乇': 'e', '千': 'f', 'Ꮆ': 'g', '卄': 'h', '丨': 'i', 'ﾌ': 'j', 'Ҝ': 'k', 'ㄥ': 'l', '爪': 'm',
  '几': 'n', 'ㄖ': 'o', '卩': 'p', 'Ɋ': 'q', '尺': 'r', '丂': 's', 'ㄒ': 't', '丁': 't', 'ㄩ': 'u', 'ᐯ': 'v', '山': 'w', '乂': 'x', 'ㄚ': 'y', '乙': 'z',
  'а': 'a', 'в': 'b', 'с': 'c', 'е': 'e', 'һ': 'h', 'і': 'i', 'ј': 'j', 'к': 'k', 'м': 'm', 'н': 'h', 'о': 'o', 'р': 'p', 'ѕ': 's', 'т': 't', 'у': 'y', 'х': 'x',
  'α': 'a', 'β': 'b', 'ε': 'e', 'ι': 'i', 'κ': 'k', 'ν': 'v', 'ο': 'o', 'ρ': 'p', 'τ': 't', 'υ': 'u', 'χ': 'x',
};
const thuong = (w) => {
  const k = w.normalize('NFKC').toLowerCase();
  return /^[\p{Script=Latin}\p{N}]+$/u.test(k) ? k.normalize('NFC') : [...k].map((c) => GIA[c] || c).join('').normalize('NFC');
};
const tokBad = (low, a) => (/^[a-z]+$/.test(low) && (exports.isBanned(low) || EN_GOC.test(low))) || VN_TU.has(low) || VN_TAT.has(a);
exports.che = (text) => {
  const s = String(text || '').normalize('NFC').replace(/\u{1F595}[\u{1F3FB}-\u{1F3FF}]?/gu, '*****'); // 🖕
  const T = [...s.matchAll(/[\p{L}\p{N}]+/gu)].map((m) => { const low = thuong(m[0]); return { i: m.index, j: m.index + m[0].length, n: m[0].length, low, a: fold(low) }; });
  const hit = T.map((x) => tokBad(x.low, x.a));
  for (let k = 0; k < T.length; k++) {
    for (const n of [3, 2]) {
      const seg = T.slice(k, k + n);
      if (seg.length < n) continue;
      if (VN_CUM.has(seg.map((x) => x.low).join(' ')) || VN_CUM_A.has(seg.map((x) => x.a).join(' '))) for (let q = k; q < k + n; q++) hit[q] = true;
    }
  }
  // data/tu-cam.json: cụm có dấu, cụm không dấu, từ tiếng Anh, mẫu, chuỗi thô
  const C = cam();
  for (let k = 0; k < T.length; k++) {
    for (const [M, f] of [[C.cum, 'low'], [C.cumA, 'a']]) {
      for (const seq of M.get(T[k][f]) || []) {
        if (k + seq.length <= T.length && seq.every((w, q) => T[k + q][f] === w)) for (let q = k; q < k + seq.length; q++) hit[q] = true;
      }
    }
  }
  if (C.mau.length && T.length) {
    for (const f of ['low', 'a']) {
      let str = '';
      const at = T.map((x) => { const p = str.length; str += (str ? ' ' : '') + x[f]; return p + (p ? 1 : 0); });
      for (const { re, a } of C.mau) {
        if ((f === 'a') !== a) continue;
        for (const m of str.matchAll(re)) {
          const b = m.index, e = m.index + m[0].length;
          T.forEach((x, q) => { if (at[q] < e && at[q] + x[f].length > b) hit[q] = true; }); // dấu cách đầu / cuối của mẫu không tính là chạm chữ bên cạnh
        }
      }
    }
  }
  for (const c of C.chuoi) {
    for (let p = s.indexOf(c); p >= 0; p = s.indexOf(c, p + c.length)) T.forEach((x, q) => { if (x.i < p + c.length && x.j > p) hit[q] = true; });
  }
  // chữ rời để lách lọc: "đ.m", "v c l", "f u c k"
  for (let k = 0; k < T.length;) {
    let e = k;
    while (T[e].n === 1 && e + 1 < T.length && T[e + 1].n === 1 && T[e + 1].i - T[e].j <= 2) e++;
    if (e > k) {
      const run = T.slice(k, e + 1);
      if (tokBad(run.map((x) => x.low).join(''), run.map((x) => x.a).join(''))) for (let q = k; q <= e; q++) hit[q] = true;
    }
    k = e + 1;
  }
  let out = '', pos = 0;
  for (let q = 0; q < T.length; q++) {
    if (!hit[q]) continue;
    let e = q; // các từ cấm liền nhau gộp thành một *****
    while (e + 1 < T.length && hit[e + 1] && /^[\s.,_*\-]*$/.test(s.slice(T[e].j, T[e + 1].i))) e++;
    out += s.slice(pos, T[q].i) + '*****';
    pos = T[e].j;
    q = e;
  }
  return out + s.slice(pos);
};
exports.load = load;
