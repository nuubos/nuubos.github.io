---
versions: '1.1'
---

# Pocket Native

<sub>[Systems](Systems-and-Emulators.md) › [Handhelds](Systems-Handhelds.md) › Pocket Native</sub>

nuubOS plays Nintendo 3DS games built with
[Pocket Native](https://github.com/whovian64/pocket-native). It is not a classic
emulator: each game is first turned into a native program **on your PC**, which takes a
few seconds for most games. You then copy the result to the console.

nuubOS does not include Pocket Native or any game, and does not download them.
You bring your own.

## What you need

- Your own games, dumped from your own console (`.3ds`, `.cci` or `.cia`). If they are
  encrypted, you also need your console's `aes_keys.txt`.
- A Windows or Linux PC with the **Pocket Native kit**, from its
  [latest release](https://github.com/whovian64/pocket-native/releases/latest):
  `pocket-native-kit.exe` for Windows, the `.AppImage` for Linux.
- Room on the card for about the size of the game.

Check the [compatibility list](https://github.com/whovian64/pocket-native/blob/master/docs/compatibility.md)
first: Pocket Native is young, and not every game works yet.

## Put a game on the console

1. Open the kit on your PC and add your games. Leave **Precache shaders** ticked: games
   stutter less.
2. Click **Build**, then **Open the build folder**. You see a folder called
   `Pocket Native`.
3. Copy that whole folder into **`roms/3ds/`** on the console, or into the same folder on
   SD2. Use the card, [Files](Files.md) or [Remote Access](Remote-Access.md).
4. A few seconds after the copy ends, the game is in your library under
   **Nintendo 3DS**. Get its cover like for any other game.

The kit's own guide says to use the *ports* folder. On nuubOS it is `roms/3ds`.

**More games, or a new version of Pocket Native:** build again with the kit and copy the
new `Pocket Native` folder over the old one. Your saves stay. Before you update the kit,
save inside the game: save states from an older version may not load.

## Playing

- **The first start takes a few minutes.** The screen says "Preparing shaders". Let it
  finish: it happens once, and the game stutters if you skip it. It can come back after an
  update of Pocket Native.
- **Pocket Native has its own menu**: tap **FN**, or press **L3 + R2** if your console has
  no FN button. It has the screen layout, the resolution, the frame cap, the buttons and
  the save states.
- **Touch screen**: the right stick moves a cursor on the bottom screen and **R2** taps.
- **To quit**, open the [Quick Menu](Quick-Menu.md) and choose **Quit**. Save inside the
  game first.
- Your saves are kept in your [profile](Users-and-Profiles.md), like those of every other
  game.

## Speed

These are heavy games for this hardware. Some run well, others slow down in busy scenes.
Things to try, in Pocket Native's menu:

- **Settings → Resolution**: 0.75x or 0.5x.
- **Settings → Speed → Frame cap**: nuubOS starts at 60 fps. 30 can be steadier in heavy games.

In nuubOS, **Game Details → Game Settings → Video Driver** chooses how the game draws.
**Auto** is Vulkan, the smoother one in our tests (up to 1.1 RC 2 it was OpenGL ES). If a
game looks wrong, try **OpenGL**.

## Good to know

- **The Pocket Native app**, which builds games on the handheld itself, is not in the
  library on nuubOS. Build your games on a PC.
- **Download Play** is not available.
- **Local wireless** between two consoles is not tested on nuubOS yet.

## If something goes wrong

| | |
|---|---|
| **The game is not in the library** | The `Pocket Native` folder must be in `roms/3ds`, with `engine`, `games` and `roms` inside it. If the copy stopped halfway, copy the folder again |
| **The game does not start** | Some files may be damaged. Copy the whole folder again |
| **It crashes or looks wrong** | In Pocket Native's menu, try **Advanced settings → Most compatible**, then **Restart game** |

Still stuck? Write in **#pocket-native** on our [Discord](https://discord.gg/VHfUANfVvX):
say which game, which console and which version of Pocket Native, and attach the report
from **Advanced settings → Save report** in Pocket Native's menu. Problems with the game
itself go to [Pocket Native's issues](https://github.com/whovian64/pocket-native/issues).
