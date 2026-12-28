---
versions: '1.0+1.1'
---

# Quick Menu

Press the **Menu button** anywhere (Home, Settings, a game, a stream, a video) to
open the Quick Menu. It shows the most useful actions for what you are doing. The
clock and the battery are at the top.

## Sections

| | |
|---|---|
| ![Over a game](images/qm_game.png) | ![Audio output and volume](images/qm_audio.png) |
| *Over a game* | *Audio output and volume* |
| ![Music while playing](images/qm_music_game.png) | ![Power menu](images/power_menu.png) |
| *Music while playing* | *Power menu* |


**GAME** (only during a game, always first)

- Resume
- Save State, Load State, State Slot (shows when each slot was saved)
- Player Assignment (when an external controller is connected)
- Stylus, Screen Layout and Small Screen Position (Nintendo DS games, see [Playing Games](Playing-Games.md#nintendo-ds))
- Disc (games on more discs, see [Playing Games](Playing-Games.md#games-on-more-discs))
- Restart Game
- Cheats, Netplay (see [Playing Games](Playing-Games.md))
- RetroArch: opens RetroArch's own menu, for advanced settings (only with
  **Settings → Gaming → RetroArch in the Quick Menu** on)
- Screenshot
- Performance Overlay: frame rate, CPU, temperature, battery on top of the game
- <span class="v11">1.1</span> Auto Swap Screens (Nintendo DS): the two screens swap by themselves when the game
  needs it
- <span class="v11">1.1</span> Emulator Menu: the emulator's own menu, with a
  [standalone emulator](Standalone-Emulators.md)
- Quit Game

Load State, Restart Game and Quit Game ask for a second press, so you do not lose
progress by mistake. The game is paused while the menu is open.

**GAME / PORTMASTER / TERMINAL / RETROARCH** (during a port, over PortMaster's own
screen, the Terminal or RetroArch's menu): Resume and Quit (Quit Game, Quit
PortMaster, Quit Terminal, Quit RetroArch). The port pauses while the menu is open.
<span class="v11">1.1</span> **Game Menu** opens the port's own menu, if it has one. With **Hold Menu for Quick Menu**
on, a short press goes to the port and a long one opens the Quick Menu. See
[Ports and PortMaster](Ports-and-PortMaster.md).

**STREAM / STEAM LINK** (during a PC stream): Resume, PC Home Button, Steam Quick
Access, Performance Overlay, Quit and Close Application. See [PC Streaming](PC-Streaming.md).

**MUSIC** (while music plays): pause/play, previous/next track, Music Volume, Game
Volume (during a game), Stop Music.

**BACKGROUND TASK**: a running job, such as a backup or a download, with its
progress and a Stop action.

**DISPLAY & AUDIO**

- **Audio**: left/right change the volume of the current output; confirm chooses the
  output (speaker, headphones, HDMI, Bluetooth, or Automatic).
- **Brightness**.
- **Cast Screen**: send the screen to a TV (see [Screen Casting](Screen-Casting.md)).

**USER** (not during a game)

- Switch User

**SYSTEM**

- Battery Saver: on or off (lower CPU speed and lights; also in Settings → Power)
- <span class="v11">1.1</span> Wi-Fi and Bluetooth: on or off
- Sleep, Reboot, Power Off (Reboot and Power Off ask for a second press)

## Notifications

| | |
|---|---|
| ![State saved](images/notif_game_saved.png) | ![Headphones connected](images/notif_headphones.png) |
| *State saved* | *Headphones connected* |


Notifications appear in the top right corner, over games too: saved states,
controllers connecting, low battery, Wi-Fi, finished downloads. Long tasks (a backup,
a download) stay on screen with their progress until they finish.
