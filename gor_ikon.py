#!/usr/bin/env python3
"""Ikoner för Regelmaskinen: tre staplar som växer (mönstret) på appens gröna.
Kör: python3 gor_ikon.py  (skriver ikonerna + favicon-48.png)"""
import os
from PIL import Image, ImageDraw

INK = (46, 125, 79)       # appens accent
PAPER = (251, 247, 239)
GOLD = (232, 185, 74)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), INK)
    d = ImageDraw.Draw(im)
    m = int(S * 0.10) if maskable else int(S * 0.12)
    blokk = int((S - 2 * m) * 0.26)
    gap = int(blokk * 0.14)
    bas = S - m - blokk
    xo = int((S - (3 * blokk + 2 * gap)) / 2)
    for kol, torn in enumerate((1, 2, 3)):
        x0 = xo + kol * (blokk + gap)
        for r in range(torn):
            y1 = bas - r * (blokk + gap)
            fyll = GOLD if (kol == 2 and r == 2) else PAPER
            d.rounded_rectangle([x0, y1 - blokk, x0 + blokk, y1],
                                radius=int(blokk * 0.18), fill=fyll)
    # cirkeln som markerar "regeln" uppe till höger (behålls i guld)
    if not maskable:
        r = int(S * 0.075)
        cx, cy = int(S * 0.82), int(S * 0.22)
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=GOLD)
    im = im.resize((size, size), Image.LANCZOS)
    return im


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    m = draw(512, maskable=True)
    full = Image.new("RGB", (512, 512), INK)
    inner = m.resize((int(512 * 0.8), int(512 * 0.8)), Image.LANCZOS)
    full.paste(inner, (51, 51))
    full.save(os.path.join(PUB, "icon-maskable-512.png"))
    print("ikoner klara")


main()