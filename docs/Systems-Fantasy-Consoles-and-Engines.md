---
versions: '1.0+1.1'
---

# Fantasy Consoles and Engines

<sub>[Systems](Systems-and-Emulators.md) › Fantasy Consoles and Engines</sub>

Modern "fantasy consoles" and game engines.

**Bold** = the emulator a game uses unless you choose another in **Game Details → Game Settings → Emulator**. Put the games in `roms/<folder>/` on the console or in the `roms` folder of SD2.

| System | Folder | Emulators | File types | BIOS |
|---|---|---|---|---|
| PICO-8 | `pico8`<br><sub>also pico</sub> | **FAKE-08** · PICO-8, your own copy (1.1) | p8, p8.png | — |
| TIC-80 | `tic80`<br><sub>also tic</sub> | **TIC-80** | tic | — |
| Lutro | `lutro` | **Lutro** | lutro, lua | — |
| J2ME, Java phone games (1.1) | `j2me`<br><sub>also java, javamobile, midlet</sub> | **FreeJ2ME-Plus** | jar, kjx | — |
| ScummVM | `scummvm`<br><sub>also scumm, pointandclick</sub> | **ScummVM** | scummvm | — |

## Good to know

- PICO-8 cartridges (`.p8` or `.p8.png`) run on FAKE-08: no PICO-8 licence needed to play them.
- <span class="v11">1.1</span> If you own PICO-8, copy `pico8_64` and `pico8.dat` from its **Raspberry Pi 64-bit** version into `bios/pico-8/`. Your cartridges then run on the original, and **PICO-8 Splore** appears in Applications. The original has no save states.
- ScummVM: one folder per game. In 1.0 it needs a `<name>.scummvm` file in it; in 1.1 the plain folder is enough. The list of supported games is on scummvm.org.

---

Other systems: [Home Consoles](Systems-Home-Consoles.md) · [Handhelds](Systems-Handhelds.md) · [Arcade](Systems-Arcade.md) · [Computers](Systems-Computers.md) · [Fantasy Consoles and Engines](Systems-Fantasy-Consoles-and-Engines.md)
