# Junta fundo.mp4 + nuvem (poses, boca com a voz) + legenda palavra por palavra + efeitos + voz -> video final
import json, math, os, random, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont

os.chdir(os.path.dirname(os.path.abspath(__file__)))
W, H, FPS = 1080, 1920, 30
SAIDA = sys.argv[1] if len(sys.argv) > 1 else "Contraponto - Fiuk.mp4"
DUR = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", "voz.wav"],
                           capture_output=True, text=True).stdout)
NF = round(DUR * FPS)

# ---------- personagem ----------
CENAS = [(0, "surpreso", "dir"), (4.8, "apontando", "esq"), (8.76, "bracos", "dir"), (12.5, "queixo", "esq"),
         (16.78, "apontando", "dir"), (20.58, "punho", "esq"), (24.12, "espiando", "dir"), (28.74, "cintura", "esq"),
         (31.86, "queixo", "dir"), (36.4, "surpreso", "esq"), (40.54, "punho", "centro"), (43.72, "bracos", "centro"),
         (49.42, "apontando", "dir")]
ALT = 560             # ~1/3 da altura com a margem
ESCALA_CENTRO = 1.35  # na opinião a nuvem cresce


def chroma(path):
    a = np.asarray(Image.open(path).convert("RGB")).astype(np.int16)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    verde = g - np.maximum(r, b)
    alpha = np.clip(255 - (verde - 40) * 4, 0, 255).astype(np.uint8)   # verde forte -> transparente
    g2 = np.minimum(g, np.maximum(r, b) + 10)                          # tira o reflexo verde da borda
    out = np.dstack([r, g2, b]).clip(0, 255).astype(np.uint8)
    im = Image.fromarray(np.dstack([out, alpha]), "RGBA")
    return im.crop(im.getbbox())


SPR = {}
for pose in {c[1] for c in CENAS}:
    for boca in ("aberta", "fechada"):
        im = chroma(f"poses/pose_{pose}_{boca}.png")
        r = ALT / im.height
        SPR[(pose, boca)] = im.resize((int(im.width * r), ALT), Image.LANCZOS)


def sprite(pose, lado, boca):
    im = SPR[(pose, boca)]
    # "apontando" aponta para a esquerda e "espiando" sai da borda esquerda: espelhar quando preciso
    if (pose == "apontando" and lado == "esq") or (pose == "espiando" and lado == "dir"):
        im = im.transpose(Image.FLIP_LEFT_RIGHT)
    return im


# boca: volume da voz por quadro
pcm = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", "voz.wav", "-f", "s16le", "-ac", "1", "-ar", "48000", "-"],
                                   capture_output=True).stdout, np.int16).astype(np.float32)
spf = 48000 // FPS
rms = np.array([np.sqrt(np.mean(pcm[i * spf:(i + 1) * spf] ** 2) + 1e-9) for i in range(NF)])
LIM = np.percentile(rms, 95) * 0.22
aberta = np.array([(rms[i] > LIM) and (i % 4 != 3) for i in range(NF)])  # abre e fecha mesmo em fala contínua

# ---------- legenda ----------
CORR = {"para": "PRA"}
pal = json.load(open("palavras.json", encoding="utf-8"))
LEG = []
i = 0
while i < len(pal):
    w, s = pal[i]["w"], pal[i]["s"]
    nxt = pal[i + 1]["w"] if i + 1 < len(pal) else ""
    w = CORR.get(w.strip(".,;:!?"), w)
    LEG.append([w.upper().strip(".,;:"), s, 0])
    i += 1
for k in range(len(LEG)):
    LEG[k][2] = LEG[k + 1][1] if k + 1 < len(LEG) else DUR
VERMELHAS = {"R$ 200", "CANTAR", "ADULTO", "ANDRESSA", "BBB", "3", "VIRADA", "FROTA", "PREÇO", "PROVADO", "OFICIAL",
             "DUAS", "CORPO", "ESCÂNDALO", "NEGÓCIO", "COMENTA"}
FLEG = ImageFont.truetype("C:/Windows/Fonts/impact.ttf", 150)
_cache = {}


def palavra_img(txt):
    if txt in _cache:
        return _cache[txt]
    cor = (235, 30, 30) if txt.strip("?!") in VERMELHAS else (255, 221, 0)
    d0 = ImageDraw.Draw(Image.new("RGBA", (10, 10)))
    x0, y0, x1, y1 = d0.textbbox((0, 0), txt, font=FLEG, stroke_width=12)
    im = Image.new("RGBA", (x1 - x0 + 80, y1 - y0 + 40))
    ImageDraw.Draw(im).text((40 - x0, 20 - y0), txt, font=FLEG, fill=cor, stroke_width=12, stroke_fill="black")
    sh = 0.22  # inclinada
    im = im.transform((int(im.width + sh * im.height), im.height), Image.AFFINE, (1, sh, -sh * im.height, 0, 1, 0),
                      Image.BICUBIC)
    if im.width > W - 40:
        r = (W - 40) / im.width
        im = im.resize((int(im.width * r), int(im.height * r)), Image.LANCZOS)
    _cache[txt] = im
    return im


# ---------- marca d'água ----------
MARCA = Image.new("RGBA", (W, 160))
ImageDraw.Draw(MARCA).text((W // 2, 110), "@CONTRAPONTO", font=ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 54),
                           anchor="mm", fill=(255, 255, 255, 235), stroke_width=4, stroke_fill=(0, 0, 0, 200))

# ---------- efeitos (2 a 4, só nas mudanças de assunto) ----------
EFEITOS = [(12.5, "flash"), (24.12, "luz"), (31.86, "flash"), (40.54, "glitch")]


def cena_em(t):
    c = CENAS[0]
    for x in CENAS:
        if t >= x[0]:
            c = x
    return c


def quadro(f):
    t = f / FPS
    fr = Image.new("RGBA", (W, H))
    fr.alpha_composite(MARCA, (0, 0))
    ini, pose, lado = cena_em(t)
    opin = lado == "centro"
    for txt, s, e in LEG:  # legenda no meio da tela, abaixo da imagem principal (não cobre rostos)
        if s <= t < e:
            im = palavra_img(txt)
            k = min(1.0, 0.8 + 0.2 * ((t - s) * FPS / 3))  # "pop" de entrada
            if k < 1:
                im = im.resize((max(1, int(im.width * k)), max(1, int(im.height * k))))
            cy = 1080 if opin else 1170
            fr.alpha_composite(im, ((W - im.width) // 2, cy - im.height // 2))
            break
    sp = sprite(pose, lado, "aberta" if aberta[f] else "fechada")
    esc = ESCALA_CENTRO if opin else 1.0
    if opin and ini == 40.54 and t - ini < 0.3:
        esc = 1.0 + (ESCALA_CENTRO - 1.0) * (t - ini) / 0.3   # cresce indo para o centro
    esc *= min(1.0, 0.88 + 0.12 * (t - ini) * FPS / 4)       # troca de pose com leve pulo
    if esc != 1.0:
        sp = sp.resize((int(sp.width * esc), int(sp.height * esc)), Image.LANCZOS)
    sp = sp.rotate(2.5 * math.sin(t * 7), resample=Image.BICUBIC, expand=True)  # balança de leve
    if lado == "dir":
        x = W - sp.width - 10
    elif lado == "esq":
        x = 0 if pose == "espiando" else 10
    else:
        x = (W - sp.width) // 2
    y = H - sp.height - 20
    if t < 0.6:  # entra deslizando de baixo no primeiro segundo
        y += int((1 - t / 0.6) ** 3 * (sp.height + 40))
    fr.alpha_composite(sp, (x, max(0, y)))
    for te, tipo in EFEITOS:
        dt = t - te
        if tipo == "flash" and 0 <= dt < 0.2:
            fr.alpha_composite(Image.new("RGBA", (W, H), (255, 255, 255, int(230 * (1 - dt / 0.2)))))
        elif tipo == "luz" and 0 <= dt < 0.4:
            barra = Image.new("RGBA", (W, H))
            db = ImageDraw.Draw(barra)
            cx = -400 + (W + 900) * dt / 0.4
            for j in range(9):
                a = int(170 * (1 - abs(j - 4) / 5))
                db.polygon([(cx + j * 22, 0), (cx + j * 22 + 22, 0), (cx + j * 22 + 22 - 500, H), (cx + j * 22 - 500, H)],
                           fill=(255, 240, 200, a))
            fr.alpha_composite(barra)
        elif tipo == "glitch" and 0 <= dt < 0.3:
            g = Image.new("RGBA", (W, H))
            dg = ImageDraw.Draw(g)
            rnd = random.Random(f)
            for _ in range(10):
                yy = rnd.randint(0, H)
                dg.rectangle((0, yy, W, yy + rnd.randint(8, 50)),
                             fill=rnd.choice([(0, 255, 255, 110), (255, 0, 200, 110), (255, 255, 255, 80)]))
            fr.alpha_composite(g)
    return fr


if __name__ == "__main__":
    vf = ("[0:v]rgbashift=rh=-24:bh=24:enable='between(t,40.54,40.84)'[b];"
          "[b][1:v]overlay=0:0:format=auto,format=yuv420p[v]")
    cmd = ["ffmpeg", "-v", "error", "-y", "-i", "fundo.mp4",
           "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
           "-i", "voz.wav", "-filter_complex", vf, "-map", "[v]", "-map", "2:a",
           "-c:v", "libx264", "-preset", "medium", "-crf", "19", "-c:a", "aac", "-b:a", "192k",
           "-movflags", "+faststart", "-shortest", SAIDA]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for f in range(NF):
        p.stdin.write(quadro(f).tobytes())
        if f % 300 == 0:
            print(f, "/", NF, flush=True)
    p.stdin.close()
    assert p.wait() == 0, "ffmpeg falhou"
    print("ok:", SAIDA)
