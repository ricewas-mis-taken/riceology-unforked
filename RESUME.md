# Resume here

UPDATE: DNS record added, production vault round-trip verified, launcher 3.0.0 RELEASED. Remaining: human playtest of the 82 no-data games, oddballs, per-game banners (NOTES2), user-owned links/passkey.


State when work was paused (nothing running):

1. DONE: `bob-the-robber` and `bob-the-robber-2` fixed and uploaded to R2 (verified).
2. You add the DNS record: Cloudflare dashboard, DNS, AAAA, name `*`, address `100::`, proxied.
3. Then: confirm `https://hostcheck-rice.lucastang.dev/_shared/rice-vault.js` answers 200,
   test the launcher against production, bump nothing (already 3.0.0), run `./release-launcher.sh`.
4. Docs to refresh: SAVE_TESTING.md, PLAYTEST_GUIDE.md, FABLE_REPORT.md, per-game banners (NOTES2 in riceology-chrome.js).

Restart the local test rig (two terminals or background jobs):

    cd lucastang.dev/riceology && python3 scripts/dev-server.py 8797
    cd riceology-unforked && python3 -m http.server 8798 --bind 127.0.0.1

- Engine test:  http://localhost:8797/__test/vault-test.html
- Game run:     http://localhost:8797/__test/run.html?conc=3&cols=3&run=NAME   (add &only=a,b to limit)
- Launcher:     http://localhost:8798/launcher.html?rice_local=8797&rice_test=1
- Results:      lucastang.dev/riceology/scripts/tests/results/*.jsonl, read with scripts/tests/analyze.py
Keep the test tab in front while a run is going. Everything served is muted.
