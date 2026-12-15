# Capa padrão Contraponto (1080x1920). Mesmo resultado venha o fundo do vídeo ou do ChatGPT.
# Do vídeo:    python fazer_capa.py --video "Contraponto - X.mp4" --t 5.6 "LINHA 1" "LINHA 2" "LINHA 3" -o "Contraponto - X - capa.jpg"
# Do ChatGPT:  python fazer_capa.py --imagem fundo_chatgpt.png --pose ../poses/pose_surpreso_fechada.png "L1" "L2" "L3" -o capa.jpg
#   (--pose cola a nuvem e a marca @CONTRAPONTO; use quando o fundo não veio do vídeo)
import argparse, os, subprocess, tempfile
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H = 1080, 1920
AMARELO, VERMELHO, FAIXA = (255, 221, 0), (235, 30, 30), (12, 12, 16)
IMPACT, ARIALBD = "C:/Windows/Fonts/impact.ttf", "C:/Windows/Fonts/arialbd.ttf"

ap = argparse.ArgumentParser()
ap.add_argument("linhas", nargs=3)
ap.add_argument("--video"); ap.add_argument("--t", type=float, default=5.0)
ap.add_argument("--imagem"); ap.add_argument("--pose")
ap.add_argument("-o", "--saida", default="capa.jpg")
a = ap.parse_args()
assert a.video or a.imagem, "passe --video ou --imagem"

if a.video:
    tmp = os.path.join(tempfile.gettempdir(), "capa_base.png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(a.t), "-i", a.video, "-frames:v", "1", tmp], check=True)
    base = Image.open(tmp)
else:
    base = Image.open(a.imagem)
# encaixa em 1080x1920 cortando o excesso (sem esticar)
base = base.convert("RGB"); r = max(W / base.width, H / base.height)
base = base.resize((round(base.width * r), round(base.height * r)), Image.LANCZOS)
x0, y0 = (base.width - W) // 2, (base.height - H) // 2
im = base.crop((x0, y0, x0 + W, y0 + H))
d = ImageDraw.Draw(im)

if a.pose:  # nuvem no canto inferior direito, ~1/3 da altura, verde recortado
    p = np.array(Image.open(a.pose).convert("RGBA")).astype(int)
    verde = (p[..., 1] > 150) & (p[..., 1] > p[..., 0] + 60) & (p[..., 1] > p[..., 2] + 60)
    p[verde, 3] = 0
    nuvem = Image.fromarray(p.astype(np.uint8)); nuvem = nuvem.crop(nuvem.getbbox())
    h = H // 3; nuvem = nuvem.resize((round(nuvem.width * h / nuvem.height), h), Image.LANCZOS)
    im.paste(nuvem, (W - nuvem.width - 20, 1420), nuvem)
    d.text((W // 2, 110), "@CONTRAPONTO", font=ImageFont.truetype(ARIALBD, 54), fill="white",
           anchor="mm", stroke_width=4, stroke_fill="black")

d.rectangle((0, 1000, W, 1400), fill=FAIXA)
for i, (txt, cor) in enumerate(zip(a.linhas, (AMARELO, AMARELO, VERMELHO))):
    txt, tam = txt.upper(), 115
    f = ImageFont.truetype(IMPACT, tam)
    while tam > 60 and d.textlength(txt, font=f) > W - 60:  # linha comprida: diminui só ela
        tam -= 5; f = ImageFont.truetype(IMPACT, tam)
    d.text((W // 2, 1080 + i * 120), txt, font=f, fill=cor, anchor="mm", stroke_width=8, stroke_fill="black")
im.save(a.saida, quality=92)
print("capa:", a.saida)
