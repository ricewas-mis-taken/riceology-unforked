# Riceology work report (paused; one step needs you)

## Part 1: Chat (done, live)
- 148 of 148 end-to-end checks pass (`chat-server/test/e2e.mjs`). `deploy.sh` refuses to deploy if any page script fails to parse (the old blank-screen bug).
- Rules in place: `moderator` account chats anywhere with no limits; only school admin opens classes; admins cannot mute/unmute; anyone can report anyone (goes to the moderator); own deletes stay on record (italic serif in the mod console); members vote an admin, majority notifies the moderator; nicknames by click, remembered; school seals; coloured emoji; new paddy art.
- Mod console re-themed, Reports screen, Backup button. Daily cap 20,000. Passkey is still `moderator` (you should replace it).

## Part 2: Games and saves (built and tested locally, NOT released)
- New design: each game on its own hostname (`<game>-rice.lucastang.dev`), so its storage is private; a save is a full copy, restored before boot, then re-read and compared. Engine: 19/19 checks.
- Full run of all 244 games: **162 pass** (save, wipe, restore, reboot, no unexpected changes), **82 loaded but stored nothing under scripted play** (Papa's series, Bloons, Earn to Die, Happy Wheels...), **0 restore failures**. All 52 Flash games load (Bob the Robber 1 and 2 fixed and uploaded).
- "Pass" means storage came back identical and the game rebooted. It does not prove a player's progress shows in game. The 82 need a human to play.
- Odd ones to look at: fruit-ninja, pac-man, flappy-bird, coreball, eaglercraft-1-5, fnaf-sister-location.
- Live now: shared files, game uploads, `2048-rice` hostname. Published launcher is still 2.1.2.

## Blocked on you
Add one DNS record in Cloudflare (DNS, Records): type AAAA, name `*`, IPv6 `100::`, Proxied on. Until it exists, `hostcheck-rice.lucastang.dev` does not resolve, so launcher 3.0.0 must not be released. After that I test the launcher against production and run `./release-launcher.sh`.

## Part 3: The rest
Runbook, README, chat backup, mod re-theme done. Docs (SAVE_TESTING, PLAYTEST_GUIDE) and per-game banners still need refreshing after release.

## Tokens (measured from the session log)
| Part | Steps | Output | Cache writes | Cache reads |
|---|---|---|---|---|
| Chat (incl. setup, plan) | 43 | 32,706 | 77,643 | 8.55M |
| Games and saves | 174 | 193,558 | 783,450 | 66.83M |
Part 3 was interleaved with the above and is not separated. Output is what I wrote; cache reads are context re-read each step.
