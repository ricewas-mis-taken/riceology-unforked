#!/usr/bin/env python3
"""Adds the imported wasm.rip games to the `const games` list in launcher.html (idempotent). Skips slugs in SKIP."""
import json, re, sys
SKIP = set(sys.argv[1:])
p = "launcher.html"; s = open(p, encoding="utf-8").read()
m = re.search(r"const games = (\[.*?\n\]);", s, re.S)
games = json.loads(m.group(1)); have = {g.get("url", "").split("/")[0] for g in games}
add = []
for line in open("wasmrip-import/groups.txt", encoding="utf-8"):
    if line.startswith("#") or not line.strip(): continue
    folder, stub, slug, name, group = line.rstrip("\n").split("|")
    if slug in SKIP or slug in have: continue
    add.append({"name": name, "url": slug + "/index.html", "thumb": f"https://games.lucastang.dev/thumbnails/{slug}.jpg"})
games += add
new = json.dumps(games, indent=2, ensure_ascii=False)
s = s[:m.start(1)] + new + s[m.end(1):]
open(p, "w", encoding="utf-8").write(s); print("added", len(add), "total", len(games))
