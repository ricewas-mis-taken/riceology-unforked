#!/usr/bin/env python3
"""Draws a plain Riceology-style title card (ink, paper-coloured type, terraced lines) for each imported wasm.rip game,
so the picker has an image until real artwork is added. Usage: make_thumbs.py  (reads wasmrip-import/groups.txt)"""
import os, sys, math
from PIL import Image, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.abspath(os.path.join(HERE, "../lucastang.dev/riceology/thumbnails"))
FONT = "/System/Library/Fonts/Supplemental/Georgia Bold.ttf"
W, H = 480, 270
def wrap(d, text, font, width):
    words, lines, cur = text.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if d.textlength(t, font=font) <= width: cur = t
        else:
            if cur: lines.append(cur)
            cur = w
    if cur: lines.append(cur)
    return lines
for line in open(os.path.join(HERE, "wasmrip-import/groups.txt"), encoding="utf-8"):
    if line.startswith("#") or not line.strip(): continue
    folder, stub, slug, name, group = line.rstrip("\n").split("|")
    seed = sum(map(ord, slug))
    im = Image.new("RGB", (W, H), (14, 14, 13)); d = ImageDraw.Draw(im)
    for i in range(5):                                     # terraced lines along the bottom
        y = H - 22 - i * 13; ph = (seed % 7) + i * 1.3
        pts = [(x, y + 5 * math.sin(x / 38.0 + ph)) for x in range(0, W + 8, 8)]
        d.line(pts, fill=(250 - i * 26,) * 3, width=2)
    d.ellipse((W - 74, 24, W - 38, 60), outline=(252, 252, 250), width=2)
    size = 40
    while True:
        f = ImageFont.truetype(FONT, size); lines = wrap(d, name, f, W - 56)
        if len(lines) * size * 1.12 <= 132 or size <= 22: break
        size -= 2
    y = 36
    for l in lines[:4]:
        d.text((28, y), l, font=f, fill=(252, 252, 250)); y += int(size * 1.12)
    im.save(os.path.join(OUT, slug + ".jpg"), quality=88)
    print("thumb", slug)
