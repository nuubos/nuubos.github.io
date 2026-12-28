---
versions: '1.0+1.1'
---

# Systems and Emulators

nuubOS plays games through [RetroArch](https://www.retroarch.com/) and libretro emulators ("cores") chosen and tuned for the H700: **84 systems**. Each system has a default emulator; where there are more, pick one per game in **Game Details → Game Settings → Emulator**. **Get More Emulators** in the same place downloads other cores from the libretro servers. <span class="v11">1.1</span> Some systems use a [standalone emulator](Standalone-Emulators.md), and you can add your own.

## Browse by kind

| | |
|---|---|
| **[Home Consoles](Systems-Home-Consoles.md)** | NES, SNES, N64, Mega Drive, Saturn, Dreamcast, PlayStation, PC Engine, Atari... |
| **[Handhelds](Systems-Handhelds.md)** | Game Boy family, DS, PSP, Game Gear, Neo Geo Pocket, WonderSwan, Lynx... |
| **[Arcade](Systems-Arcade.md)** | FinalBurn Neo, MAME 2003-Plus, CPS 1-3, Neo Geo, NAOMI, Atomiswave |
| **[Computers](Systems-Computers.md)** | Commodore, Amiga, MS-DOS, Atari ST, MSX, ZX Spectrum, PC-98, X68000... |
| **[Fantasy Consoles and Engines](Systems-Fantasy-Consoles-and-Engines.md)** | PICO-8, TIC-80, Lutro, ScummVM, Java phone games (1.1) |

## Folders

Put games in `roms/<folder>/` on the console (internal storage) or in the `roms` folder of the SD2 card; sub-folders are fine. Each system page lists the folder and the other names nuubOS recognises: upper/lower case, spaces and punctuation do not matter, so `Super Nintendo`, `SNES` and `snes` are the same folder.

Systems marked *Required* in the BIOS column need firmware files: see [BIOS Files](BIOS-Files.md).

## How well do they run?

The H700 is a modest chip (four Cortex-A53 cores, a small Mali-G31 GPU):

| | |
|---|---|
| **Full speed** | everything up to the 16-bit consoles, the Game Boy family, PlayStation (at twice its resolution), most arcade games, home computers, the Nintendo DS games we tested |
| **Most games** | Nintendo 64, Dreamcast, Saturn: some games are slow |
| **Light games** | PSP: heavy 3D games keep their real speed but draw fewer frames |

Emulators named **-nuubOS** are versions tuned by nuubOS for the H700; the original versions stay available under **Get More Emulators**.

If a game is slow: try the other emulator in Game Settings, turn off Bezels and the CRT Effect for that game, or turn off Battery Saver in the Quick Menu.

## All systems

[Amiga](Systems-Computers.md) · [Amstrad CPC](Systems-Computers.md) · [Apple II](Systems-Computers.md) · [Arcade](Systems-Arcade.md) · [Atari 2600](Systems-Home-Consoles.md) · [Atari 5200](Systems-Home-Consoles.md) · [Atari 7800](Systems-Home-Consoles.md) · [Atari 800](Systems-Computers.md) · [Atari Lynx](Systems-Handhelds.md) · [Atari ST](Systems-Computers.md) · [Atari XE](Systems-Computers.md) · [Atomiswave](Systems-Arcade.md) · [Channel F](Systems-Home-Consoles.md) · [ColecoVision](Systems-Home-Consoles.md) · [Commodore 128](Systems-Computers.md) · [Commodore 64](Systems-Computers.md) · [Commodore Plus/4](Systems-Computers.md) · [Commodore VIC-20](Systems-Computers.md) · [CPS-1](Systems-Arcade.md) · [CPS-2](Systems-Arcade.md) · [CPS-3](Systems-Arcade.md) · [Dragon 32/64](Systems-Computers.md) · [Dreamcast](Systems-Home-Consoles.md) · [Famicom Disk System](Systems-Home-Consoles.md) · [FinalBurn Neo](Systems-Arcade.md) · [FM Towns](Systems-Computers.md) · [Gamate](Systems-Handhelds.md) · [Game Boy](Systems-Handhelds.md) · [Game Boy Advance](Systems-Handhelds.md) · [Game Boy Color](Systems-Handhelds.md) · [Game Gear](Systems-Handhelds.md) · [Game.com](Systems-Handhelds.md) · [Intellivision](Systems-Home-Consoles.md) · [Lutro](Systems-Fantasy-Consoles-and-Engines.md) · [Macintosh](Systems-Computers.md) · [MAME](Systems-Arcade.md) · [Master System](Systems-Home-Consoles.md) · [Mega Drive / Genesis](Systems-Home-Consoles.md) · [Mega Duck](Systems-Handhelds.md) · [Mega-CD / Sega CD](Systems-Home-Consoles.md) · [MS-DOS](Systems-Computers.md) · [MSX](Systems-Computers.md) · [NAOMI](Systems-Arcade.md) · [Neo Geo](Systems-Arcade.md) · [Neo Geo (Geolith)](Systems-Arcade.md) · [Neo Geo CD](Systems-Home-Consoles.md) · [Neo Geo Pocket](Systems-Handhelds.md) · [Nintendo 64](Systems-Home-Consoles.md) · [Nintendo DS](Systems-Handhelds.md) · [Nintendo Entertainment System](Systems-Home-Consoles.md) · [Odyssey²](Systems-Home-Consoles.md) · [Oric](Systems-Computers.md) · [Palm OS](Systems-Computers.md) · [PC Engine / TurboGrafx-16](Systems-Home-Consoles.md) · [PC Engine CD](Systems-Home-Consoles.md) · [PC-88](Systems-Computers.md) · [PC-98](Systems-Computers.md) · [PICO-8](Systems-Fantasy-Consoles-and-Engines.md) · [PlayStation](Systems-Home-Consoles.md) · [PlayStation Portable](Systems-Handhelds.md) · [Pokémon Mini](Systems-Handhelds.md) · [SAM Coupé](Systems-Computers.md) · [Satellaview](Systems-Home-Consoles.md) · [ScummVM](Systems-Fantasy-Consoles-and-Engines.md) · [Sega 32X](Systems-Home-Consoles.md) · [Sega Saturn](Systems-Home-Consoles.md) · [SG-1000](Systems-Home-Consoles.md) · [Sharp X1](Systems-Computers.md) · [Sharp X68000](Systems-Computers.md) · [Sord M5](Systems-Computers.md) · [Sufami Turbo](Systems-Home-Consoles.md) · [Super Cassette Vision](Systems-Home-Consoles.md) · [Super Nintendo](Systems-Home-Consoles.md) · [Super Vision 8000](Systems-Home-Consoles.md) · [Supervision](Systems-Handhelds.md) · [TI-99/4A](Systems-Computers.md) · [TIC-80](Systems-Fantasy-Consoles-and-Engines.md) · [TRS-80](Systems-Computers.md) · [TRS-80 Color Computer](Systems-Computers.md) · [V.Smile](Systems-Home-Consoles.md) · [Vectrex](Systems-Home-Consoles.md) · [Virtual Boy](Systems-Handhelds.md) · [WonderSwan](Systems-Handhelds.md) · [ZX Spectrum](Systems-Computers.md)

## Licenses

Some emulators (FinalBurn Neo, Genesis Plus GX, MAME 2003-Plus, PicoDrive, Snes9x, Mu) are licensed for noncommercial use only. The full list with licenses is in [package/libretro/README.md](https://github.com/nuubos/nuubOS/blob/main/package/libretro/README.md).
