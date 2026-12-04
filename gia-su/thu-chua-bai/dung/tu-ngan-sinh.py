# Sinh nhiều lượt cho từng từ ngắn (VieNeu đọc từ 2 âm tiết rất nhanh và hay méo), để tu-ngan-nghe.py chấm rồi chọn lượt đọc rõ.
#   ~/.venvs/vieneu/bin/python tu-ngan-sinh.py <thư mục ra> <giọng> <số lượt> <từ>...
# Ra: <thư mục ra>/<số thứ tự từ>-<lượt>.wav và ds.json.
import sys, json, os, warnings
warnings.filterwarnings("ignore")
import numpy as np
from vieneu import Vieneu
from vieneu_utils.core_utils import trim_and_fade
ra, giong, n = sys.argv[1], sys.argv[2], int(sys.argv[3]); tu = sys.argv[4:]
os.makedirs(ra, exist_ok=True)
v = Vieneu(); sr = v.sample_rate; ds = []
for i, t in enumerate(tu):
    for k in range(n):
        temp = [0.8, 0.6, 0.8, 0.5, 0.7, 0.9][k % 6]
        w = trim_and_fade(np.asarray(v.infer(t + ".", voice=giong, temperature=temp), dtype=np.float32), sr)
        f = f"{ra}/{i}-{k}.wav"; v.save(w, f)
        ds.append({"i": i, "k": k, "file": f, "text": t, "giay": round(len(w) / sr, 2)})
        print(i, k, round(len(w) / sr, 2), t, flush=True)
json.dump({"sr": sr, "ds": ds}, open(f"{ra}/ds.json", "w"), ensure_ascii=False, indent=1)
