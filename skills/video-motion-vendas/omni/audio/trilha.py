# Trilha de fundo alegre feita por código (sem crédito do ElevenLabs): Dó maior, C-G-Am-F, 112 BPM.
# uso: python audio/trilha.py  -> audio/musica.mp3
import numpy as np, subprocess, wave

SR, BPM, DUR = 44100, 112, 41.0
B = 60 / BPM
N = int(SR * DUR)
mix = np.zeros((N, 2))
rng = np.random.default_rng(7)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)

def put(sig, t, pan=0.0, g=1.0):
    i = int(t * SR)
    if i >= N: return
    sig = sig[: N - i] * g
    mix[i:i + len(sig), 0] += sig * (1 - pan) ** 0.5
    mix[i:i + len(sig), 1] += sig * (1 + pan) ** 0.5

def tone(f, d, harm=(1, .5, .25, .12), dec=None, att=0.005):
    t = np.arange(int(d * SR)) / SR
    s = sum(a * np.sin(2 * np.pi * f * (k + 1) * t) for k, a in enumerate(harm))
    env = np.minimum(t / att, 1) * (np.exp(-t / dec) if dec else np.minimum((d - t) / 0.08, 1).clip(0, 1))
    return s * env

def noise(d, dec, hp=True):
    n = rng.standard_normal(int(d * SR))
    if hp: n = np.diff(n, prepend=0)  # tira o grave: chiado brilhante
    return n * np.exp(-np.arange(len(n)) / SR / dec)

kick_t = np.arange(int(0.3 * SR)) / SR
KICK = np.sin(2 * np.pi * np.cumsum(45 + 90 * np.exp(-kick_t / 0.03)) / SR) * np.exp(-kick_t / 0.12)

# acordes (MIDI): C, G, Am, F
CH = [[60, 64, 67], [55, 59, 62, 67], [57, 60, 64], [53, 57, 60, 65]]
ROOT = [36, 43, 45, 41]
ARP = [0, 1, 2, 1, 0, 2, 1, 2]
bars = int(DUR / (4 * B)) + 1
for b in range(bars):
    t0 = b * 4 * B
    c = CH[b % 4]
    for m in c:  # pad macio
        put(tone(hz(m), 4 * B, harm=(1, .3, .1), att=0.25), t0, pan=rng.uniform(-.3, .3), g=0.05)
    for k in range(8):  # dedilhado em colcheias, uma oitava acima
        m = sorted(c)[ARP[k] % len(c)] + 12
        put(tone(hz(m), 0.4, harm=(1, .6, .3, .15, .08), dec=0.12), t0 + k * B / 2, pan=0.35 if k % 2 else -0.35, g=0.11)
    if b == 0: continue  # 1º compasso só harmonia, depois entra a batida
    for k in range(8):  # baixo
        put(tone(hz(ROOT[b % 4]), B / 2, harm=(1, .35, .1), dec=0.18), t0 + k * B / 2, g=0.22 if k % 2 == 0 else 0.13)
    for k in range(4):
        put(KICK, t0 + k * B, g=0.45)
        put(noise(0.05, 0.015), t0 + k * B + B / 2, pan=0.2, g=0.05)  # chimbal no contratempo
        if k in (1, 3): put(noise(0.25, 0.06, hp=False) * 0.6 + noise(0.25, 0.04), t0 + k * B, g=0.10)  # palma
    if b % 4 == 3:  # brilho no fim de cada volta
        for j, m in enumerate([72, 76, 79, 84]):
            put(tone(hz(m), 0.6, harm=(1, .2), dec=0.25), t0 + 3 * B + j * B / 4, g=0.07)

mix /= np.abs(mix).max() * 1.12
assert mix.shape[0] == N and np.abs(mix).max() < 1
with wave.open("audio/musica_bruta.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "audio/musica_bruta.wav", "-af",
                "aecho=0.8:0.5:60|120:0.18|0.1,highshelf=f=6000:g=-3,loudnorm=I=-16:TP=-1.5", "-b:a", "192k", "audio/musica.mp3"], check=True)
print("ok audio/musica.mp3")
