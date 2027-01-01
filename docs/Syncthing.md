---
versions: '1.0+1.1'
---

# Syncthing

[Syncthing](https://syncthing.net) keeps your saves in sync between your consoles, a
PC or NAS, and an Android phone. Data goes directly between your devices; there is no
cloud account.

Each user has their own Syncthing identity and devices. Only the user who is playing
syncs.

## Setting it up

| | |
|---|---|
| ![What is the other device?](images/sync_guide_intro.png) | ![What to sync](images/sync_guide_folders.png) |
| *What is the other device?* | *What to sync* |
| ![On the other console](images/sync_guide_console.png) | ![Done](images/sync_guide_done.png) |
| *On the other console* | *Done* |
| ![Settings → Gaming → Syncthing](images/sync_page.png) |   |
| *Settings → Gaming → Syncthing* |   |


**Settings → Gaming → SAVES → Syncthing** on. With no device yet, a guided setup
opens:

1. **What is the other device?** Another console, a computer or server, or an
   Android phone.
2. **What to sync** (each one can be switched on or off later):
   - Saves (on by default), Save States, Screenshots,
   - Covers & Metadata,
   - Play Activity (play time and last played add up across consoles),
   - **Games** and **Games on SD2** (off by default): the ROM folder of this
     console's card and of the SD2 card, shared by every profile. Games on SD2 waits
     while the card is out.
   - <span class="v11">1.1</span> **Add a Folder**: a folder of your choice, such as the saves of one system, a
     port's folder or your music.
3. **Prepare the other device**: the guide tells you what to do there.
   - Another nuubOS console: open the same page on it.
   - A computer or NAS: install Syncthing from syncthing.net (or the NAS app).
   - Android: install **Syncthing-Fork** (the official app was discontinued).
4. **Pair**: pick the other console from the list, accept the computer's request, or
   scan the QR code with the phone.
5. **Accept the folders** on the other device. On a computer that several consoles
   use, add each console to the existing nuubOS folders.

## Are my saves in sync?

<span class="v11">1.1</span> A game's details and **Start Game** tell you whether its saves have reached your other
devices, are still waiting for one, or when they were last in sync. Look there before you
switch console.

## Good to know

- **Use the same profile name on every console.** Each profile has its own folders,
  named after it (for example "nuubOS Saves · Baf"): a profile called "Baf" on two
  consoles syncs between them, a profile called "Anna" stays separate, even when both
  sync with the same PC. Upper and lower case do not matter. Renaming a
  profile creates new folders that the other devices have to accept again.
- Covers & Metadata are shared by every profile (they are the same for everyone).
- Saves are matched by the game's file name: the same game must have the same file
  name on every device to share its save.
- Games are synced only if you switch on **Games** or **Games on SD2**: they can be
  large, so make sure the other device has the space.
- If two devices change the same save before syncing, Syncthing keeps both
  (`.sync-conflict` copy).
- Deleted or replaced saves are kept for 30 days in `.stversions`.
- **Sync Away from Home** (off by default) lets devices find each other over the
  Internet. **Allow Relays** (off by default) also lets the encrypted data pass
  through public relays when a direct connection is impossible.
- <span class="v11">1.1</span> **Wait for Sync After Sleep** (off by default): after waking up, a game starts once
  your saves are in sync. It waits 10 seconds at most, and you can choose **Play Now**.
