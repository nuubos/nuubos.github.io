---
versions: '1.0+1.1'
---

# Library

<sub>[Settings](Settings.md) › Library</sub>

> **How to get here:** on Home press **Start**, move down to **Library** on the left, then press the bottom button to enter. Move with the D-pad, change a value with **left/right** or the **bottom button**, go back with the **right button**.

![Library](images/library.png)

Your game library, its covers and information, and the files games need. These settings are the same for everyone on the console.

> The page is shown as in 1.1. In 1.0 some rows are in another order.

## LIBRARY

### Scan for New Games

Looks for games you copied to the cards since the last time. The console also does it at every start and after uploads from the web panel.

### Show Unavailable Games

Off (default): games whose file is missing, or that sit on an SD2 card that is not inserted, are hidden. On: they appear marked *Unavailable*, so you can see them or delete them from Game Details.

## HOME SCREEN

### Game View

<span class="v11">1.1</span> How systems and collections show their games: **Covers** (default) or **List**.

### Separate Regional and Hack Folders

<span class="v11">1.1</span> Off (default): games in folders such as `famicom` or `snes-hacks` appear with their main system. On: each of those folders gets its own section.

### Wrap Around Rows

On (default): on Home, going past the last item of a row returns to the first, and the other way round.

## COVERS & INFO

### Metadata Source

Where covers and descriptions come from: **ScreenScraper** (best, needs no account), **TheGamesDB**, or **libretro** (covers only). See [Game Metadata](Game-Metadata.md).

### Cover Region

Box art from this region when there is one: **Automatic**, **USA**, **Europe**, **Japan** or **World**. **Fill Missing Data** changes the covers already downloaded.

### ScreenScraper Account and TheGamesDB API Key

Optional. An account gives more downloads per day.

### Get Metadata for All Games

Downloads covers and details for the whole library. It runs in the background: keep playing, the Quick Menu shows the progress.

### Fill Missing Data

Only for games still missing a cover or details. You can skip games tried recently.

### Metadata in Your Language

Downloads the descriptions again in your language. Languages already downloaded stay saved.

### Re-download All Metadata

<span class="v11">1.1</span> Replaces the covers and details of every game, using the source and language you have set now. Games that are not found keep what they have.

## FILES

![Library: files](images/library_files.png)

### BIOS Files

Every system that needs firmware files, yours first, with **ready**, **missing** or **invalid** for each file. See [BIOS Files](BIOS-Files.md).

### Cheat Collection

Downloads (about 37 MB) or updates the libretro cheat collection, used by Quick Menu → Cheats.

---

Settings: [General](Settings-General.md) · [Connectivity](Settings-Connectivity.md) · [Controllers & Input](Settings-Controllers-and-Input.md) · [Gaming](Settings-Gaming.md) · [Library](Settings-Library.md) · [Display & Audio](Settings-Display-and-Audio.md) · [Power](Settings-Power.md) · [System](Settings-System.md)
