# Corta a narração por frase, encaixa cada frase no início da cena dela, junta a trilha e coloca no vídeo.
# uso: python audio/mixar.py   (precisa de audio/voz.mp3, audio/musica.mp3 e out/video.mp4)
import subprocess, re, pathlib, numpy as np
from faster_whisper import WhisperModel

A = pathlib.Path("audio")
DUR = 1205 / 30
# (primeira palavra da frase, início da cena em s, fim da janela em s)
FRASES = [("voc", 0.1, 4.8), ("o", 4.8, 9.4), ("imagina", 9.4, 17.2), ("com", 17.2, 24.4),
          ("sem", 24.4, 29.6), ("pare", 29.6, 35.8), ("omni", 35.8, 40.0)]

def ff(*a): subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *a], check=True)

pcm = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(A / "voz.mp3"), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
segs, _ = WhisperModel("small", device="cpu", compute_type="int8").transcribe(np.frombuffer(pcm, np.float32), language="pt", word_timestamps=True)
ws = [(re.sub(r"[^\wà-ú]", "", w.word.lower()), w.start, w.end) for s in segs for w in s.words]
print(" ".join(f"{w}@{s:.2f}" for w, s, _ in ws))
total = ws[-1][2] + 0.3

# começo de cada frase, na ordem; "o" só conta depois de uma pausa (início de frase)
inicios, i = [], 0
for alvo, *_ in FRASES:
    while not ws[i][0].startswith(alvo) or (alvo == "o" and len(ws[i][0]) == 1 and ws[i][1] - ws[i - 1][2] < 0.15): i += 1
    inicios.append(ws[i][1]); i += 1
# o whisper às vezes marca a palavra atrasada (cortou o "Om" de "Omni"): corta sempre no silêncio antes da frase
log = subprocess.run(["ffmpeg", "-i", str(A / "voz.mp3"), "-af", "silencedetect=n=-35dB:d=0.1", "-f", "null", "-"], capture_output=True, text=True).stderr
sil = list(zip(map(float, re.findall(r"silence_start: ([\d.]+)", log)), map(float, re.findall(r"silence_end: ([\d.]+)", log))))
total = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(A / "voz.mp3")], capture_output=True, text=True).stdout)  # até o fim do arquivo: não corta o "direct"
fins = []
for k in range(1, len(inicios)):
    perto = [s for s in sil if abs(s[1] - inicios[k]) < 0.7 and s[0] > inicios[k - 1]]
    if perto:  # silêncio mais próximo do início que o whisper deu
        s0, s1 = min(perto, key=lambda s: abs(s[1] - inicios[k]))
        inicios[k] = s1 - 0.06
        fins.append(s0 + 0.06)
    else:  # sem pausa clara: confia no whisper
        inicios[k] -= 0.05
        fins.append(inicios[k])
fins.append(total)

partes = []
for k, ((_, t0, t1), a, b) in enumerate(zip(FRASES, inicios, fins)):
    dur = b - a
    vel = max(1.0, dur / (t1 - t0 - 0.15))
    assert vel <= 1.2, f"frase {k} longa demais: {dur:.2f}s para {t1 - t0:.2f}s"
    ff("-ss", f"{max(0, a - 0.04):.3f}", "-to", f"{b:.3f}", "-i", str(A / "voz.mp3"), "-af", f"atempo={vel:.3f},adelay={int(t0 * 1000)}:all=1", "-ar", "48000", "-ac", "2", str(A / f"f{k}.wav"))
    partes.append(A / f"f{k}.wav")
    print(f"frase {k}: {dur:.2f}s em janela de {t1 - t0:.2f}s, velocidade {vel:.2f}")

ins = sum([["-i", str(p)] for p in partes], [])
ff(*ins, "-filter_complex", f"amix=inputs={len(partes)}:normalize=0,apad,atrim=0:{DUR},loudnorm=I=-15:TP=-1.5", "-ar", "48000", str(A / "voz_linha.wav"))
ff("-i", str(A / "musica.mp3"), "-af", f"atrim=0:{DUR},afade=t=in:d=0.3,afade=t=out:st={DUR - 1.8}:d=1.8,loudnorm=I=-23:TP=-3", "-ar", "48000", "-ac", "2", str(A / "musica_linha.wav"))
ff("-i", str(A / "voz_linha.wav"), "-i", str(A / "musica_linha.wav"), "-filter_complex", "amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9", "-ar", "48000", str(A / "mix.wav"))
ff("-i", "out/video.mp4", "-i", str(A / "mix.wav"), "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "out/video_com_voz.mp4")
print("ok out/video_com_voz.mp4")
