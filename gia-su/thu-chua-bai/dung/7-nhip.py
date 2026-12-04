# Bước 7 (python của mlx-whisper, có numpy + scipy): dựng bản "học từ theo nhịp" cho trang nhip.html.
#   ~/.venvs/whisper/bin/python -I 7-nhip.py <bài.json> <thư mục tạm> [--beat <file nhạc>] [--lech <giây>] [--doc]
# Vào: <tạm>/NN.mp3 (câu tiếng Anh, lấy bằng 4-en.js), NN = số bước trong bài. Bước có "im": true thì không đọc, chỉ hiện chữ đúng phách
#      (người dùng chốt 03/12/2026: bản theo nhịp KHÔNG đọc tiếng Việt).
# Mỗi bước nằm ở ô nhịp "o" (ô 0 là ô dạo đầu). Có hai cách đặt giọng:
#   - "hat": "âm:bước:dài:nốt …" → HÁT (người dùng chê bản đọc "ngang, không có tone" 03/12/2026). Mỗi âm tiết một mục: bước = vị trí trong ô
#     tính theo nốt móc kép (0–15, số âm = lấy đà từ ô trước), dài = số móc kép, nốt = tên nốt (C4, A3, F#4). Âm tiết chưa hết từ thì thêm "-"
#     (dead-:0:2:E4 line:2:4:C4; máy chia âm tiết lệch thì thêm mục thứ 5 = phần của chữ mà âm tiết đó chiếm, vd de-:11:1:x:0.3). Nốt "x" = âm tiết đó RAP (người dùng muốn 03/12/2026: từ khoá thì hát, phần giải thích + ví dụ thì rap): chỉ ép vào
#     ô nhịp, cao độ theo giọng đọc nhưng dẹt và trầm hơn ("rap": {"det", "ha"} trong bài), âm rơi đúng phách to hơn, không kéo dài quá 1,35 lần
#     nên giữa các chữ có khe ngắt. Câu rap không có vọng. Tách âm tiết theo mốc chữ của Whisper, ép nốt bằng dung/7-hat.py (python ~/.venvs/hat, đổi bằng biến HAT_PY).
#   - không có "hat" (hoặc chạy kèm --doc): ĐỌC, đặt đầu câu vào phách "phach"; có "vua" thì kéo nhẹ (0,85–1,18 lần) cho dài đúng số phách đó.
# Beat: mặc định tự tổng hợp bằng mã (trống + bass + phím, vòng Am7 – Fmaj7 – Cmaj9 – G6, không vướng bản quyền). Có --beat thì dùng file đó:
#      "bpm" trong bài phải đúng với file, --lech là giây từ đầu file tới phách 1 đầu tiên, và nốt trong "hat" phải viết lại theo giọng của beat.
# Ra: am/<bài>/nhip.m4a (giọng + beat đã trộn) và <bài>.data.js (mốc giờ cho trang).
import sys, json, os, re, subprocess, tempfile, wave
import numpy as np
from scipy import signal

SR = 48000
a = sys.argv[1:]
lay = lambda k, md=None: a[a.index(k) + 1] if k in a else md
bai_f, tam = a[0], a[1]
BEAT, LECH, CHI_DOC = lay("--beat"), float(lay("--lech", 0)), "--doc" in a
HAT_PY = os.path.expanduser(os.environ.get("HAT_PY", "~/.venvs/hat/bin/python"))
DAY = os.path.dirname(os.path.abspath(__file__)); GOC = os.path.dirname(DAY)
ten = os.path.basename(bai_f)[:-5]
bai = json.load(open(bai_f, encoding="utf-8"))
PH = 60 / bai["bpm"]; O = 4 * PH; B16 = PH / 4; TONG = bai["so_o"] * O; N = int(TONG * SR)
NAY = 0.14  # bước lẻ (móc kép lẻ) trễ 14% cho có độ nảy; trống và giọng hát dùng chung
buoc_giay = lambda s: (s + (NAY if s % 2 else 0)) * B16
rng = np.random.default_rng(7)

def doc(f, sr=SR):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)
def ghi(f, x, sr=SR):
    with wave.open(f, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((np.clip(x, -1, 1) * 32767).astype("<i2").tobytes())
def cat(x):  # bỏ khoảng lặng đầu/cuối để tiếng bắt đầu đúng phách
    b = np.abs(x); i = np.where(b > 0.04 * b.max())[0]
    y = x[max(0, i[0] - int(.006 * SR)): min(len(x), i[-1] + int(.07 * SR))].copy()
    k1, k2 = int(.004 * SR), int(.04 * SR)
    y[:k1] *= np.linspace(0, 1, k1); y[-k2:] *= np.linspace(1, 0, k2)
    return y
def keo(x, he):  # he > 1: nhanh hơn. Giữ cao độ (atempo)
    with tempfile.TemporaryDirectory() as d:
        ghi(f"{d}/a.wav", x)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{d}/a.wav", "-af", f"atempo={he:.4f}", f"{d}/b.wav"], check=True)
        return doc(f"{d}/b.wav")
rms = lambda x: float(np.sqrt(np.mean(x ** 2)) + 1e-9)
SOS_GIONG = signal.butter(2, 110, "highpass", fs=SR, output="sos")
NOT = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
def midi(s): m = re.fullmatch(r"([A-G])(#|b)?(-?\d)", s); return 12 * (int(m[3]) + 1) + NOT[m[1]] + {"#": 1, "b": -1, None: 0}[m[2]]

import mlx_whisper
tmp = tempfile.mkdtemp(prefix="nhip-")
nguon, moc_chu = {}, {}
def lay_nguon(i, b):
    f = f"{tam}/{i:02d}.{'mp3' if b['l'] == 'en' else 'wav'}"
    if f not in nguon: nguon[f] = cat(signal.sosfilt(SOS_GIONG, doc(f)))
    return f, nguon[f]
def mocs(f, x, lang, so_chu):  # mốc (bắt đầu, hết) của từng chữ trong câu nguồn; không khớp số chữ thì trả None
    if so_chu == 1: return [(0.0, len(x) / SR)]
    if f not in moc_chu:
        ghi(f"{tmp}/w.wav", x / (np.abs(x).max() + 1e-9) * .8)
        r = mlx_whisper.transcribe(f"{tmp}/w.wav", path_or_hf_repo="mlx-community/whisper-large-v3-turbo", language=lang, condition_on_previous_text=False, word_timestamps=True)
        moc_chu[f] = [(float(q["start"]), float(q["end"])) for s in r["segments"] for q in s.get("words", [])]
    return moc_chu[f] if len(moc_chu[f]) == so_chu else None

# ---- Chọn quãng hát: dời cả giai điệu theo quãng tám sao cho gần cao độ thật của giọng nhất (ít méo nhất) ----
co_hat = [(i, b) for i, b in enumerate(bai["buoc"]) if b.get("hat") and not b.get("im")] if not CHI_DOC else []
QUANG = 0
if co_hat:
    fs = []
    for i, b in co_hat:
        f, x = lay_nguon(i, b)
        if f not in fs: fs.append(f); ghi(f"{tmp}/f0-{len(fs)}.wav", x)
    ra = subprocess.run([HAT_PY, f"{DAY}/7-hat.py", "--f0"] + [f"{tmp}/f0-{k + 1}.wav" for k in range(len(fs))], capture_output=True, text=True, check=True).stdout.split()
    giong_hz = float(np.median([float(v) for v in ra if float(v) > 0]))
    ds_not = [midi(m.split(":")[3]) for _, b in co_hat for m in b["hat"].split() if m.split(":")[3] != "x"] or [round(69 + 12 * np.log2(giong_hz / 440))]
    giua = float(np.median(ds_not)); giong_midi = 69 + 12 * np.log2(giong_hz / 440)
    QUANG = bai.get("quang", int(12 * round((giong_midi - giua) / 12)))
    print(f"giọng nguồn ~{giong_hz:.0f} Hz (nốt {giong_midi:.1f}); giai điệu giữa {giua:.0f}, {min(ds_not)}–{max(ds_not)} → dời {QUANG:+d} nửa cung")

# ---- Giọng: đặt từng câu vào lưới nhịp ----
giong = np.zeros(N + 2 * SR); kho = np.zeros(N + 2 * SR)  # kho = câu rap, không thêm vọng
for i, b in enumerate(bai["buoc"]):
    dau_o = b["o"] * O
    if b.get("im"):  # bước chỉ hiện chữ, không đọc (nghĩa tiếng Việt nảy lên đúng phách)
        b["luc"] = round(dau_o + (b.get("phach", 1) - 1) * PH, 3); b["het"] = round(b["luc"] + PH, 3)
        print(f"{i:2d} ô {b['o']} phách {b.get('phach', 1)} | không đọc | {b['t']}"); continue
    f, x = lay_nguon(i, b); tu = b["t"].split(); ghi_chu = ""; la_rap = False
    if b.get("hat") and not CHI_DOC:
        am = [m.split(":") for m in b["hat"].split()]  # [âm, bước, dài, nốt]
        nhom, cur = [], []  # gom âm tiết theo chữ
        for m in am:
            cur.append(m)
            if not m[0].endswith("-"): nhom.append(cur); cur = []
        assert len(nhom) == len(tu), f"bước {i}: 'hat' có {len(nhom)} chữ, 't' có {len(tu)} chữ"
        w = mocs(f, x, b["l"], len(tu))
        if w is None:  # Whisper tách khác số chữ: chia theo độ dài chữ
            dai = np.cumsum([0] + [len(t) + 1 for t in tu]) / sum(len(t) + 1 for t in tu) * (len(x) / SR)
            w = [(dai[k], dai[k + 1]) for k in range(len(tu))]; ghi_chu = " (mốc chữ chia đều)"
        w = [(p if k else 0.0, w[k + 1][0] if k + 1 < len(w) else len(x) / SR) for k, (p, q) in enumerate(w)]  # chữ nối liền nhau, không bỏ khe
        nang = np.convolve(x ** 2, np.ones(int(.02 * SR)) / int(.02 * SR), "same")
        khuon, chu, nen, chi_tiet = [], [], 0.0, []
        for (p, q), g in zip(w, nhom):
            if all(m[3] == "x" for m in g):  # chữ rap: bỏ khoảng lặng trước/sau chữ (chỗ ngắt hơi, dấu phẩy) để không nén cả khoảng lặng vào ô nhịp
                d = int(p * SR); co = np.where(nang[d:int(q * SR)] > .004 * nang.max())[0]
                if len(co): p, q = max(p, (d + co[0]) / SR - .01), min(q, (d + co[-1]) / SR + .02)
            bien = [p + (q - p) * k / len(g) for k in range(len(g) + 1)]
            ti = [float(m[4]) if len(m) > 4 else None for m in g]  # mục thứ 5 (tuỳ chọn): âm tiết này chiếm mấy phần của chữ (de-:11:1:x:0.3)
            if any(v is not None for v in ti):
                con = (1 - sum(v for v in ti if v is not None)) / max(1, sum(v is None for v in ti))
                bien = list(p + (q - p) * np.cumsum([0] + [con if v is None else v for v in ti]))
            for k in range(1, len(g) if all(v is None for v in ti) else 0):  # ranh giới hai âm tiết: chỗ tiếng nhỏ nhất quanh điểm chia đều
                d, c = int((bien[k] - .18 * (q - p)) * SR), int((bien[k] + .18 * (q - p)) * SR)
                bien[k] = (d + int(np.argmin(nang[d:c]))) / SR
            for k, m in enumerate(g):
                A = buoc_giay(int(m[1])); Z = buoc_giay(int(m[1]) + int(m[2])); rap = m[3] == "x"; to = 1.0
                if rap:  # rap: không ngân, âm rơi đúng phách thì nhấn, móc kép lẻ thì nhẹ
                    Z = min(Z, A + 1.35 * (bien[k + 1] - bien[k])); to = 1.25 if int(m[1]) % 4 == 0 else .88 if int(m[1]) % 2 else 1.0
                    nen = max(nen, (bien[k + 1] - bien[k]) / (Z - A)); chi_tiet.append(f"{m[0]} {bien[k + 1] - bien[k]:.2f}→{Z - A:.2f}")
                khuon.append({"a": round(bien[k], 4), "z": round(bien[k + 1], 4), "A": round(A, 4), "Z": round(Z, 4), "midi": None if rap else midi(m[3]) + QUANG, "to": to})
            chu.append((khuon[-len(g)]["A"], khuon[-1]["Z"]))
        ghi(f"{tmp}/in.wav", x / (np.abs(x).max() + 1e-9) * .8)
        json.dump({"am": khuon, "rap": bai.get("rap", {})}, open(f"{tmp}/k.json", "w"))
        r = subprocess.run([HAT_PY, f"{DAY}/7-hat.py", f"{tmp}/in.wav", f"{tmp}/k.json", f"{tmp}/out.wav"], capture_output=True, text=True)
        if r.returncode: sys.exit(f"7-hat.py lỗi ở bước {i}:\n{r.stderr[-800:]}")
        x = doc(f"{tmp}/out.wav"); luc = dau_o + khuon[0]["A"]
        if "--chi-tiet" in a and chi_tiet: print("      " + " | ".join(chi_tiet))
        b["chu"] = [[t, round(dau_o + p, 3), round(dau_o + q, 3)] for t, (p, q) in zip(tu, chu)]
        la_rap = sum(m[3] == "x" for m in am) > len(am) / 2
        kieu = ("rap " if la_rap else "hát ") + " ".join(m[3] for m in am) + (f" (nén nhanh nhất {nen:.2f} lần)" if nen else "") + ghi_chu
    else:
        he = 1.0
        if b.get("vua"):
            he = min(1.18, max(0.85, (len(x) / SR) / (b["vua"] * PH)))
            if abs(he - 1) > 0.02: x = keo(x, he)
        luc = dau_o + (b.get("phach", 1) - 1) * PH; kieu = f"đọc (kéo {he:.2f})"
        if b.get("viec") == "dong":
            w = mocs(f, nguon[f], b["l"], len(tu))
            if w is None or len(tu) == 1:
                dai = np.cumsum([0] + [len(t) + 1 for t in tu]) / sum(len(t) + 1 for t in tu) * (len(x) / SR); w = [(dai[k], dai[k + 1]) for k in range(len(tu))]
            else: w = [(p / he, q / he) for p, q in w]
            b["chu"] = [[t, round(luc + p, 3), round(luc + q, 3)] for t, (p, q) in zip(tu, w)]
    x = x * (0.15 / rms(x[np.abs(x) > .02 * np.abs(x).max()]))
    d = int(luc * SR); (kho if la_rap else giong)[d:d + len(x)] += x
    b["luc"], b["het"] = round(luc, 3), round(luc + len(x) / SR, 3)
    if b.get("viec") == "dong": b["hien"] = round(min(b.get("hien_o", b["o"]) * O, luc) - 0.25, 3)
    if b.get("an_o") is not None: b["an"] = round(b["an_o"] * O - 0.2, 3)
    print(f"{i:2d} ô {b['o']} | {luc:6.2f}–{b['het']:6.2f}s | {kieu} | {b['t']}")
# Vọng nhẹ theo nhịp (móc đơn chấm + nốt đen) cho giọng quyện vào beat
if co_hat:
    vong = signal.sosfilt(signal.butter(2, [300, 3200], "bandpass", fs=SR, output="sos"), giong)
    for tre, to in ((3 * B16, .2), (4 * B16 * 1.5, .1)):
        d = int(tre * SR); giong[d:] += vong[:-d] * to
giong = (giong + kho)[:N]

# ---- Beat ----
def beat_tong_hop():
    hz = lambda m: 440 * 2 ** ((m - 69) / 12)
    B = B16; y = np.zeros(N + SR)
    def dat(x, luc, to=1.0):
        d = int(luc * SR)
        if d < len(y): y[d:d + len(x)] += x[:len(y) - d] * to
    def kick():
        t = np.arange(int(.34 * SR)) / SR
        x = np.sin(2 * np.pi * np.cumsum(48 + 120 * np.exp(-t * 30)) / SR) * np.exp(-t * 8.5)
        k = int(.004 * SR); x[:k] += rng.standard_normal(k) * .25
        return x
    sos_sn = signal.butter(2, [1200, 9000], "bandpass", fs=SR, output="sos")
    sos_hh = signal.butter(4, 7500, "highpass", fs=SR, output="sos")
    def snare():
        t = np.arange(int(.24 * SR)) / SR
        return signal.sosfilt(sos_sn, rng.standard_normal(len(t))) * np.exp(-t * 20) * .9 + np.sin(2 * np.pi * 185 * t) * np.exp(-t * 26) * .55
    def hat(mo=False):
        t = np.arange(int((.32 if mo else .06) * SR)) / SR
        return signal.sosfilt(sos_hh, rng.standard_normal(len(t))) * np.exp(-t * (11 if mo else 75))
    def bass(f, dai):
        t = np.arange(int(dai * SR)) / SR
        x = (np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t) + .12 * np.sin(6 * np.pi * f * t)) * np.minimum(1, t / .006) * np.exp(-t * 2.6)
        k = int(.02 * SR); x[-k:] *= np.linspace(1, 0, k); return x
    def phim(ms, dai):  # tiếng phím điện mềm
        t = np.arange(int(dai * SR)) / SR; x = np.zeros(len(t))
        for m in ms:
            for f in (hz(m), hz(m) * 1.003):
                x += np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t) * np.exp(-t * 4) + .12 * np.sin(6 * np.pi * f * t) * np.exp(-t * 7)
        x *= np.minimum(1, t / .008) * np.exp(-t * 1.5) * (1 + .12 * np.sin(2 * np.pi * 4.5 * t))
        k = int(.03 * SR); x[-k:] *= np.linspace(1, 0, k); return x
    HOP = [([57, 60, 64, 67], 45), ([53, 57, 60, 64], 41), ([52, 55, 59, 62], 48), ([50, 55, 59, 64], 43)]  # Am7 – Fmaj7 – Cmaj9 – G6, nốt bass
    for o in range(bai["so_o"]):
        hop, goc = HOP[o % 4]; dau = o == 0
        luc = lambda s: o * O + buoc_giay(s)
        for s in ([0, 10] if dau else [0, 7, 10]): dat(kick(), luc(s), .9)
        for s in ([12] if dau else [4, 12]): dat(snare(), luc(s), .5)
        for s in range(0, 16, 2): dat(hat(), luc(s), .16)
        for s in (7, 15): dat(hat(), luc(s), .09)
        if o % 4 == 3: dat(hat(True), luc(14), .13)
        if not dau:
            for s, n in ((0, 6), (7, 3), (10, 4)): dat(bass(hz(goc), n * B), luc(s), .5)
        dat(phim(hop, 7 * B), luc(0), .1); dat(phim(hop, 5 * B), luc(10), .07)
    return signal.sosfilt(signal.butter(2, 11000, "lowpass", fs=SR, output="sos"), y[:N])

if BEAT:
    x = doc(BEAT)[int(LECH * SR):]
    beat = np.zeros(N); beat[:min(N, len(x))] = x[:N]
    k = int(1.2 * SR); beat[-k:] *= np.linspace(1, 0, k)
    ten_beat = os.path.basename(BEAT)
else: beat, ten_beat = beat_tong_hop(), "tự tổng hợp"
beat *= 0.075 / rms(beat)  # beat thấp hơn giọng khoảng 6 dB để vẫn nghe rõ từ
tron = np.tanh((giong + beat) * 1.6); tron *= 0.89 / np.abs(tron).max()

ra = os.path.join(GOC, "am", ten); os.makedirs(ra, exist_ok=True)
ghi(f"{tam}/giong.wav", giong); ghi(f"{tam}/beat.wav", beat / np.abs(beat).max() * .8); ghi(f"{tam}/nhip.wav", tron)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{tam}/nhip.wav", "-c:a", "aac", "-b:a", "192k", os.path.join(ra, "nhip.m4a")], check=True)
bai.update(file=f"{ten}/nhip.m4a", dai=round(TONG, 3), phach_giay=round(PH, 4), beat=ten_beat)
open(os.path.join(GOC, f"{ten}.data.js"), "w", encoding="utf-8").write(
    f"// File sinh ra từ {ten}.json bằng dung/7-nhip.py: đừng sửa tay.\nwindow.BAI = {json.dumps(bai, ensure_ascii=False, indent=1)};\n")
print(f"{ten}: {TONG:.2f} giây, {bai['so_o']} ô nhịp, {bai['bpm']} BPM, beat {ten_beat} → am/{ten}/nhip.m4a + {ten}.data.js")
