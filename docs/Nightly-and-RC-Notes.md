---
versions: 'all'
---

# Nightly and RC Notes

What changed in each **nightly** and **release candidate**, the newest first. These are
test versions: to try them, see [Nightly Builds](Nightly-Builds.md).

Stable versions: [Release Notes](Release-Notes.md).

## 1.1 "Beacon"

### 1.1.0 RC 3 (1 January 2027)

Welcome to the third release candidate of nuubOS 1.1 "Beacon"! I planned to go straight to 1.1, but the Vulkan graphics driver got a big update, and I'd like you to try it on your console first.

**New**

- Pocket Native uses Vulkan by default, with nuubOS's own driver: smoother in heavy scenes. If you already chose a video driver, your choice stays.
- Your own bezels: put PNG bezels or RetroArch overlays in the bezels folder and choose them per game or per system. muOS packs work as they are.
- Shaders made for muOS work too, with Vulkan and OpenGL.
- Any game hotkey can be turned off.
- Save states show which emulator made them, and open with that one.
- With Syncthing on, a game's details tell you if its saves are in sync.

**Fixed**

- Get Metadata from a game's details: the cover now shows up right away.
- Resume no longer loads an old state over a newer save.
- Wi-Fi and Bluetooth errors, like a wrong password, are shown in your language.
- USB File Transfer no longer gets stuck if the connection drops during a copy.
- Small stability fixes in the Vulkan driver.

After the update, the first start of some games takes a little longer while they prepare their shaders again. It happens only once.

Happy new year, and thank you for every report! Something odd? Tell me on Discord or GitHub.

### 1.1.0 RC 2 (31 December 2026)

Welcome to the second release candidate of nuubOS 1.1 "Beacon"! It fixes what you reported on RC1 and adds a few things that were ready. If no big problem comes up, this one becomes 1.1, so please give it a good try.

**New**

- Direct Network: play netplay with a friend without a router. One console makes the Wi-Fi network, the other joins with a 6-digit code. You find it in Netplay.
- USB Wi-Fi and Bluetooth adapters, for the consoles that have no wireless inside. I don't have one to try, so please tell me how yours goes.
- Automatic Save can be turned off for one game or for a whole system.
- Tilt games can be played with the left stick.

**Fixed**

- Get Metadata for All Games saves covers and details as it finds them. If you stop it, you keep what it found.
- Ports made with LÖVE that stopped with a shader error now start.
- Waking from HyperSleep: no more green flash, LED blink or pop from the speaker.
- RG35XX Plus, H, SP and 2024: the washed-out lines on the screen after a wake should be gone. Please tell me if you still see them.
- The power button is no longer ignored right after a wake.
- With Quick Menu on Sleep, the menu is already there when the console falls asleep, so it no longer pops up after the wake.
- Restart and Power Off no longer wait for Syncthing.
- The Wi-Fi icon and the clock are right when the console starts with Wi-Fi off.
- RetroArch shows the same battery level as the top bar.
- Games opened from search or joined over netplay show their cover and title while they start.
- Arcade BIOS files are no longer listed as games.
- BIOS files in the vice folder are found, and PICO-8 Splore follows your PICO-8 controls.
- Two graphics driver faults, and sound fixes in Flycast.
- RG35XX H: a more accurate battery percentage.

Thank you for every report and every battery log. Something odd? Tell me on Discord or GitHub.

### 1.1.0 RC 1 (29 December 2026)

Welcome to the first release candidate of nuubOS 1.1 "Beacon"! It fixes what you reported on Nightly 5 and brings a few things you asked for. From here to 1.1 it is all about fixing.

**New**

- Continue Last Game at Start: turn the console on and you are back in your game. Off by default, in Settings, Gaming.
- Power Button: choose if it puts the console to sleep, turns it off or shows the power menu. In Settings, Power.
- L1 and R1 move a page at a time in Files, Find a Game, Game Details and more.
- One on-screen keyboard: the same buttons do the same thing everywhere.
- Settings are better organized, on the console and in Web Administration.
- With the lid closed, HyperSleep now starts after 1 hour.
- Theme Studio: share whole themes in one file, go back to earlier versions, and see your own games while you design.
- The heaviest games in PPSSPP are smoother.
- Covers and game details take much less space on the card.
- Beacon has its own little game. Can you find it?

**Fixed**

- RG28XX: the screen that stayed black should now show a picture. I don't have this console, so please tell me how it goes.
- Saves: a full card or a power cut no longer damages the save you already had, and the console tells you when it can't save.
- Battery percentage: right after a charge, no more jumps, closer to the truth while you play, and the same inside ports and apps.
- SD card: a damaged one is repaired when possible, and you are told when it can't be read.
- A slow second SD card no longer empties your games for a moment at every start.
- Bluetooth controllers that stopped connecting are paired again by themselves when you put them in pairing mode.
- Fast forward with Vulkan keeps its speed, and going back to the default video driver works.
- Ports with thousands of files start, and more ports open and draw correctly.
- No more green or white flash or crackle at the start, and the sound is ready sooner.
- Switch User is back in the Quick Menu on every page.
- Turning Syncthing off and on again no longer opens the setup guide.

Thank you for every report and every battery log. Something odd? Tell me on Discord or GitHub.

### 1.1.0 nightly 5 (27 December 2026)

Welcome to the fifth nightly of nuubOS 1.1 "Beacon"! This one is about speed: the whole graphics stack has been rewritten, and nuubOS and your games now go straight to the screen, with nothing in between.

- A much faster start: Home is there about 2 seconds after you turn the console on, already at the right brightness.
- Restart, Power Off and waking up from sleep are quicker too.
- Far less memory used by nuubOS, so more is left for your games.
- Smooth scrolling everywhere, on the built-in screen and on a TV.
- Less input lag, and a steadier speed in many games, also with the CRT look.
- Fast Startup is now on by default.
- A shorter press on the power button now turns the console on. Choose how long in Settings, Power, Hold Power to Turn On.
- PPSSPP 2.0.2: faster and smoother in heavy games, with the L and R buttons fixed.
- Flycast 2.7 as a standalone emulator, now the default: fewer slowdowns and less memory. Your old save states still open, in the previous core.
- New borders around your games, drawn to look like each system's own console, and borders made for each theme.
- Themes: better colors with every mood, long titles that fit, icons you can read on light themes, new preview pictures.
- TVs that were not recognized on battery, without a charger, now are.
- Moonlight and Steam Link pictures go straight to the screen, and casting a game to a TV is smoother.
- Videos start without freezing.
- Casting works with more TVs (thanks to DEV1lmig on GitHub).
- The battery percentage while charging switched off is now the same as on Home, and the charge limit follows it too.
- The console sleeps by itself also when a stick is a little worn or drifts.
- Some 32-bit Unity ports that closed at the start now run.
- The start and shutdown sounds are gone, now that both are so quick.
- Libraries with thousands of games are read much faster.
- The second SD card shows up in File Sharing and in USB File Transfer.
- Syncthing can sync folders of your choice: the saves of one system, a port's folder, your music.
- Your own shaders: put them in the shaders folder and pick them as a Video Filter.
- The Menu button can be used by a port: hold it for the Quick Menu.
- ScummVM games copied as plain folders appear by themselves.
- Themes with more colors: pick the color right in the theme gallery, with a preview of each.
- Two light emulators to choose from: arqNES and arqGBA.
- Search finds Chinese titles by pinyin (thanks to ThomasFissh on GitHub).
- Covers download faster.

With so much rewritten, something may need fixing: tell me on Discord or GitHub, every report helps.

### 1.1.0 nightly 4 (24 December 2026)

A big one: Vulkan for games, themes that change the whole look of nuubOS, and a faster
start. This one is big, so something may need fixing: every report helps.

- **Themes**: colors, fonts, backgrounds, sounds, Home and its lists, the top and
  bottom bars, the login screen, menus, the Quick Menu and notifications, and the
  layout of Home, the game list, Game Details and Start Game. See [Themes](Themes.md).
- **Theme gallery** in **Settings → General → Theme**, and **six new themes**:
  Kapow!, Jingle, Cartridge, Gazette, Lounge and Terminal.
- **[Theme Studio](Theme-Studio.md)** (first beta) in the web panel's Theme Editor:
  start from any theme, a copy or from scratch, click anything to restyle it, move
  the pieces, design your own game cards, add your own fonts, icons and sounds, or
  write the theme by hand ([Themes in Code](Themes-in-Code.md)). A theme store comes
  later.
- Themes can bring their own **bezels and shaders**.
- **Faster start-up**, from power on to Home.
- **Vulkan** for games is now the default: smoother, with less input lag (switch back
  per game in **Game Settings → Video Driver**). **PPSSPP** runs as a standalone
  emulator, now the default for its games.
- **Bring your own emulators and apps**: safely sandboxed, yet fully part of nuubOS.
- **Pocket Native** games, **PICO-8 with Splore** (bring your own
  copy), **Java phone games**, **KOReader** for e-books and comics (it follows your
  swapped A/B buttons too).
- **USB file transfer**, **private networks**, **TV channel lists** in Media,
  **480i/576i for CRT TVs** (experimental).
- Music with the lid closed, new save folder choices (By Game Folder, One Folder),
  Wait for Sync After Sleep, Re-download All Metadata, Advanced Search for more
  systems, regional and hack folders as their own sections, Quick Menu on Sleep, a
  battery percentage that learns from your own console, a Game Menu row for ported
  games and Only Important Notifications in ported games too.
- **Fixes** for Wi-Fi, Bluetooth, updates after sleep and sound after a long sleep.

### 1.1.0 nightly 3 (18 December 2026)

Fixes for what you reported, and the first new features.

- **New Start Game page**: hold A on a game to see every save with its picture,
  continue from the latest, start fresh, or delete a save with X.
- **Game Details**: Start from the Beginning, and **Rename** to give a game your own
  name in the list. **Game View**: games as a list instead of cards.
- **Long lists show where you are**, and long names scroll in a loop.
- **Text Size** (Default, Large, Extra Large), **Night Light** with strength and
  schedule, and **Color Temperature** is back.
- **Screenshots everywhere**: Menu + L2 also works in menus, the Quick Menu and
  ported games.
- **Better default picture**: games fill the screen keeping their shape, with a sharp
  filter that avoids shimmering. New **LCD Grid** filter.
- **Dual-screen games**: the emulator updated to its newest version, faster and more
  accurate, with **Auto Swap Screens** in the Quick Menu. In-game saves move over by
  themselves; save states made with the old version can't be loaded.
- A second emulator for 8-bit home console games.
- **Fixes**: heavy shaders at full speed again, Console Boot Screens and save states,
  charge limit and battery percentage, more ported PC games start, volume changes and
  VPN settings no longer lost.
- **Lid closed for 3 hours** → deep sleep to save battery.
- **Experimental**: power HDMI adapters from the battery.
- **Battery logs wanted**: let the console run down fully once, save a Diagnostic
  Report and post it on Discord, so each model gets its own battery curve.

### 1.1.0 nightly 2 (13 December 2026)

Mostly fixes for what you reported after the first nightly. Thank you for every
report!

- **Updates that did nothing on some long-used consoles now work**: the console
  checks and repairs its settings storage at start, and tells you if an update could
  not be installed.
- **Battery**: the percentage now follows the real charge of the cell, and the charge
  limit holds on the percentage you see.
- **Ported PC games: better compatibility**. Games made for a desktop window can now
  draw in 3D, the 32-bit support comes built in (no download), and ports that showed
  a black screen or did not fill the screen start and scale again.
- **Bluetooth headphones** play smoothly during games.
- **Lists and keyboard**: lists wrap around, L1/R1 jump a page, and L2/R2 move the
  cursor in the on-screen keyboard.
- **Advanced Search** shows a list of matching titles to choose from, and a game you
  identified keeps the found title in your list.
- **Your RetroArch shader presets stay**: nuubOS no longer replaces them. The
  **CRT effect** is now off by default (**Settings → Gaming**).
- **New**: **Only Important Notifications** (**Settings → Gaming**): during a game
  only warnings such as low battery appear. **Wi-Fi and Bluetooth switches** in the
  Quick Menu.
- **Smaller fixes**: covers update right away, arcade games show their full title
  after a scrape, notes files are no longer listed as games, no "connected" banner
  between access points of the same network, joystick buttons on home computer
  systems, fewer frame drops in arcade and 16-bit games, better 3D home console
  performance, and the Web Administration Audio page works right after a restart.

### 1.1.0 nightly 1 (8 December 2026)

The first nightly of nuubOS 1.1 "Beacon".

- **Games feel snappier**: what you press reaches the screen about a frame sooner
  on every console, and the big 3D systems react faster too.
- **Many more ported PC games now just work**: they find the sound and system pieces
  they expect, and even games made for a desktop window or for desktop graphics
  start. Ported games go straight to the screen, so they look smoother and answer
  quicker.
- **Older 32-bit ported games**: one small download adds support for them, and it
  now covers far more games than before.
- **Saves and states your way**: group them by system or by emulator (**Settings →
  Gaming → Saves**). Thanks, ka-zuu!
- **No surprises with save slots**: lowering the number of save state slots now
  asks you first. Thanks, thiagoa!
- **Preemptive Frames** no longer zooms into the picture, and **Wi-Fi** stays
  disconnected after sleep if you disconnected it yourself. Thanks, thiagoa!
- A new option for handheld 3D games that read back what they draw.
- **Get More Emulators** works from System Settings too, and X switches upper and
  lower case in the first setup.
- **Fresher under the hood**: kernel, bootloader, graphics, audio and emulators, for
  steadier 3D and lots of small fixes.

**Heads-up**: after its update, one of the 3D home console emulators is slower in a
few demanding games. The next nightly brings it back to full speed.

What comes next: the
[Roadmap](https://github.com/nuubos/nuubOS/blob/main/ROADMAP.md).

## 1.0 "Atlas"

### 1.0.0-rc.6 (sixth release candidate)

**The golden image for 1.0.0**: bug fixes only. Unless a critical bug shows up, it
becomes **nuubOS 1.0.0 "Atlas"** about a week later. Consoles on RC 5 update
themselves: **Settings → System → Software Update**. If Wi-Fi does not work on your
console with RC 5, flash the RC 6 image instead.

- **Wi-Fi** works again on the consoles that lost it with RC 5 (for example the
  RG34XX SP) and is steadier while streaming.
- **Clamshells** no longer wake up by themselves right after going to sleep with Open
  Lid to Wake off, which drained the battery overnight. Waking with the power key is
  no longer reported as a lid wake. Thanks to thiagoa!
- **NES**: PAL-only games run at the right speed even when the file name has no
  region.
- **Saturn**: the US/EU BIOS is recognized in BIOS Files.
- **PortMaster**: ports from a Mac package finish installing.
- **Updates** also come from GitHub when the main download host does not answer
  properly.
- **Fast Startup** and **Open Lid to Wake** moved to **Settings → System →
  EXPERIMENTAL**.
- The license and source package of each release is much smaller: the source code is
  shared between releases on SourceForge.

### 1.0.0-rc.5 (fifth release candidate)

**The last release candidate before 1.0.0**: a cleaner Settings layout, fixes for what
you reported on RC 4, and nuubOS is now **free software (GPL-3.0-or-later)**.
Consoles on RC 4 update themselves: **Settings → System → Software Update**.

**Settings**

- **Settings reorganized**: a new **Library** category (scan, covers and info, BIOS
  files, cheats); **Gaming** in sections (picture, saves, extras); Screen Casting in
  Connectivity; Game Hotkeys and Vibration on the Controllers & Input page; Backup
  next to Storage.
- **Game Settings and System Settings** in sections (picture, speed, emulator,
  controls); **Get More Emulators** is in the Emulator list.
- The **top button on a system tile** on Home opens its System Settings.
- First setup: **choose which button confirms** in the menus.

**Games and emulation**

- **Scaling** per game and per system (Smart, Integer, Integer Overscale, Off),
  separate from Aspect Ratio. Thanks to thiagoa!
- **Arcade, FBNeo, MAME, Neo Geo, Atomiswave and NAOMI** show the game's title instead
  of the file name once metadata is downloaded.
- **Steam Link** starts at 15 Mbit/s instead of Automatic, for a steadier picture
  (change it in Steam Link's own settings).

**Console**

- **USB-C audio**: headsets, DACs and microphones. Thanks to DEV1lmig!
- **Clamshells: Open Lid to Wake** (Settings → Power).
- **Wi-Fi**: WPA3 networks, faster transfers, and the console moves to a stronger
  access point when the signal gets weak. **Bluetooth**: the console shows up as
  "nuubOS".
- Updates can now come from more download hosts: they are served from SourceForge.

**Fixes**

- PICO-8 games could close when loading a save state.
- A thin flickering line at the bottom of 720x480 screens (RG34XX family). Thanks to
  thiagoa!
- Some videos (for example 1480x1080) crashed or showed garbage.
- Ports on SD2 did not start after a restart; the Miracast encoder download failed at
  once.
- RG40XX H: black screen after waking at the lowest brightness. Thanks to DEV1lmig!

### 1.0.0-rc.4 (fourth release candidate)

**The biggest update so far**: settings for whole systems, your own button layout per
game, your data on the second card, a faster Nintendo DS and many of your requests.
Consoles on RC 3 update themselves:
**Settings → System → Software Update**.

**Games and emulation**

- **System Settings**: emulator, picture, accuracy, resolution, frameskip and
  controls for every game of a system at once (**Settings → Gaming → System
  Settings**). A game with its own Game Settings keeps them.
- **Controls per game and per system**: choose what each button presses in the game,
  named as on that console. For example, X and Y can work as A and B on two-button
  systems.
- **Resolution per game** for the 3D systems (1x or 2x), and **Frameskip** per game:
  Off, Auto or Auto (up to 3) for heavy scenes.
- **Picture Position**: top, center (now the default) or bottom.
- **Disc change** in the Quick Menu for games on more discs. Separate playlists for
  each disc are joined into one game.
- **PSP games in a folder** (homebrew, ports, downloadable games) start as on a real
  PSP, so they find their files.
- **Offline Achievements**: unlocks without a connection are sent when you are back
  online (casual mode).
- **Cheats now work on PSP and Nintendo DS**, and a cheat you turned off stays off.
- **Nintendo DS runs faster in heavy 3D scenes**; the small screen of picture in
  picture can sit in any corner.
- **Saturn runs faster.**
- **RetroArch** is hidden from the Quick Menu by default (**Settings → Gaming**),
  opens without a game from **Applications**, and **Settings → System → Recovery →
  Reset RetroArch Settings** puts its options back to the defaults.
- **Menu + Start** also closes ports, PortMaster, the Terminal, PC streams and the
  browser.

**Library and storage**

- **Data on SD2**: move saves, save states, BIOS files, screenshots or covers to the
  second card, one kind at a time (**Settings → System → Storage**).
- **Ports on SD2** (PortMaster page).
- **Advanced Search** in Game Details: search name, search system and cover region
  for one game. **Cover Region** for the whole library in **Settings → Gaming**.
- BIOS files copied to the wrong folder are moved to the right one.
- L1/R1 change system or collection in game lists, L2/R2 move a page; Home rows wrap
  around (**Wrap Around Rows**).
- A file inside a system's folder belongs to that system: the data files of a game
  no longer show up as games of another system.
- **Delete Game** on a game kept in its own folder removes the whole folder.

**Console**

- **Short press on Power = Sleep**; hold it for the power menu (**Settings →
  Power**).
- **Terminal** app on Home, with an on-screen keyboard or a real one.
- **Vibration Intensity**: Off, Light or Strong. Light, the default, skips the faint
  vibration some games keep sending.
- **Volume Button Step**: 1, 2, 5 or 10 % per press.
- **Home Music** can be turned off.
- Your name in the top bar.
- **Syncthing** can also sync your game folders.
- The web panel shows the progress of uploads, with Cancel.
- Ports built on **Godot 4, Java and Ren'Py** now start.

**Fixes**

- **Fixed: rare freezes and restarts under heavy load**, caused by a memory voltage
  set too low on every supported model.
- Restart and Power Off no longer show a black screen before the logo.
- Emulators that cannot run on nuubOS are no longer offered.
- The stick dead zone is round: diagonals react like the other directions.
- The `psxonpsp660.bin` PlayStation BIOS is recognised.
- Lower battery use: games that do not need full speed run the processor slower.
- Secure connections updated (OpenSSL 4).

### 1.0.0-rc.3 (third release candidate)

**PortMaster**, a Confirm/Back swap and fixes. Consoles on RC 2 update themselves:
**Settings → System → Software Update**.

- **PortMaster**: download it from **Home → Applications → PortMaster**, install
  ports from it, and play them from your library like any other game, with covers,
  play time and the Quick Menu over them. Every port runs in a **sandbox** that only
  sees the ports folder. See [Ports and PortMaster](Ports-and-PortMaster.md).
- Ports can get **read-only access to your music and videos**, one port at a time
  (**Game Details → Music & Videos Access**, off by default).
- **Swap Confirm/Back Buttons** in the menus, per user (**Settings → Controllers &
  Input**). Games are not affected. Thanks to
  [@thiagoa](https://github.com/thiagoa) for the contribution!
- On the on-screen keyboard, **START confirms** the text.
- **Fixed: random freezes and restarts** on some consoles. **Fast Startup** is now
  an experimental option, off by default (**Settings → Power**).
- Fixed: a **black screen at start** when `nuubos.cfg` was saved on Windows, or with
  spaces or quotes around the device name.
- Fixed: Nintendo DS games could show a white screen when the console boot screen
  was on and the DS BIOS files were missing.
- **Videos**: smoother 1080p playback, fixed a blue screen with some video sizes,
  and 10-bit H.264 videos play too.
- Fixed: two update downloads running at the same time could damage the update.
- Fixed: the progress of a long cover download could look stuck.
- Fixed: Rumble and RGB Lighting could not be reached in Controllers & Input.
- New system icons for Ports and PICO-8.

**Known issue:** ports built on Godot 4, Java or Ren'Py do not start yet.

### 1.0.0-rc.2 (second release candidate)

Fixes and polish on the way to 1.0.0. Consoles on RC 1 update themselves:
**Settings → System → Software Update**.

- **No more ghost input**: a released button or D-pad direction could stay pressed
  until you pressed it again. Fixed at the root, together with a D-pad direction
  that could stop responding.
- **Lower input lag**: buttons react sooner, and games of the lighter systems show
  your input a frame earlier.
- **HyperSleep**: sleep now uses almost no battery. Wake the console with the power
  key (**Settings → Power → HyperSleep**; turn it off to wake with START or the lid
  again, using more battery).
- **Faster Boot Time.**
- **Dreamcast runs much smoother**, close to full speed. **Saturn runs much
  faster.** **PICO-8** runs faster and its save states keep the whole game.
- **CRT look on the TV** for Saturn and Dreamcast too, with the same light
  scanlines as the other systems.
- Systems with square pictures fill the square screen; no overscan crop by default.
- **Rumble on Xbox Wireless Controllers** over Bluetooth.
- **Notifications and the volume indicator follow your Mood.**
- **Tailscale** (**Settings → Connectivity**, downloaded on request): reach your
  console from your own devices, anywhere. New: feedback welcome.
- **Diagnostic mode** (**Settings → System → Diagnostics**): keeps logs for the next
  starts and saves a report at each restart or power off, to attach to a bug report.
- **Updates**: checked shortly after the start; an interrupted download resumes
  safely; updates now also bring the console's startup software. An update starts
  with the battery above 30 %; without a battery, keep the power cable connected
  until it is complete.
- Fixed: the Wi-Fi icon could stay on "connecting" after sleep or at start.
- Fixed: a screenshot right before quitting no longer loses the quit save.
- More robust memory card access: a stalled card is recovered instead of freezing
  the console.

### 1.0.0-rc.1 (first release candidate)

The first **RC**: from here on only bug fixes until 1.0.0. New version numbers: see
[Releases](Releases.md#version-numbers).

- **Linux 7.3**, the new stable kernel.
- **Covers load much faster** in big libraries: each cover is prepared once at the
  size the screen needs and kept, and several are prepared at once.
- **More games find their metadata**: when the file name finds nothing, nuubOS also
  searches without brand words ("Disney ..."), without a year after the name
  ("G-Force - 2009") and by the main title, also after your own Search Name.
- **Unavailable games are hidden** from the library by default; turn on
  **Settings → Gaming → Show Unavailable Games** to see them.
- **Wrong covers fixed**: a box spine is no longer used as a cover; nuubOS takes
  the libretro cover instead.
- **Delete Game works for unavailable games too**: it removes the game, its cover
  and its details from the library (Game Details and the web page).
- **Steam Link**: the controller no longer shows up twice on the PC, and the stream
  loses far fewer packets with a Bluetooth controller.
- **Rumble in games** on your controllers and on the console's own motor.
- **Wi-Fi** prefers your router's 5 GHz network when it has one.
- **Quick Menu**: Battery Saver is a simple on/off switch.
- Closing a game goes straight to Home, without a flash of the loading screen.
- Long system names on the Home cards ("Nintendo Entertainment System") are no
  longer split in the middle of a word on square screens.
- Lower battery use in menus.

## 0.5

### 0.5 nightly 2 (build 1792346944, 18 October 2026, tag `v0.5-1792346944`)

- **Nintendo DS** runs on melonDS-nuubOS, tuned for the H700: the games we tested
  hold 60 fps.
- **DS screen layouts** (two screens, large top screen, picture in picture, single
  screen) and a **stylus** on the analog stick, from hotkeys (Menu + Select,
  Menu + R2) or the Quick Menu; each game remembers them. See
  [Playing Games](Playing-Games.md#nintendo-ds).
- **DS Emulation Accuracy** per game: Fast by default, Accurate if a game
  misbehaves.
- **PSP** runs on PPSSPP-nuubOS: heavy games keep their real speed instead of
  slowing down (God of War: Chains of Olympus at its own 30 fps).
- **Nintendo 64**: ParaLLEl N64-nuubOS by default, faster and with an audio fix;
  Mupen64Plus-Next-nuubOS as the alternative.
- **PlayStation** at twice its resolution by default, with the CRT look.
- **TV**: games drawn at 720 lines with whole pixel steps, then scaled to the TV.
- **Lighter bezels**: games that use the graphics chip a lot run up to 50% faster
  with bezels on.
- Closing a game no longer plays stuttering sound.
- Wi-Fi more reliable on the RG35XX Pro; the first game after installing no longer
  fails to start.
- The original emulators stay available under **Get More Emulators**.

### 0.5 nightly 1 (build 1792170322, 16 October 2026, tag `v0.5-1792170322`)

First public nightly: an Alpha build for testers.

- Console Home with Recently Played, systems, collections, tags and Find a Game.
- About 80 systems through RetroArch, save states with rotating slots, hotkeys,
  bezels and CRT look.
- RetroAchievements with Hardcore Mode, cheats, LAN netplay, more emulators to
  download.
- Several users, each with saves, language, Mood and controls.
- Moonlight and Steam Link PC streaming.
- Media player for music and video, Jellyfin, screen off for music.
- Wi-Fi, Bluetooth, web control panel, SSH/SFTP, file sharing, Syncthing.
- Screen casting to Google Cast, Miracast and DLNA receivers.
- HDMI output up to 1080p; works as a TV box without battery and screen.
- Signed A/B updates with automatic rollback.
- 29 languages.
