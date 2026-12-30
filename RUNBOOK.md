# Riceology runbook

How to run, change and release everything. Paths are relative to `Coding/`.

## What is where
| Thing | Folder | Live at |
|---|---|---|
| Launcher (the file people open) | `riceology-unforked/launcher.html` | downloaded from the update banner |
| Moderation console | `riceology-unforked/mod.html` | opened as a local file |
| Games and shared save code | `lucastang.dev/riceology/games/` | R2 bucket `riceology-games` |
| Games gateway (passkey, tokens, per-game hostnames) | `lucastang.dev/games-worker/` | `games.lucastang.dev`, `<game>-rice.lucastang.dev` |
| School chat | `chat-server/` | `riceology-chat.lucastang.workers.dev` |

## Release a new launcher
1. Edit `launcher.html`, bump `LAUNCHER_VERSION`.
2. `node ../chat-server/test/check-client.mjs` (fails if any page script has a syntax error).
3. `./release-launcher.sh`. Older copies then show the update banner.

## Deploy the chat
    cd chat-server && ./deploy.sh
It checks the page scripts first, then deploys. Full rules test (needs a local server):

    npx wrangler dev --local --port 8799        # one terminal
    BASE=http://127.0.0.1:8799 node test/e2e.mjs

Settings:
- Moderator passkey: `npx wrangler secret put MOD_PASSKEY` (also the password of the `moderator` chat account).
- Daily message cap: `DAILY_MESSAGE_CAP` in `wrangler.toml`, then deploy.
- Backup: press **Backup** in `mod.html`. The file holds every message and password hash; keep it private.

## Saves (v2)
Each game runs on its own hostname, `<game>-rice.lucastang.dev`, so its browser storage is private.
- `games/_shared/rice-vault.js` copies or replaces a game's whole storage and checks the result.
- `games/_shared/rice-vault.html` is the page the launcher talks to.
- `games/_shared/rice-legacy.html` moves progress from the old shared address, once per game.
- The launcher checks `hostcheck-rice.lucastang.dev` when it unlocks. If that does not answer, games open from the old address and backups are paused.

The hostnames need one DNS record (Cloudflare dashboard, DNS, Add record):

    Type AAAA    Name *    IPv6 address 100::    Proxy status Proxied

Upload a changed shared file:

    cd lucastang.dev/games-worker
    npx wrangler r2 object put riceology-games/_shared/<file> --file=../riceology/games/_shared/<file> --content-type="text/javascript; charset=utf-8" --remote

## Add a game
1. Put it in `lucastang.dev/riceology/games/<slug>/` (lowercase letters, digits, dashes).
2. Add `<script src="../_shared/riceology-chrome.js" data-riceology-game="<slug>"></script>` first in its `<head>`.
3. Upload the folder to R2, add the entry to `games` in `launcher.html`, release the launcher.
No hostname step is needed: the wildcard covers every `<slug>-rice` name.

## Test games without sound
    cd lucastang.dev/riceology && python3 scripts/dev-server.py 8797
- Engine test: `http://localhost:8797/__test/vault-test.html`
- All games: `http://localhost:8797/__test/run.html?conc=3` (results in `scripts/tests/results/`, read with `scripts/tests/analyze.py`)
- Launcher against local games: serve `riceology-unforked/` on another port and open `launcher.html?rice_local=8797`.
Every page from this server is muted. Keep the test tab in front; background tabs stall.

## Offline mode (launcher 3.1.0)
- Each game's black bar has an **Offline** button. It registers `/sw.js` (R2 key `sw.js`, served at every game address), asks the games server for the file list (`/_list/<slug>?token=`), and stores every file in that game's own Cache Storage. A small × removes it.
- `sw.js` does nothing until the button is pressed. After that it answers from the saved copy when the network fails (or the server refuses for lack of a token).
- The launcher remembers which games are saved (`rice_offline` in its local storage, fed by `riceology:offline` messages) and opens those on their own address even when the network check fails.
- With no connection the launcher unlocks from a slow one-way fingerprint of the passkey saved after the last online unlock (`rice_offline_gate`), then only offline games open.
- Not testable in the built-in browser pane (it cannot register service workers). Logic tested with `/tmp`-style Node mocks and a stubbed worker; needs a real-Chrome check.

## Riceology Ultimate: offline bundle and game picker
Source: `lucastang.dev/riceology/scripts/offline/`.
- `build_bundle.py` builds `riceology-unforked/Riceology-Offline/` (Riceology.html + games/<slug>.html). `--launcher-only` redoes just the page. `--only a,b` and `--mute` (silent test copies, never ship these).
- `make_manifest.py <build-report.json>` writes `games-manifest.json` (size, offline/partial/online, recommended, warnings). Edit the lists at its top (ONLINE_EXACT, RECOMMENDED, WARN).
- `launcher_template.src.html` is the page (picker, saves panel, update banner). `make_template.py` bakes the save engine in to make `launcher_template.html`; the builder runs it.
- `upload_offline.py` puts each game at `_offline/<slug>.html` in R2 (only changed ones; state in `.upload-state.json`), plus `_offline/manifest.json`, `launcher-template.html` and the public `version.json`. Re-run it to resume after a failure. Files over 290 MiB (friday night funkin) exceed wrangler's single-upload limit and stay local-only.
- Online picker: the "Game picker" button in launcher.html (3.2.0) loads the manifest + template with the unlock token and builds the zip in the browser. Games worker gates `/_offline/*` except `version.json`.
- Updates: offline copies fetch `version.json` when online and show a banner if any of their games changed. They cannot update themselves; the user makes a new download.
- Not built, on purpose: any relay that rotates chat across several domains to stay reachable when blocked.

## Keeping chat reachable (owner checklist)
- **Domain (do these at the registrar, they need your login):** turn on auto-renew, two-step login, and the registrar/transfer lock; check the lock is still on every few months; put the renewal date in your calendar.
- **Chat address:** launcher 3.2.3 and new downloads read `_meta/chat-config.json` from the games bucket (`{"primary": "...", "fallback": "..."}`). To move chat, edit that file and run
  `cd ../lucastang.dev/games-worker && npx wrangler r2 object put riceology-games/_meta/chat-config.json --file=chat-config.json --content-type=application/json --remote`. No new launcher needed. Built-in defaults: `board.lucastang.dev`, fallback `riceology-chat.lucastang.workers.dev`.
- **Backups:** `MOD_PASSKEY='...' node ../chat-server/backup-chat.mjs` writes `chat-backups/riceology-chat-<date>.json` (accounts incl. password hashes, schools, channels, messages, reports). Keep the file private and off Cloudflare (Drive, a USB stick). Do it weekly. There is no restore tool yet: the file is plain JSON per table.

## Launch checklist (aim: before the new year)
- **Done:** offline bundle + picker + old-zip update, About page, chat address config + backups, Vex 6 + Friday Night Funkin' fixed, Music player and Comic reader (your own files only).
- **You must do:** registrar auto-renew + two-step login + transfer lock; replace the `moderator` passkey (`npx wrangler secret put MOD_PASSKEY`); set `DISCORD_URL`; unlock the live launcher once with the real passkey, open a game, try the picker; open a downloaded zip from the Chromebook Files app.
- **Copyright (not legal advice):** your own code, art and writing are protected the moment you make them. Ideas, features and the "games launcher with offline saves" concept are not. A name/logo can be protected by a trademark. Registering the launcher's code with the US Copyright Office makes takedowns and damages easier. Most games in the library were made by other people, so your copyright covers the launcher and anything you wrote, not those games.
- **Copycats:** keep game files behind the passkey, use per-download IDs (`revoked-ids.txt`), watermark your own pages with the name, and file takedown notices where clones appear.
- **Marketing:** word of mouth plus short clips is realistic. A Discord rebrand needs a clear rules/permissions setup first.

## Seeing how many people use Riceology
`MOD_PASSKEY='...' node ../chat-server/stats.mjs 30` prints launcher visits, unlocks, offline opens, downloads made, games opened, per-day people, and the page hosts the pings came from (anything that isn't yours is a copy or clone). Counts are anonymous (what happened + a random per-browser code + the download ID; no names or IPs) and can be switched off by users in About. They under-count (offline-only use, blockers, opt-outs) and "people" means distinct browsers, not individuals. One test ping (`check000001`) was sent to the live server on 2026-12-19.

## Accounts, Barley and limits (3.5.0)

- **Accounts** live in the chat worker (`riceology-chat`), one list for the launcher, the website and school chat. Roles: `user`, `barley`, `admin`.
- **Give someone Barley:** moderator console (board.lucastang.dev/mod) > Accounts > change the role dropdown. Barley has no download size limit and a 2 GB save backup.
- **Free limits:** 300 MB per download and 1 GB per day (`FREE_FILE_MB`, `FREE_DAY_MB` in `chat-server/src/hub.js`). The games gateway asks the chat worker through a private service binding; if the chat worker is down, downloads are not blocked.
- **Seeded accounts** (`riceology` admin, `HydroFlex` barley) are created once from password hashes in `chat-server/src/seed.js`. Change both passwords after first sign-in (Account panel > Change password).
- **Discord saves:** linking a Discord name is self-declared (no check that they are in the server). To also post backups into a channel, create a channel webhook and run `cd chat-server && npx wrangler secret put DISCORD_SAVES_WEBHOOK`. Proper membership checks need a Discord application (OAuth) and are not built.
- **Online-only games:** any game folder over 350 MB is listed in the picker as "Online only" and is not packed (`BIG_BYTES` in `build_bundle.py`).
- **Release steps:** bump `LAUNCHER_VERSION` and add a `changelog.json` entry, `python3 build-launcher.py`, `python3 build-site.py`, `./release-launcher.sh`, upload `changelog.json` to `_meta/changelog.json`, push the website folder.
- **Check everything agrees:** `node chat-server/verify-sync.mjs` (add `ADMIN_USER` / `ADMIN_PASS` env vars for the account checks). **Numbers for write-ups:** `node chat-server/accounts-report.mjs`.
