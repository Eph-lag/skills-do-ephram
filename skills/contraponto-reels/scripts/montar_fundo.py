# Monta o fundo (imagens reais trocando a cada 2-3 s, corte seco) -> fundo.mp4
import os, subprocess
from PIL import Image, ImageDraw, ImageFilter, ImageFont

os.chdir(os.path.dirname(os.path.abspath(__file__)))
W, H, FPS = 1080, 1920, 30
TOP = 230                      # onde começa a imagem principal (abaixo da marca d'água)
FONT = "C:/Windows/Fonts/impact.ttf"
FONTB = "C:/Windows/Fonts/arialbd.ttf"
os.makedirs("cenas", exist_ok=True)

# (início, tipo, origem, detalhe)  -- tempos da narração (voz.wav)
SHOTS = [
    (0.00, "vid", "brutos/oIWdiETv8_g.mp4", 31.3),
    (1.78, "card", "manchetes/fato1.png", (0, 560, 1080, 1460, "FATO PAULISTA · 08/12/2026")),
    (4.80, "card", "manchetes/virgula.png", (0, 330, 1080, 1220, "VÍRGULA · 08/12/2026")),
    (6.66, "card", "manchetes/gazetasp.png", (0, 0, 1080, 900, "GAZETA DE S.PAULO · 07/12/2026")),
    (8.76, "vid", "brutos/oIWdiETv8_g.mp4", 52.2),
    (12.50, "vid", "brutos/twzQypPbJbg.mp4", 36.1),
    (14.54, "vid", "brutos/twzQypPbJbg.mp4", 313.0),
    (16.78, "card", "manchetes/mixvale.png", (0, 0, 1080, 720, "MIX VALE · 07/12/2026")),
    (18.98, "vid", "brutos/G4URT5VAeV8.mp4", 108.0),
    (20.58, "card", "manchetes/istoe.png", (0, 420, 1080, 1500, "ISTOÉ GENTE · 12/2026")),
    (22.36, "card", "manchetes/oliberal.png", (0, 80, 1080, 900, "O LIBERAL · 08/12/2026")),
    (24.12, "vid", "brutos/CELPqm8vzC8.mp4", 217.5),
    (26.84, "vid", "brutos/CELPqm8vzC8.mp4", 732.5),
    (28.74, "card", "manchetes/frota.png", (0, 0, 1080, 300, "BRASILEIRÃO · 11/12/2026")),
    (31.86, "vid", "brutos/G4URT5VAeV8.mp4", 0.5),
    (34.66, "vid", "brutos/oIWdiETv8_g.mp4", 281.9),
    (36.40, "card", "manchetes/fato2.png", (0, 1040, 1080, 1700, "FATO PAULISTA · 10/12/2026")),
    (38.42, "card", "manchetes/virgula.png", (0, 1250, 1080, 1520, "VÍRGULA · 08/12/2026")),
    (40.54, "vid", "brutos/oIWdiETv8_g.mp4", 20.9),
    (43.72, "vid", "brutos/twzQypPbJbg.mp4", 301.0),
    (46.38, "vid", "brutos/G4URT5VAeV8.mp4", 150.0),
    (49.42, "ilus", "enquete", None),
]
FIM = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", "voz.wav"],
                           capture_output=True, text=True).stdout)


def fundo_borrado(img):
    b = img.convert("RGB").copy()
    r = max(W / b.width, H / b.height)
    b = b.resize((int(b.width * r) + 1, int(b.height * r) + 1))
    b = b.crop(((b.width - W) // 2, (b.height - H) // 2, (b.width - W) // 2 + W, (b.height - H) // 2 + H))
    b = b.filter(ImageFilter.GaussianBlur(40))
    return Image.blend(b, Image.new("RGB", (W, H), (10, 10, 14)), 0.55)


def selo(d, texto):
    f = ImageFont.truetype(FONTB, 34)
    tw = d.textlength(texto, font=f)
    d.rounded_rectangle((W - tw - 70, TOP + 20, W - 30, TOP + 78), 10, fill=(0, 0, 0, 200))
    d.text((W - tw - 50, TOP + 28), texto, font=f, fill="white")


def card(src, box):
    x0, y0, x1, y1, rotulo = box
    im = Image.open(src).convert("RGB").crop((x0, y0, x1, y1))
    base = fundo_borrado(im)
    r = min((W - 60) / im.width, 900 / im.height)
    im = im.resize((int(im.width * r), int(im.height * r)), Image.LANCZOS)
    x, y = (W - im.width) // 2, TOP + 70
    d = ImageDraw.Draw(base)
    f = ImageFont.truetype(FONTB, 34)
    d.rectangle((x, y - 62, x + im.width, y), fill=(0, 0, 0))
    d.text((x + 20, y - 52), rotulo, font=f, fill="white")
    base.paste(im, (x, y))
    return base


def ilus(nome):
    base = Image.new("RGB", (W, H), (18, 22, 38))
    d = ImageDraw.Draw(base)
    big = ImageFont.truetype(FONT, 260)
    mid = ImageFont.truetype(FONT, 110)
    sm = ImageFont.truetype(FONTB, 46)
    if nome == "receita":
        d.rounded_rectangle((150, TOP + 80, 930, TOP + 880), 24, fill=(250, 250, 245))
        d.text((540, TOP + 170), "RECEITA MÉDICA", font=mid, fill=(30, 60, 120), anchor="mm")
        d.text((210, TOP + 330), "Paciente:", font=sm, fill=(80, 80, 80))
        d.text((420, TOP + 300), "BIBI", font=ImageFont.truetype(FONT, 150), fill=(214, 40, 40))
        for k in range(4):
            d.line((210, TOP + 520 + k * 80, 870, TOP + 520 + k * 80), fill=(190, 190, 190), width=4)
    elif nome == "hashtag":
        d.text((540, TOP + 330), "#WhereIsMyName", font=ImageFont.truetype(FONT, 120), fill="white", anchor="mm")
        d.text((540, TOP + 520), "= CADÊ MEU NOME?", font=mid, fill=(255, 210, 0), anchor="mm")
        d.text((540, TOP + 680), "campanha criada em 2017", font=sm, fill="white", anchor="mm")
    elif nome == "enquete":
        d.text((540, TOP + 160), "VOCÊ PAGARIA R$ 200?", font=ImageFont.truetype(FONT, 96), fill="white", anchor="mm")
        d.rounded_rectangle((120, TOP + 280, 960, TOP + 480), 30, fill=(30, 150, 70))
        d.text((540, TOP + 380), "SIM", font=mid, fill="white", anchor="mm")
        d.rounded_rectangle((120, TOP + 540, 960, TOP + 740), 30, fill=(214, 40, 40))
        d.text((540, TOP + 640), "NÃO", font=mid, fill="white", anchor="mm")
    selo(ImageDraw.Draw(base, "RGBA"), "ILUSTRAÇÃO")
    return base


def render(i, tipo, src, det, dur):
    out = f"cenas/{i:02d}.mp4"
    common = ["-frames:v", str(round(dur * FPS)), "-r", str(FPS), "-an", "-c:v", "libx264", "-preset", "medium",
              "-crf", "18", "-pix_fmt", "yuv420p", out]
    if tipo == "vid":
        vf = (f"[0:v]fps={FPS},split[a][b];"
              f"[a]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},boxblur=30:3,eq=brightness=-0.25[bg];"
              f"[b]crop=iw/1.12:ih/1.12,scale={W}:-2[fg];"
              f"[bg][fg]overlay=0:{TOP + 70},setsar=1")
        cmd = ["ffmpeg", "-v", "error", "-y", "-ss", str(det), "-i", src, "-filter_complex", vf] + common
    else:
        png = f"cenas/{i:02d}.png"
        (card(src, det) if tipo == "card" else ilus(src)).save(png)
        vf = f"scale=w='{W}*(1+0.04*t/{dur:.2f})':h=-2:eval=frame,crop={W}:{H},setsar=1"  # leve aproximação
        cmd = ["ffmpeg", "-v", "error", "-y", "-loop", "1", "-i", png, "-vf", vf] + common
    subprocess.run(cmd, check=True)
    return out


if __name__ == "__main__":
    partes = []
    for i, (ini, tipo, src, det) in enumerate(SHOTS):
        fim = SHOTS[i + 1][0] if i + 1 < len(SHOTS) else FIM
        assert fim - ini > 1.0, f"cena {i} curta demais"
        partes.append(render(i, tipo, src, det, fim - ini))
        print(i, round(fim - ini, 2), tipo, src)
    with open("cenas/lista.txt", "w") as f:
        f.writelines(f"file '{os.path.basename(p)}'\n" for p in partes)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", "cenas/lista.txt",
                    "-c", "copy", "fundo.mp4"], check=True)
    print("fundo.mp4 ok")
