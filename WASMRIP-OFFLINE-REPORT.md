# wasm.rip games: what can run offline

Checked 2026-12-19 from the file lists on GitHub. No game was downloaded or launched, so "packable" means the files exist and are static, not that I have seen it play. Sizes are the raw files; Riceology unpacks compressed Unity files, so expect roughly 1.5 to 3 times more in the offline bundle.

The wasm.rip repo (`wasm-rip/wasmrip`) holds only small loader pages. The game files live in about 25 other people's repos, so each one is a separate source.

## Can be packed offline

| Game | Size | Group |
|---|---|---|
| Superflight | 23 MB | Small (under 200 MB) |
| Papers, Please | 25 MB | Small (under 200 MB) |
| Boil Noodles at Night | 33 MB | Small (under 200 MB) |
| Baldi's Basics Birthday Bash | 46 MB | Small (under 200 MB) |
| The Message From Deep Space | 65 MB | Small (under 200 MB) |
| Happy Room | 85 MB | Small (under 200 MB) |
| Helltaker | 101 MB | Small (under 200 MB) |
| MiSide | 113 MB | Small (under 200 MB) |
| Ages of Conflict | 127 MB | Small (under 200 MB) |
| Beatblock* | 129 MB | Small (under 200 MB) |
| Cheese Rolling | 130 MB | Small (under 200 MB) |
| While True: Learn() | 162 MB | Small (under 200 MB) |
| The Man From The Window 2 | 175 MB | Small (under 200 MB) |
| Dude, Stop | 176 MB | Small (under 200 MB) |
| Toasterball | 205 MB | Medium (200-500 MB) |
| There Is No Game: Wrong Dimension | 230 MB | Medium (200-500 MB) |
| Keep Talking and Nobody Explodes | 302 MB | Medium (200-500 MB) |
| Plague Inc | 332 MB | Medium (200-500 MB) |
| Granny 3 | 419 MB | Medium (200-500 MB) |
| Fez | 432 MB | Medium (200-500 MB) |
| Rimworld | 457 MB | Medium (200-500 MB) |
| Brotato: Paws n' Claws | 271 MB | Medium (200-500 MB) |
| Bendy and the Ink Machine | 635 MB | Large (over 500 MB) |
| Crashout Crew | 618 MB | Large (over 500 MB) |
| GTA 3 | 772 MB | Large (over 500 MB) |
| Lobotomy Corporation | 1216 MB | Large (over 500 MB) |
| Cuphead | 1358 MB | Large (over 500 MB) |
| Bloons TD 6 | 1454 MB | Large (over 500 MB) |
| One Shot: World Machine Edition | 1545 MB | Large (over 500 MB) |
| Inscryption | 1693 MB | Large (over 500 MB) |
| Meccha Chameleon | 4199 MB | Large (over 500 MB) |

*Beatblock's loader points at a folder named `blockblast-port`. It may be the wrong game, so check it before packing.

## Looks small but probably streams its data (needs a real test)

Stanley Parable (35 MB), Mouthwashing (32 MB), Please Don't Touch Anything 3D (34 MB), Rocket League (65 MB). The files are far too small for the real games, so they likely fetch the rest from a server at play time.

## Needs the internet to play (multiplayer or a server)

Among Us, Global Strike (CS 1.6), Lethal Company, Rocket League.

## Not ours to pack: just a window onto someone else's website

PEAK and Lethal Company (truffled.lol), SCP: Containment Breach (scp.q8j.my), Kerbal Space Program (ksp.ishotupa.school), Horsey Game, Meccha Chameleon's host (aetheris.win). GTA 3 and Crashout Crew point at GitHub repos, so they are packable (GTA 3 772 MB, Crashout 618 MB).

## Gone (the source repository no longer exists)

Stardew Valley, Dice A Million, How To Fish, Hill Climb Racing, ClusterTruck, Azahar (its repo is gone, though a 12 MB copy sits inside the wasm.rip repo, which is itself a 3DS emulator and needs the user's own game files).

## Notes

- Total if you pack every group A and B game: about 4 GB (1.4 GB small, 2.6 GB medium). Group C adds about 13.5 GB, so it does not fit in a normal bundle. Use the Game picker for those.
- About 25 different accounts own the files. The permission you have is from the wasm.rip team, so check that it covers each porter's repo.
- The games themselves belong to their publishers (Cuphead, Fez, Rimworld and the rest). The wasm.rip team's permission does not cover the publishers, so this is a risk for you to weigh.
