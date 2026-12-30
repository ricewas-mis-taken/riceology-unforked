# Save testing (architecture v2, per-game hostnames)

Each game runs on `<game>-rice.lucastang.dev`, so its storage is its own. A save is a full copy of that storage
(localStorage and IndexedDB; cookies checked separately). Restore verifies the save's checksum first, writes before the
game boots, then reads back and compares. Engine checks: 19/19 (`__test/vault-test.html`).

## How the automated run works
Silent local rig (`lucastang.dev/riceology/scripts/dev-server.py`, `scripts/tests/run.html`): scripted play, back up,
wipe, restore, reboot, then compare against a control reload so the game's own housekeeping is not counted as a failure.
Raw results: `scripts/tests/results/*.jsonl`; summary: `summary.json`; read with `analyze.py`.

## Results (244 games with a result)
- **PASS (161):** data came back byte-identical after restore and the game rebooted.
- **BOOTS-NODATA (74) and QUIET-NODATA (8):** the game loads but scripted play stored nothing. The save code is unproven here and needs a human to reach a save point (see PLAYTEST_GUIDE.md).
- **HARNESS-ERROR (1):** doom
- Restore failures: 0.

PASS does not prove a real player's progress shows up in game, only that storage is restored exactly and the game boots.

### Needs a human
1-on-1-soccer, 1-on-1-tennis, 3d-free-kick, agar-io-lite, age-of-war, age-of-war-2, among-us, angry-birds-space, awesome-tanks, awesome-tanks-2, bad-ice-cream, bad-ice-cream-2, bad-ice-cream-3, basketball-legends, basketrandom, bindingofissac, bloons-td, bloons-td-2, bloons-td-3, bloons-td-5, bloxorz, boxing-random, breaking-the-bank, bubble-shooter, chess, clash-of-vikings, doodle-jump, duck-life-2, duck-life-3, duck-life-4, ducklings-io, earn-to-die, earn-to-die-2, escaping-the-prison, fireblob, fireboy-and-watergirl, fleeing-the-complex, fridaynightfunkin, get-on-top, happy-wheels, infiltrating-the-airship, jumpking, meatboy, minesweeper, murder, ovo-2, papas-bakeria, papas-burgeria, papas-cheeseria, papas-cupcakeria, papas-donuteria, papas-freezeria, papas-hot-doggeria, papas-pancakeria, papas-pastaria, papas-pizzeria, papas-scooperia, papas-sushiria, papas-taco-mia, papas-wingeria, paper-io-2, parking-fury, parking-fury-2, parking-fury-3, portal2d, soccer-random, stealing-the-diamond, stick-archers-battle, tag, territorial-io, tetris, tiny-fishing, volley-random, worlds-hardest-game-2

### Quiet (loaded, did nothing under scripted play)
bob-the-robber, bob-the-robber-2, coreball, eaglercraft-1-5, flappy-bird, fnaf-sister-location, fruit-ninja, pac-man

## Known oddities
fruit-ninja, pac-man, flappy-bird, coreball, eaglercraft-1-5, fnaf-sister-location loaded but did nothing under scripted play.
Cookie-based saves (cookie-clicker) are checked separately and can be refused by browsers inside frames (reported as a warning).
Eaglercraft: large IndexedDB worlds; its own .epk export is the safer backup.
