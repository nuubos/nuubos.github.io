---
versions: '1.0+1.1'
---

# Home and Game Library

## Home

| | |
|---|---|
| ![Recently Played](images/home_recent.png) | ![Systems and Collections](images/home_shelf.png) |
| *Recently Played* | *Systems and Collections* |


Move between the rows of Home with up and down:

- **Recently Played**: your last 15 games, with the cover, system, when you last
  played and for how long. The console starts here.
- **Systems**: every system that has games.
- **Collections**: your own lists of games.
- **Applications**: Files, Media, Moonlight, Steam Link, Netplay, [PortMaster](Ports-and-PortMaster.md),
  Terminal and RetroArch (see below). <span class="v11">1.1</span> [KOReader](KOReader.md) and the
  [apps you add](External-Applications.md).

Going past the last item of a row brings you back to the first (turn it off in
**Settings → Library → Wrap Around Rows**).

The top bar shows your name, the time, battery, Wi-Fi, Bluetooth headphones,
connected controllers and a mute icon when the sound is off. Home can play background music
(see [Settings](Settings-Display-and-Audio.md)).

## Starting a game

| | |
|---|---|
| ![Hold confirm: Start Game](images/start_game.png) |   |
| *Hold confirm: Start Game* |   |


- **Confirm** on a game: it starts where you left it (your latest save state, if
  any).
- **Hold confirm**: **Start Game** opens. Choose **Start from the Beginning** or one
  of your save states, newest first.
  <span class="v11">1.1</span> Each save shows its picture, and the top face button deletes it.
- **Top face button**: **Game Details**.

A game whose file is on an SD2 card that is not inserted shows as *Unavailable*.

## Game Details

| | |
|---|---|
| ![Game Details](images/game_details.png) | ![Tags](images/game_details_tags.png) |
| *Game Details* | *Tags* |


Cover, description, year, genre, developer, players, rating, and your play time.
Actions along the bottom (move with left/right):

- **Play**
- <span class="v11">1.1</span> **Start from the Beginning**, and **Start Game** with all your saves
- <span class="v11">1.1</span> **Rename**: give the game your own name in the list
- **Collections**: add or remove the game from collections
- **Tags**: Backlog, Playing, Completed, 100%, Dropped and Broken
- **Game Settings**: emulator, picture, accuracy, resolution, frameskip and controls
  for this game only (see [Playing Games](Playing-Games.md#game-settings))
- **Update** / **Advanced Search**: download its cover and information again, or
  search with a better name, another system or another cover region (see
  [Game Metadata](Game-Metadata.md#fix-a-single-game))
- **Reset Play Statistics**
- **Delete Game**: deletes the file, or the whole folder of a game kept in its own
  folder (saves are kept)

## Collections

| | |
|---|---|
| ![A system page](images/home_grid.png) | ![Collections](images/home_collections.png) |
| *A system page* | *Collections* |


Make your own lists: Game Details → **Collections** → New Collection. Collections
appear on Home, in their own row. On a collection, the top face button opens its
management (rename, delete).

In a system's or collection's game list, **L1 / R1** go to the previous or next
system or collection, and **L2 / R2** move a page up or down.

<span class="v11">1.1</span> Prefer names to covers? **Settings → Library → Game View → List**.

## Terminal and RetroArch

**Home → Applications → Terminal** opens a command line on the console, the same as
an SSH login. With the controller: confirm is Enter, back is Esc, the top button
shows or hides the on-screen keyboard, the left button is Tab, the D-pad moves the
cursor, L1/R1 scroll, L2/R2 change the text size and Select is Ctrl+C. With a USB or
Bluetooth keyboard connected, the on-screen keyboard stays hidden. **Menu + Start**
or the Quick Menu closes it.

**Home → Applications → RetroArch** opens RetroArch's own menu without a game, for
advanced options (see [Playing Games](Playing-Games.md#retroarchs-own-menu)).

## Find a Game

| | |
|---|---|
| ![Find a Game](images/home_find.png) | ![Results](images/home_find_results.png) |
| *Find a Game* | *Results* |


Press **Select** on Home. Search by title, or filter by system, collection, tag,
decade, genre, number of players, or only games you have never played. **Random
Game** picks one for you, **Random Unplayed Game** one you have never played. Pressing Select on a system page searches only that system.

## Play history on several consoles

With [Syncthing](Syncthing.md) and *Play Activity* on, your play time and last played
dates add up across all your consoles.
