"""Paleta áurea: 4 cores a partir de uma, com os números da proporção áurea.

Uso: python -I paleta.py "#00FF00" [--fundo "#0D0D0D"]
"""
import argparse
import colorsys
import re
import sys


def hex_para_hsb(hx):
    r, g, b = (int(hx[i:i + 2], 16) / 255 for i in (1, 3, 5))
    h, s, v = colorsys.rgb_to_hsv(r, g, b)
    return h * 360, s * 100, v * 100


def hsb_para_hex(h, s, v):
    r, g, b = colorsys.hsv_to_rgb((h % 360) / 360, max(0, min(s, 100)) / 100, max(0, min(v, 100)) / 100)
    return "#%02X%02X%02X" % (round(r * 255), round(g * 255), round(b * 255))


def luminancia(hx):
    def canal(c):
        c /= 255
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (canal(int(hx[i:i + 2], 16)) for i in (1, 3, 5))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contraste(a, b):
    la, lb = sorted((luminancia(a), luminancia(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


def paleta(hx):
    h, s, b = hex_para_hsb(hx)
    cores = [
        ("Principal", (h, s, b)),
        ("Destaque", ((h - 137.5) % 360, s, 95)),
        ("Claro", (h, s * 0.382, 81)),
        ("Escuro", (h, s, b * 0.382)),
    ]
    return [(nome, hsb_para_hex(*hsb), hsb) for nome, hsb in cores]


def normalizar(hx):
    hx = hx.strip().lstrip("#")
    if re.fullmatch(r"[0-9a-fA-F]{3}", hx):
        hx = "".join(c * 2 for c in hx)
    if not re.fullmatch(r"[0-9a-fA-F]{6}", hx):
        sys.exit(f"Cor inválida: use 6 dígitos, como #00FF00 (recebi {hx!r}).")
    return "#" + hx.upper()


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("cor")
    ap.add_argument("--fundo", default="#0D0D0D")
    a = ap.parse_args()
    cor, fundo = normalizar(a.cor), normalizar(a.fundo)
    print(f"{'Papel':10} {'HEX':8} {'HSB':18} {'x fundo':>8} {'x preto':>8} {'x branco':>9}")
    for nome, hx, (h, s, v) in paleta(cor):
        hsb = f"{h:5.1f}° {s:5.1f}% {v:5.1f}%"
        print(f"{nome:10} {hx:8} {hsb:18} {contraste(hx, fundo):8.2f} {contraste(hx, '#000000'):8.2f} {contraste(hx, '#FFFFFF'):9.2f}")
    print(f"\nFundo: {fundo}. Texto pequeno pede 4,5:1; texto grande e ícones, 3:1.")


if __name__ == "__main__":
    main()
