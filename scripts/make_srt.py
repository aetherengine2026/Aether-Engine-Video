import re
import subprocess
from faster_whisper import WhisperModel

subprocess.run(
    [
        "ffmpeg",
        "-y",
        "-i",
        "public/vo.mp3",
        "-ar",
        "16000",
        "-ac",
        "1",
        "-c:a",
        "pcm_s16le",
        "public/vo_16k.wav",
    ],
    check=True,
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL,
)

model = WhisperModel("small", device="cpu", compute_type="int8")
segs, _ = model.transcribe("public/vo_16k.wav", language="id", vad_filter=True)


def fmt_time(t: float) -> str:
    h = int(t // 3600)
    m = int((t % 3600) // 60)
    s = t % 60
    return f"{h:02d}:{m:02d}:{s:06.3f}".replace(".", ",")


replacements = [
    (r"\bnfp\b", "NFP"),
    (r"\bcpi\b", "CPI"),
    (r"\bppi\b", "PPI"),
    (r"\bfomc\b", "FOMC"),
    (r"\bxau ?usd\b", "XAUUSD"),
    (r"\baether engine\b", "Aether Engine"),
]

lines = []
idx = 1
for seg in segs:
    text = seg.text.strip()
    if not text:
        continue
    for pat, rep in replacements:
        text = re.sub(pat, rep, text, flags=re.IGNORECASE)
    lines.append(f"{idx}\n{fmt_time(seg.start)} --> {fmt_time(seg.end)}\n{text}\n")
    idx += 1

with open("public/subtitles.srt", "w", encoding="utf-8") as f:
    f.write("\n".join(lines))
