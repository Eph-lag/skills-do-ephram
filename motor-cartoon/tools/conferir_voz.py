"""Confere a pronúncia de narrações: transcreve com Whisper (small, CPU) e compara com o texto esperado.
Uso: python tools/conferir_voz.py arquivo.mp3 ["texto esperado"]   ou   python tools/conferir_voz.py --roteiro <nome>"""
import sys, json, os, re, subprocess, difflib
import numpy as np
from faster_whisper import WhisperModel
def ler(f):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768.0
norm = lambda t: re.sub(r"[^a-zà-ú0-9 ]", " ", t.lower()).split()
m = WhisperModel("small", device="cpu", compute_type="int8")
def conferir(f, esperado=""):
    seg, _ = m.transcribe(ler(f), language="pt")
    txt = " ".join(s.text for s in seg).strip()
    nota = difflib.SequenceMatcher(None, norm(esperado), norm(txt)).ratio() if esperado else None
    return txt, nota
if sys.argv[1] == "--roteiro":
    nome = sys.argv[2]; raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    rot = json.load(open(os.path.join(raiz, "src", "videos", nome, "roteiro.json"), encoding="utf-8"))
    ruins = []
    for c in rot["cenas"]:
        if not c.get("narracao", "").strip(): continue
        f = os.path.join(raiz, "public", nome, "voz", f"c{c['n']:02d}.mp3")
        txt, nota = conferir(f, c["narracao"])
        print(f"c{c['n']:02d} {nota:.2f} | {txt}")
        if nota < 0.8: ruins.append(c["n"])
    print("RUINS:", ruins)
else:
    txt, nota = conferir(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "")
    print(f"{nota if nota is None else round(nota,2)} | {txt}")
