---
versions: '1.0+1.1'
toc_max_heading_level: 2
---

# FAQ

Short answers to common questions. For step-by-step help see
[How do I...?](How-Do-I.md); for problems see [Troubleshooting](Troubleshooting.md).

## About nuubOS

### I found nuubOS preinstalled on a device I bought. Is that allowed?

No. nuubOS is free and is never sold or distributed with copyrighted games or BIOS
files. Any commercial device sold pre-loaded with games using the nuubOS name is
unauthorized. Download nuubOS only from this site.

### Is nuubOS free?

Yes. nuubOS is free software under the GPL-3.0-or-later: you may use, study, change and
share it. Some bundled emulators forbid commercial use under their own licenses. See
[License](License.md).

## Games and saves

### Does nuubOS include games or BIOS files?

No, and no other copyrighted material. nuubOS is against piracy: add your own games and
BIOS files, legally obtained ([Adding Games](Adding-Games.md), [BIOS Files](BIOS-Files.md)).

### Will I lose my stock firmware?

Only on the card you flash. Use a new card, or back up the original one first.

### Can I use my existing ROM card from another firmware?

Yes: put it in the second slot (SD2). nuubOS recognises the folder layouts of the
stock firmware, Onion, Knulli, Batocera, ROCKNIX, muOS and ArkOS.

### Can I bring my saves from another firmware?

RetroArch saves (`.srm`) work if you copy them to `users/<you>/saves/<system>/` with
the same file name as the game. Save states from other RetroArch versions or other
emulators may not load.

### What happens to my games if I take out the SD2 card?

Nothing is lost. Its games are hidden (or shown as *Unavailable* if you turn on
**Settings → Library → Show Unavailable Games**) and come back with their history as
soon as you put the card back. Saves stay on SD1, unless you moved them yourself with
[Data on SD2](Storage-SD2-and-Backup.md#data-on-sd2).

### Why is a game slow?

Nintendo 64, Saturn, Dreamcast and PSP are hard work for the H700. Try: Quick Menu →
**Battery Saver** off, Game Settings → the other emulator, Bezels and CRT Effect off
for that game. See [Systems and Emulators](Systems-and-Emulators.md#how-well-do-they-run).

### How do I use the stylus in Nintendo DS games?

The analog stick moves a pointer and L2 touches; switch it on with **Menu + R2** or
from the Quick Menu. See [Nintendo DS](Playing-Games.md#nintendo-ds).

## Setup and updates

### Which microSD card do I need?

8 GB or more for nuubOS alone, 16 GB or more if you keep your games on the same card.
A known brand (SanDisk, Samsung, Kingston) avoids most problems.

### Can I go back to the stock firmware?

Yes: put your original card back in SD1. See [Installation](Installation.md#going-back-to-the-stock-firmware).

### Do I need Internet?

No. Everything works offline. Internet is used only for features you start: updates,
metadata and covers, RetroAchievements, streaming from outside your home, Syncthing
across the Internet, downloading apps, emulators or cheats.

## Privacy

### Does nuubOS collect data?

No telemetry, no analytics, no account. See [Privacy](Privacy.md).

## Using it

### How do I update?

Settings → System → Software Update ([Updates](Updates.md)).

### What happens if an update fails?

The console goes back to the previous version by itself.

### Why does nuubOS show dots instead of A/B/X/Y?

Every controller labels its buttons differently; the dots show the position of the
button to press. See [Controls](Controls.md).

### What do Nightly, RC and Stable mean?

Nightly: newest work, for testers. RC: a release candidate of the next version, almost
final. Stable: the tested release, for everyone (1.0 "Atlas" now). See [Releases](Releases.md).

### Can I use RetroArch's menu?

Yes: **Home → Applications → RetroArch** opens it without a game. To reach it during
a game, turn on **Settings → Gaming → RetroArch in the Quick Menu**: the Quick Menu
then has a RetroArch row.

### Can I install other emulators?

Game Details → Game Settings → **Get More Emulators** downloads other libretro cores
for that system. <span class="v11">1.1</span> PSP and Dreamcast use standalone emulators, and you can add your own:
see [Standalone Emulators](Standalone-Emulators.md).

### The console gets warm / battery life?

Turn on **Battery Saver** in the Quick Menu, lower the brightness, and turn off RGB lights or set them
to a calmer effect. With HyperSleep (on by default) sleep uses almost no battery.

### My family shares the console: will they see my saves?

No. Every user has their own saves, history, settings and language. Games and covers
are shared. See [Users and Profiles](Users-and-Profiles.md).

### Can I control the console from my phone?

Yes, with the [Web Control Panel](Web-Control-Panel.md) in the phone's browser (on the
same Wi-Fi): add games, change settings, see what is playing.

### Where can I ask for help or talk with other users?

On the [nuubOS Discord](https://discord.gg/VHfUANfVvX): `#help` for problems, `#showcase` for your setups, and
the testing channels if you want to try new builds first. Bugs are tracked on
[GitHub](https://github.com/baf93/nuubOS/issues).
