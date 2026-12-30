#!/bin/bash
# Publish the current launcher.html as the "newest" launcher: uploads the file (for the banner's download link)
# and the version marker (so older copies show the banner). Bump LAUNCHER_VERSION in launcher.html first.
set -euo pipefail
cd "$(dirname "$0")"
V=$(grep -o 'const LAUNCHER_VERSION = "[^"]*"' launcher.html | sed 's/.*"\(.*\)"/\1/')
[ -n "$V" ] || { echo "Couldn't read LAUNCHER_VERSION"; exit 1; }
echo "Publishing launcher v$V ..."
cd ../lucastang.dev/games-worker
npx wrangler r2 object put riceology-games/_meta/launcher.html --file=../../riceology-unforked/launcher.html --content-type="text/html; charset=utf-8" --remote
TMP=$(mktemp); printf '%s' "$V" > "$TMP"
npx wrangler r2 object put riceology-games/_meta/launcher-version.txt --file="$TMP" --content-type=text/plain --remote
rm -f "$TMP"; echo "Done. Older copies will now show the update banner."
