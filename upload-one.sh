#!/bin/bash
s="$1"; f="/Users/lucastang/Desktop/Lucas/Non-School/Coding/lucastang.dev/riceology/games/$s/index.html"
cd /Users/lucastang/Desktop/Lucas/Non-School/Coding/lucastang.dev/games-worker
for t in 1 2 3; do npx wrangler r2 object put "riceology-games/$s/index.html" --file="$f" --content-type=text/html --remote >/dev/null 2>&1 && { echo "OK $s"; exit 0; }; done; echo "FAIL $s"
