---
versions: '1.0+1.1'
---

# Handhelds

<sub>[Systems](Systems-and-Emulators.md) › Handhelds</sub>

Portable consoles, from the Game Boy to the PSP.

**Bold** = the emulator a game uses unless you choose another in **Game Details → Game Settings → Emulator**. Put the games in `roms/<folder>/` on the console or in the `roms` folder of SD2.

| System | Folder | Emulators | File types | BIOS |
|---|---|---|---|---|
| Game Boy | `gb`<br><sub>also gameboy</sub> | **Gambatte** · mGBA | gb, zip | [Optional](BIOS-Files.md#optional) |
| Game Boy Color | `gbc`<br><sub>also gameboycolor</sub> | **Gambatte** · mGBA | gbc, zip | [Optional](BIOS-Files.md#optional) |
| Game Boy Advance | `gba`<br><sub>also gameboyadvance</sub> | **mGBA** · arqGBA (1.1) | gba, zip | [Optional](BIOS-Files.md#optional) |
| Nintendo DS | `nds`<br><sub>also ds, nintendods</sub> | **melonDS-nuubOS** | nds, zip | [Optional](BIOS-Files.md#optional) |
| Nintendo 3DS <span class="v11">1.1</span> | `3ds` | **Pocket Native** | Games built on a PC: [Pocket Native](Pocket-Native.md) | — |
| Virtual Boy | `virtualboy`<br><sub>also vb</sub> | **Beetle VB** | vb, zip | — |
| Game Gear | `gamegear`<br><sub>also gg, gear, segagamegear</sub> | **Genesis Plus GX** · PicoDrive | gg, zip | [Optional](BIOS-Files.md#optional) |
| PlayStation Portable | `psp`<br><sub>also playstationportable</sub> | **PPSSPP-nuubOS** (1.1: PPSSPP standalone) | iso, cso, chd, pbp | — |
| Neo Geo Pocket | `ngp`<br><sub>also neogeopocket, ngpc, neogeopocketcolor</sub> | **Beetle NeoPop** | ngp, ngc, zip | — |
| WonderSwan | `wonderswan`<br><sub>also ws, wsc, wonderswancolor</sub> | **Beetle Cygne** | ws, wsc, zip | — |
| Atari Lynx | `lynx`<br><sub>also atarilynx</sub> | **Handy** | lnx, zip | [Optional](BIOS-Files.md#optional) |
| Pokémon Mini | `pokemini`<br><sub>also pokemonmini</sub> | **PokeMini** | min, zip | [Optional](BIOS-Files.md#optional) |
| Supervision | `supervision`<br><sub>also watarasupervision</sub> | **Potator** | sv, zip | — |
| Mega Duck | `megaduck`<br><sub>also cougarboy, welbackmegaduck</sub> | **SameDuck** | bin, zip | — |
| Gamate | `gamate`<br><sub>also bitcorpgamate</sub> | **MAME** | bin, zip | Machine ROM set |
| Game.com | `gamecom`<br><sub>also tigergamecom</sub> | **MAME** | tgc, bin, zip | Machine ROM set |

## Good to know

- Nintendo DS uses melonDS-nuubOS, tuned for the H700: the games we tested hold 60 fps. Screen layouts and the stylus: [Playing Games](Playing-Games.md#nintendo-ds).
- PSP: light games run at full speed; heavy 3D games keep their real speed but draw fewer frames. <span class="v11">1.1</span> The [standalone PPSSPP](Standalone-Emulators.md) is the default and is faster in heavy games.

---

Other systems: [Home Consoles](Systems-Home-Consoles.md) · [Handhelds](Systems-Handhelds.md) · [Arcade](Systems-Arcade.md) · [Computers](Systems-Computers.md) · [Fantasy Consoles and Engines](Systems-Fantasy-Consoles-and-Engines.md)
