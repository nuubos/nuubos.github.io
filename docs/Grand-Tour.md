---
versions: '1.0+1.1'
---

# Grand Tour

A walk through nuubOS, one screen at a time, in the order you meet them. Each stop
shows what is on the screen, which buttons do what, and where to read more.

nuubOS never prints A/B/X/Y: the four face buttons are drawn as **four dots** with
the one to press filled in. *Bottom button* = the one nearest to you. Full list:
[Controls](Controls.md).

**Stops:** [1 Who is playing](#1-who-is-playing) · [2 Home](#2-home) ·
[3 Systems and Collections](#3-systems-and-collections) · [4 A system's games](#4-a-systems-games) ·
[5 Find a Game](#5-find-a-game) · [6 Game Details](#6-game-details) ·
[7 Playing](#7-playing) · [8 Quick Menu](#8-quick-menu) · [9 Applications](#9-applications) ·
[10 Settings](#10-settings) · [11 From your computer](#11-from-your-computer)

---

## 1. Who is playing

![Who is playing](images/user_picker.png)

With more than one user, the console asks who is playing when it starts (or goes
straight to the boot user, if you set one). Each user has their own saves, history,
language, theme and controls.

- **Move** and **confirm** to pick a user.
- Switch later from the Quick Menu: **Switch User**.

More: [Users and Profiles](Users-and-Profiles.md).

---

## 2. Home

![Home](images/home_recent.png)

The first row is **Recently Played**: the big cover is the game you played last,
with how long ago and for how long.

| Button | Action |
|---|---|
| Bottom button | Play (from where you left off) |
| Hold the bottom button | **Start Game**: from the beginning or from a save state |
| Top button | Game Details |
| Up / Down | Rows: Recently Played, Systems, Collections, Applications |
| Select | Find a Game |
| Start | Settings |
| Menu button | Quick Menu |

More: [Home and Game Library](Home-and-Game-Library.md).

---

## 3. Systems and Collections

![Systems](images/home_shelf.png)

**Systems** shows every console with games on your cards, with the covers of the
games you played most recently. **Collections** are your own lists (Favourites,
Couch Co-op...); the last card makes a new one.

Confirm opens the system or collection.

More: [Systems and Emulators](Systems-and-Emulators.md) · [Collections](Home-and-Game-Library.md#collections).

---

## 4. A system's games

![Game grid](images/home_grid.png)

All the games of a system as covers. Games on an SD2 card that is not inserted show
as *Unavailable* until the card is back.

- **Move** through the covers, **confirm** to play, **top button** for Game Details.
- **Back** returns to Home.

Missing covers? See [Game Metadata](Game-Metadata.md).

---

## 5. Find a Game

![Find a Game](images/home_find_results.png)

Press **Select** anywhere on Home. Type part of a title with the on-screen keyboard,
or use the filters: **System**, **Decade**, **Genre**, **Players**, **Never Played**.
Results update as you type.

More: [Find a Game](Home-and-Game-Library.md#find-a-game).

---

## 6. Game Details

![Game Details](images/game_details.png)

Cover, description, release year, genre, players, rating and your play time. The
row of buttons:

| Action | What it does |
|---|---|
| **Play** | Start the game |
| **Collections** | Add it to or remove it from collections |
| **Tags** | Backlog, Playing, Completed, 100%, Dropped, Broken |
| **Game Settings** | Emulator, picture, accuracy, resolution, frameskip and controls for this game only |
| **Get / Update Metadata** | Download cover and details again |
| **Advanced Search** | The name, system and cover region used to look the game up, if the match was wrong |
| **Reset Play Statistics** | Forget play time and history for this game |
| **Music & Videos Access** | Ports only: let this port read your music and videos (off by default) |
| **Delete Game** | Delete the game file, or the whole folder of a game kept in its own folder (or, for an unavailable game, only remove it from the library). Press twice to confirm. Saves are kept |

More: [Game Details](Home-and-Game-Library.md#game-details) · [Game settings](Playing-Games.md#game-settings).

---

## 7. Playing

![Start Game](images/start_game.png)

Hold the bottom button on a game to choose where to start: from the beginning, from
the automatic save or from any save slot, with its picture and time.

In a game, the **Menu button** held with another button runs a hotkey: Menu + R1
saves, Menu + L1 loads, Menu + Start saves and quits. All of them: [Controls](Controls.md#in-games-hotkeys).

Sleeping or switching off saves the game where it is. More: [Playing Games](Playing-Games.md).

---

## 8. Quick Menu

![Quick Menu](images/qm_game.png)

Press the **Menu button** at any time: in a game, in a stream, while music plays.
The game pauses and waits.

- **GAME**: resume, save and load states, slot, restart, cheats, netplay,
  screenshot, performance overlay, quit.
- **DISPLAY & AUDIO**: volume and audio output, brightness, cast the screen.
- **USER**: switch user (not during a game).
- **SYSTEM**: Battery Saver on/off, sleep, restart, power off. <span class="v11">1.1</span> Wi-Fi and Bluetooth on/off.

More: [Quick Menu](Quick-Menu.md).

---

## 9. Applications

| | |
|---|---|
| ![Media](images/media_home.png) | ![Moonlight](images/moonlight_pcs.png) |
| **[Media Player](Media-Player.md)**: music and video from the cards, your NAS or Jellyfin | **[PC Streaming](PC-Streaming.md)**: Moonlight and Steam Link |
| ![Files](images/files_actions.png) | ![Netplay](images/netplay.png) |
| **[Files](Files.md)**: copy, move and rename between cards, USB drives and network folders | **Netplay**: join a game hosted by another console on your Wi-Fi ([Playing Games](Playing-Games.md#netplay-local-network)) |

**[PortMaster](Ports-and-PortMaster.md)** installs ports, PC games and engines made for handhelds; they appear under the **Ports** system.

<span class="v11">1.1</span> **[KOReader](KOReader.md)** reads books and comics, and you can [add your own apps](External-Applications.md).

**Terminal** opens a command line on the console, and **RetroArch** opens RetroArch's own menu without a game ([Home and Game Library](Home-and-Game-Library.md#terminal-and-retroarch)).

---

## 10. Settings

![Settings](images/general_profile.png)

Press **Start** on Home. Categories are on the left; moving over one shows its page
on the right. A **USER** chip marks settings of the current user, **DEVICE** settings
that apply to everyone.

| Category | Inside |
|---|---|
| [General](Settings-General.md) | Profile, language, theme (Mood in 1.0), users, date and time, keyboard |
| [Connectivity](Settings-Connectivity.md) | Wi-Fi, Bluetooth, screen casting, SSH, file sharing, web panel, Tailscale |
| [Controllers & Input](Settings-Controllers-and-Input.md) | Players, remapping, Confirm/Back swap, game hotkeys, vibration, RGB lights |
| [Gaming](Settings-Gaming.md) | System Settings, picture position, bezels, CRT, save slots, Syncthing, achievements, overlay |
| [Library](Settings-Library.md) | Scan for games, covers and info, BIOS files, cheats |
| [Display & Audio](Settings-Display-and-Audio.md) | Brightness, text size, audio output, volume, sounds |
| [Power](Settings-Power.md) | Battery Saver, sleep, HyperSleep, power button, charge limit, battery |
| [System](Settings-System.md) | Storage (data and ports on SD2), updates, information, backup, recovery, reset, experimental features |

---

## 11. From your computer

Turn on **Web Administration** in Settings → Connectivity and open the address it
shows in your browser: upload games and BIOS files, browse the library, change
settings. More: [Web Control Panel](Web-Control-Panel.md) · [Remote Access](Remote-Access.md) ·
[Syncthing](Syncthing.md).

---

That is the tour. Something not working? [Troubleshooting](Troubleshooting.md) and
[Known Issues](Known-Issues.md).
