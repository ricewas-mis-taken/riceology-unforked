# Riceology playtest guide (launcher 3.0)

## Setup
1. Open the launcher, type the passkey, press Unlock. Use one browser for the whole session.
2. Keep your sound low; some games autoplay music.
3. Each game now runs on its own address (`<game>-rice.lucastang.dev`), so its saves are private to it.

## Part A: does it play?
Open a game. Check it boots within ~30 s, responds to controls, and nothing is cut off. Note anything off.

## Part B: save and restore (the important bit)
Backups are a full copy of everything the game stored. The launcher reads every game you have played.

1. Play a game and make progress you would hate to lose (a level, coins, an unlock). Write down what it was.
2. Close the game. In the launcher open the save panel and press **Download save file** (or **Copy save code**).
3. Wipe the data: open a new Incognito window, open the launcher, unlock again. (Or clear site data for `lucastang.dev`.)
4. In the fresh launcher press **Restore from save file** (or paste the code and press **Restore from save code**). The status line says how many games came back and whether each was verified.
5. Open the same game. Is your progress back, exactly?

Record: restored exactly / partly (say what is missing) / nothing / game broke.

Extras:
- Play two or three games, back up once, restore in a fresh window. All should come back.
- Restoring an old save over newer progress takes you back to the old save. That is expected.
- If the panel shows a warning about cookies, your browser blocked cookies inside the game frame. Allow third-party cookies for the site and retry.

## What to prioritise
The automated run covered 244 games: 162 passed a full back up, wipe, restore and reboot. 82 stored nothing under scripted play and need a human to reach a save point:
Papa's series, Duck Life 2-4, Bloons TD, Earn to Die, Happy Wheels, Age of War, Plants vs Zombies, Run 1-2, Fireboy & Watergirl, Geometry Dash, Vex, FNAF 2/3, Cookie Clicker.
Also try and report exactly what happens: fruit-ninja, pac-man, flappy-bird, coreball, eaglercraft-1-5, fnaf-sister-location.

## What to send back
Game name, what you did, what happened, browser, and a screenshot if something looks wrong.
