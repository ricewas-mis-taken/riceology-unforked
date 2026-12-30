#!/usr/bin/env python3
"""Uploads the imported wasm.rip game folders to R2 for online play (games/<slug>/** -> <slug>/**) with wrangler's bulk put,
one run per content type (the worker serves whatever type is stored).  usage: upload-wr-games.py [slug ...]  (default: every wr-* in groups.txt except wr-ktane)"""
import json, mimetypes, os, subprocess, sys, collections
HERE = os.path.dirname(os.path.abspath(__file__))
GAMES = os.path.abspath(os.path.join(HERE, "../lucastang.dev/riceology/games"))
WORKER = os.path.abspath(os.path.join(HERE, "../lucastang.dev/games-worker"))
EXTRA = {".wasm": "application/wasm", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".html": "text/html; charset=utf-8", ".css": "text/css", ".ogg": "audio/ogg", ".mp3": "audio/mpeg", ".wav": "audio/wav", ".ttf": "font/ttf", ".woff": "font/woff", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp"}
slugs = sys.argv[1:] or [l.split("|")[2] for l in open(os.path.join(HERE, "wasmrip-import/groups.txt"), encoding="utf-8") if l.strip() and not l.startswith("#") and l.split("|")[2] != "wr-ktane"]
by = collections.defaultdict(list)
for s in slugs:
    for r, _, fs in os.walk(os.path.join(GAMES, s)):
        for f in fs:
            if f in (".DS_Store", "_test-index.html"): continue
            p = os.path.join(r, f); key = os.path.relpath(p, GAMES).replace(os.sep, "/")
            e = os.path.splitext(f)[1].lower()
            by[EXTRA.get(e) or mimetypes.guess_type(f)[0] or "application/octet-stream"].append({"key": key, "file": p})
os.makedirs("/tmp/wr-upload", exist_ok=True)
for ct, items in sorted(by.items(), key=lambda kv: -len(kv[1])):
    lst = f"/tmp/wr-upload/{ct.replace('/', '_').replace(';', '').replace(' ', '')}.json"; json.dump(items, open(lst, "w"))
    print("==", ct, len(items), flush=True)
    r = subprocess.run(["npx", "wrangler", "r2", "bulk", "put", "riceology-games", "-f", lst, "--ct", ct, "--remote", "--concurrency", "12"], cwd=WORKER, capture_output=True, text=True)
    print("rc", r.returncode, (r.stdout + r.stderr)[-300:].replace("\n", " "), flush=True)
print("DONE")
