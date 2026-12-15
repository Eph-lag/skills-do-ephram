# Tempo de cada palavra da voz -> palavras.json  [{"w","s","e"}]
# Uso: python tempos_palavras.py voz.wav palavras.json
# O áudio vai como array (ffmpeg), porque o av do faster-whisper quebra com alguns arquivos.
import json, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel

audio, saida = sys.argv[1], sys.argv[2]
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", audio, "-f", "f32le", "-ac", "1", "-ar", "16000", "-"],
                     capture_output=True, check=True).stdout
arr = np.frombuffer(raw, np.float32)
segs, _ = WhisperModel("small", device="cpu", compute_type="int8").transcribe(arr, language="pt", word_timestamps=True)
pal = [{"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2)} for s in segs for w in s.words]
json.dump(pal, open(saida, "w", encoding="utf-8"), ensure_ascii=False)
print(len(pal), "palavras")
