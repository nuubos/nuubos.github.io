---
versions: '1.0+1.1'
---

# Known Issues

What is known not to work in nuubOS. Fixes arrive first in the 1.1 "Beacon"
[nightlies](Nightly-Builds.md), then in the next stable release, 1.1.0. The
[Roadmap](https://github.com/nuubos/nuubOS/blob/main/ROADMAP.md) shows their status. Please report anything else in the
[issue tracker](https://github.com/nuubos/nuubOS/issues) or on
[Discord](https://discord.gg/VHfUANfVvX), with a diagnostic report (**Settings → System
→ Troubleshooting → Diagnostics**).

## Devices

- RG28XX: no picture in 1.0. 1.1 RC 1 has a fix, not confirmed on a console yet:
  tell me if you try it ([#50](https://github.com/nuubos/nuubOS/issues/50)).
- RG34XX SP: on some units Wi-Fi does not connect.
- RG35XX SP: once, after a whole night of sleep, the console woke with no sound and a
  frozen game. If it happens to you, create a diagnostic report before restarting.
- RG35XX SP: one unit stops at a black screen after the boot logo with
  `DEVICE=rg35xx-sp` (another boots fine). If yours does, please send the
  `nuubos-debug` folder from the NUUBOS_BOOT drive in an issue.

## Stability

- If your console freezes or restarts by itself, turn **Fast Startup** off
  (**Settings → System → EXPERIMENTAL**). It is off by default in 1.0 and on by default
  in 1.1. If it still happens, note what you were doing and report it.
- Restarting the interface while a game runs (for example after a crash) can leave
  the game running invisibly; restart the console.

## Games

- PSP: in some games, RetroArch's Auto Frameskip together with a frameskip value makes
  the game run too fast. If a PSP game runs fast, set **Frameskip** to Off in its
  Game Settings.
- Nintendo DS: graphics glitches in some games
  ([#34](https://github.com/nuubos/nuubOS/issues/34)).
- Covers and game info: some PlayStation games are not found.
- PSP: heavy 3D games draw fewer frames (they keep full game speed); right after
  loading, a heavy scene can take a few seconds to settle.
- Nintendo 64: some games run below full speed; homebrew built with recent libdragon
  does not boot. If a game shows graphics errors, pick Mupen64Plus-Next-nuubOS in
  its Game Settings.
- Nintendo DS: the Large Top Screen and Picture in Picture layouts show the picture
  one frame later than the others.
- On a TV, Saturn and Dreamcast games are drawn at a lower resolution than the
  other systems (540 and 480 lines), to keep them at full speed.
- Commodore 64/128, Plus/4 and VIC-20 need ROM files that nuubOS does not include (see [BIOS Files](BIOS-Files.md)).
- Achievement unlocks show RetroArch's own popup, not a nuubOS notification.
- Closing a game from RetroArch's own menu skips nuubOS's automatic save state.
- Rumble: controllers whose Linux driver has no rumble support (for example some
  8BitDo pads over Bluetooth) do not rumble.
- Netplay works only on the local network.
- The PortMaster file patcher's animated background shakes
  ([#40](https://github.com/nuubos/nuubOS/issues/40)).
- With an Xbox-style controller, A and B are swapped in ports (they follow the
  console's labels).
  See [Ports and PortMaster](Ports-and-PortMaster.md).

## Streaming, media, casting

- Jellyfin: plain `http://` addresses only.
- Screen casting does not work with every TV yet. If yours fails, tell us the model.

## Other

- Translations: most of the 29 languages were written by machine and need review by
  native speakers. Corrections are welcome.
- No right-to-left languages yet (Arabic, Hebrew, Persian).

## Fixed in 1.1

These happen in 1.0 only. They are fixed in the 1.1 nightlies and will be in 1.1.0:

- 32-bit ports (many PortMaster ports) and ports made for X11 do not run.
- Some 3D scenes of ports stop with GPU errors
  ([#44](https://github.com/nuubos/nuubOS/issues/44)).
- Some CPS arcade games show a wrong name in the library.
- The charge limit is not always respected.
- The battery percentage can jump, or be off right after a charge.
- A Bluetooth controller paired with something else in the meantime never connects again.
- A full card or a power cut while saving can damage the save.
- After sleep, Wi-Fi reconnects to a network you disconnected from.
- **Get More Emulators** in a system's settings closes without doing anything; it works
  from a game's settings.
- On some long-used consoles an update restarts into the old version. If yours does,
  make a backup, flash the new image and restore the backup.
- Web Administration: the Audio page can fail in the first seconds after a start.
