---
versions: '1.0+1.1'
---

# System

<sub>[Settings](Settings.md) › System</sub>

> **How to get here:** on Home press **Start**, move down to **System** on the left, then press the bottom button to enter. Move with the D-pad, change a value with **left/right** or the **bottom button**, go back with the **right button**.

![System](images/system.png)

Storage, updates, information, and the tools for when something goes wrong.

## STORAGE & SOFTWARE

### Storage

The space used and free on SD1 (the console), SD2 (your games card) and USB drives, and **Removable Media** to safely eject a USB drive or SD2 before you pull it out. See [Storage, SD2 and Backup](Storage-SD2-and-Backup.md).

### Backup

Backs up the whole console (users, settings, saves, states, library data, BIOS files) to SD2 or a USB drive, by hand or automatically, and restores it. See [Storage, SD2 and Backup](Storage-SD2-and-Backup.md#console-backup).

### Software Update

Your version, the **Update Channel** (Stable, RC, Nightly), **Check Automatically** (once a day), **Check**, **What's New**, **Download** and **Install and Restart**. See [Updates](Updates.md).

### System Information

Version, battery, temperatures, memory, network and storage. Handy when you report a problem.

## TROUBLESHOOTING

### Diagnostics

Makes a support file with the console's logs, to attach to a bug report. It contains no passwords.

**Diagnostic Mode** logs everything for the next 10 starts and saves a report at each restart or power off (a notification tells you the file name). Off by default: logging costs performance and card writes. Turn it on when you want to report a problem, then reproduce it and restart.

### Recovery

Repair and reset tools, also available in safe mode:

- **Repair Settings**: finds and fixes damaged settings files. Games and saves are not touched.
- **Reset User Profile**: resets the current user's preferences, controls and app settings; saves are kept; the console restarts.
- **Reset RetroArch Settings** (**Reset Emulator Settings** in 1.1): puts the current user's RetroArch options, core options and remaps back to the defaults. Games, saves and states are kept.
- **Factory Reset**: erases users, settings, Wi-Fi networks and Bluetooth pairings, then starts the setup wizard. Games and BIOS files are kept.
- **Full Factory Reset**: like Factory Reset, and also erases every user's saves, states, screenshots and app data. Games and BIOS files are kept.

Each reset asks you to press again to confirm (the full one once more). See [Troubleshooting](Troubleshooting.md#recovery).


## EXPERIMENTAL

![System: experimental](images/system_experimental.png)

Features that may not suit every console. Some ask for a second press before they turn on.

### Fast Startup

On: nuubOS starts faster because it skips the memory check. Off: the console checks its memory at every start, which can help if it freezes or restarts by itself.

- In 1.0 it is **off** by default.
- <span class="v11">1.1</span> It is **on** by default, and Home is there about 2 seconds after you turn the console on.

If your console freezes or restarts on its own, turn Fast Startup off first.

### Open Lid to Wake

Only on consoles with a lid. Off (default): closing the lid uses HyperSleep, and only the power button wakes the console. On: opening the lid wakes it, but sleep with the lid closed uses more battery.

<span class="v11">1.1</span> After 3 hours with the lid closed the console moves to HyperSleep by itself; from then on, wake it with the power button.

### Power HDMI Adapters

<span class="v11">1.1</span> Off by default. On: the HDMI port also powers an adapter while the console runs on battery. It uses more battery. Off: adapters that take their power from the HDMI port work only while charging.

### TV Signal

<span class="v11">1.1</span> For CRT TVs connected through an HDMI adapter: sends an interlaced **480i** (60 Hz) or **576i** (50 Hz) picture. If the TV does not offer that mode, nuubOS uses its best one.

---

Settings: [General](Settings-General.md) · [Connectivity](Settings-Connectivity.md) · [Controllers & Input](Settings-Controllers-and-Input.md) · [Gaming](Settings-Gaming.md) · [Library](Settings-Library.md) · [Display & Audio](Settings-Display-and-Audio.md) · [Power](Settings-Power.md) · [System](Settings-System.md)
