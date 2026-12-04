# Ép một câu ĐỌC thành câu HÁT (kiểu autotune): mỗi âm tiết được kéo cho vừa ô nhịp của nó và giữ đúng một nốt nhạc.
# Chạy bằng python có pyworld (~/.venvs/hat, tạo bằng: python3.12 -m venv ~/.venvs/hat && pip install numpy scipy pyworld "setuptools<81").
#   ~/.venvs/hat/bin/python 7-hat.py <vào.wav> <khuôn.json> <ra.wav>     7-nhip.py tự gọi lệnh này cho từng câu có "hat"
#   ~/.venvs/hat/bin/python 7-hat.py --f0 <wav>...                        in cao độ giữa (Hz) của từng file, để chọn quãng hát hợp giọng
# khuôn.json: {"am": [{"a": giây bắt đầu âm tiết trong file vào, "z": giây hết, "A": giây bắt đầu trong file ra, "Z": giây hết, "midi": nốt, "to": độ to}]}
# "midi": null → âm tiết đó RAP: chỉ ép vào ô nhịp, cao độ vẫn theo giọng đọc nhưng ép dẹt lại ("rap": {"det": 0–1, "ha": số nửa cung hạ xuống}).
# Cách làm (bộ phân tích giọng WORLD): tách giọng thành cao độ + màu giọng + hơi; thay cao độ bằng nốt cần hát (có luyến nhẹ giữa hai nốt
# liền nhau và rung nhẹ ở nốt dài), kéo dài phần nguyên âm cho đủ trường độ (giữ nguyên phụ âm đầu/cuối để còn nghe rõ chữ), rồi ghép lại.
import sys, json, wave
import numpy as np
import pyworld as pw

FP = 0.005  # giây mỗi khung phân tích
def doc(f):
    with wave.open(f) as w:
        sr = w.getframerate(); x = np.frombuffer(w.readframes(w.getnframes()), "<i2").astype(np.float64) / 32767
        return (x.reshape(-1, w.getnchannels()).mean(1) if w.getnchannels() > 1 else x), sr
def ghi(f, x, sr):
    with wave.open(f, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((np.clip(x, -1, 1) * 32767).astype("<i2").tobytes())
def cao_do(x, sr): return pw.harvest(x, sr, f0_floor=70, f0_ceil=520, frame_period=FP * 1000)

if sys.argv[1] == "--f0":
    for f in sys.argv[2:]:
        x, sr = doc(f); f0, _ = cao_do(x, sr); v = f0[f0 > 0]
        print(f"{np.median(v) if len(v) else 0:.1f}")
    sys.exit(0)

x, sr = doc(sys.argv[1]); kh = json.load(open(sys.argv[2], encoding="utf-8")); khuon = kh["am"]
DET, HA = kh.get("rap", {}).get("det", .5), kh.get("rap", {}).get("ha", -1.0)
f0, t = cao_do(x, sr)
co = np.where(f0 > 0)[0]  # cao độ nguồn tính bằng nốt (liền mạch, chỗ vô thanh nội suy) + cao độ giữa, dùng cho âm tiết rap
nguon_not = np.interp(np.arange(len(f0)), co, 69 + 12 * np.log2(f0[co] / 440)) if len(co) else np.full(len(f0), 50.0)
giua = float(np.median(nguon_not[co])) if len(co) else 50.0; sp = pw.cheaptrick(x, f0, t, sr); ap = pw.d4c(x, f0, t, sr)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
goc = min(k["A"] for k in khuon)
dai = max(k["Z"] for k in khuon) - goc; nf = int(dai / FP) + 2
vt = np.zeros(nf); f0r = np.zeros(nf); to = np.zeros(nf)  # vị trí khung nguồn (số thực), cao độ ra, độ to (0 ở chỗ nghỉ)
truoc = None
for k in sorted(khuon, key=lambda k: k["A"]):
    A, Z, a, z = k["A"] - goc, k["Z"] - goc, k["a"], k["z"]; Ts, Tt = z - a, Z - A
    i0, i1 = int(round(A / FP)), min(nf, int(round(Z / FP)))
    u = (np.arange(i0, i1) - i0) * FP
    if Tt > Ts:  # kéo dài: giữ phụ âm đầu + cuối ở tốc độ thật, chỉ kéo phần giữa (nguyên âm)
        h, g = min(.06, .3 * Ts), min(.05, .25 * Ts); Ms, Mt = Ts - h - g, Tt - h - g
        s = np.where(u < h, a + u, np.where(u < h + Mt, a + h + (u - h) * Ms / Mt, z - (Tt - u)))
    else: s = a + u * Ts / Tt
    vt[i0:i1] = np.clip(s / FP, 0, len(f0) - 1)
    if k.get("midi") is None:  # rap: giữ nét lên xuống của giọng đọc nhưng dẹt hơn và trầm hơn, không luyến, không rung
        f0r[i0:i1] = hz(giua + DET * (nguon_not[np.round(vt[i0:i1]).astype(int)] - giua) + HA); to[i0:i1] = k.get("to", 1)
        n = min(i1 - i0, 3); to[i1 - n:i1] *= np.linspace(1, .55, n); truoc = None; continue
    f = np.full(i1 - i0, float(k["midi"]))
    if truoc and abs(truoc[1] - A) < .03 and truoc[0] != k["midi"]:  # luyến từ nốt trước sang trong 45 ms
        n = min(len(f), int(.045 / FP)); f[:n] = truoc[0] + (k["midi"] - truoc[0]) * (np.arange(n) + 1) / n
    if Tt > .45: f += .22 * np.clip((u - .2) / .2, 0, 1) * np.sin(2 * np.pi * 5.5 * u)  # nốt dài: rung nhẹ sau 0,2 giây
    f0r[i0:i1] = hz(f); to[i0:i1] = k.get("to", 1)
    n = min(i1 - i0, 3); to[i1 - n:i1] *= np.linspace(1, .55, n)  # tách nhẹ hai âm tiết liền nhau
    truoc = (k["midi"], Z)
lo = np.floor(vt).astype(int); hi = np.minimum(lo + 1, len(f0) - 1); w = (vt - lo)[:, None]
spr = np.ascontiguousarray(sp[lo] * (1 - w) + sp[hi] * w); apr = np.ascontiguousarray(ap[lo] * (1 - w) + ap[hi] * w)
f0r = np.where(f0[np.round(vt).astype(int)] > 0, f0r, 0.0)  # chỗ nguồn là phụ âm vô thanh thì vẫn để vô thanh
y = pw.synthesize(f0r, spr, apr, sr, FP * 1000)
g = np.interp(np.arange(len(y)) / sr, np.arange(nf) * FP, to)
ghi(sys.argv[3], y * g, sr)
print(f"{len(khuon)} âm tiết, {dai:.2f}s, hữu thanh {100 * (f0r > 0).mean():.0f}%")
