# Chấm các lượt đọc của tu-ngan-sinh.py: Whisper chép lại từng lượt, in OK nếu khớp chữ. Từ nào dưới 3/5 lượt khớp thì nên đổi từ.
#   ~/.venvs/whisper/bin/python -I tu-ngan-nghe.py <thư mục ra của tu-ngan-sinh.py>
# Lưu ý: số đếm Whisper viết bằng chữ số ("Thứ Năm" → "Thứ 5") nên báo "--" dù đọc đúng.
import sys, json, re, mlx_whisper
d = sys.argv[1]; m = json.load(open(f"{d}/ds.json", encoding="utf-8"))
ch = lambda s: re.sub(r"[^\w\s]", "", s.lower()).strip()
for c in m["ds"]:
    r = mlx_whisper.transcribe(c["file"], path_or_hf_repo="mlx-community/whisper-large-v3-turbo", language="vi", condition_on_previous_text=False)
    c["nghe"] = r["text"].strip(); c["khop"] = ch(c["nghe"]) == ch(c["text"])
    print(c["i"], c["k"], c["giay"], "OK " if c["khop"] else "-- ", c["text"], "|", c["nghe"], flush=True)
json.dump(m, open(f"{d}/ds.json", "w"), ensure_ascii=False, indent=1)
