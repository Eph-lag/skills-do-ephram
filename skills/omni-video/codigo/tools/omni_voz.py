# Voz oficial da Omni (VoiceStudio "Ephram Omni") para um Reels: gera, corta o "Bem.", aplica o acabamento e salva palavras.json.
# uso: python tools/omni_voz.py <nome> "<texto>"   -> public/<nome>/voz.wav + palavras.json (regras: omni-cerebro, Produção de vídeo)
import json, subprocess, sys, urllib.request, pathlib, re
import numpy as np
from faster_whisper import WhisperModel

nome, texto = sys.argv[1], sys.argv[2]
out = pathlib.Path("public") / nome; out.mkdir(parents=True, exist_ok=True)
req = urllib.request.Request("http://localhost:3900/v1/audio/speech", method="POST", headers={"Content-Type": "application/json; charset=utf-8"},
    data=json.dumps({"model": "tts-1", "voice": "e8a2f9b5", "input": "Bem. " + texto, "response_format": "wav"}, ensure_ascii=False).encode("utf-8"))
if "--nova" in sys.argv or not (out / "bruto.wav").exists(): (out / "bruto.wav").write_bytes(urllib.request.urlopen(req, timeout=600).read())

modelo = WhisperModel("small", device="cpu", compute_type="int8")
def palavras(wav):
    # o av deste PC não decodifica: o ffmpeg entrega o áudio pronto
    pcm = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(wav), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    segs, _ = modelo.transcribe(np.frombuffer(pcm, np.float32), language="pt", word_timestamps=True, initial_prompt=texto)
    return [{"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2)} for s in segs for w in s.words]

# corta no fim do 1º silêncio de 180 ms (depois do "Bem."), como manda a lição de 2026-11-30
log = subprocess.run(["ffmpeg", "-i", str(out / "bruto.wav"), "-af", "silencedetect=n=-35dB:d=0.18", "-f", "null", "-"], capture_output=True, text=True).stderr
fins = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
corte = next(x for x in fins if x > 0.3) - 0.06
FILTRO = ("highpass=f=90,afftdn=nf=-30:nr=10:tn=1,equalizer=f=300:t=q:w=1.2:g=-5,equalizer=f=550:t=q:w=1.5:g=-2,"
          "equalizer=f=3500:t=q:w=1:g=3,highshelf=f=8000:g=2,silenceremove=stop_periods=-1:stop_duration=0.2:stop_threshold=-35dB:stop_silence=0.12,"
          "loudnorm=I=-16:TP=-1.5")
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", str(corte), "-i", str(out / "bruto.wav"), "-af", FILTRO, "-ar", "48000", str(out / "voz.wav")], check=True)

ws = palavras(out / "voz.wav")
(out / "palavras.json").write_text(json.dumps(ws, ensure_ascii=False), encoding="utf-8")
norm = lambda t: re.sub(r"[^\wà-ú ]", "", t.lower()).split()
ouvido, esperado = norm(" ".join(w["w"] for w in ws)), norm(texto)
print("IGUAL" if ouvido == esperado else f"DIFERENTE\nouvido:   {' '.join(ouvido)}\nesperado: {' '.join(esperado)}")
print(f"duração ~{ws[-1]['e']:.1f}s")
for w in ws: print(f"{w['s']:6.2f} {w['w']}")
