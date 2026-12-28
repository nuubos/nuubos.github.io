---
versions: '1.0+1.1'
---

# Remote Access

All remote services are **off by default**. Turn them on in **Settings →
Connectivity → SERVICES**. They share one device password, shown in the same
section (**Password**; confirm to reveal it). **Regenerate Password** makes a new
one.

| | |
|---|---|
| ![Settings → Connectivity → Services](images/connectivity_services.png) |   |
| *Settings → Connectivity → Services* |   |

## File Sharing (SMB)

Turn on **File Sharing (SMB)**. From your computer, open:

- Windows: `\\<console address>\nuubOS` in File Explorer
- macOS: Finder → Go → Connect to Server → `smb://<console address>/nuubOS`
- Linux: `smb://<console address>/nuubOS` in your file manager

User `root`, the device password. You see the internal storage (USERDATA): `roms`,
`bios`, `music`, `videos`, `users` (saves, states, screenshots per user).

<span class="v11">1.1</span> While an SD2 card is in, it has its own shared folder: `\\<console address>\SD2`.

## SSH and SFTP

Turn on **SSH**. Then `ssh root@<console address>` with the device password. SFTP
(FileZilla, WinSCP, Cyberduck) works with the same login and opens in the internal
storage. You can add public keys from the [Web Control Panel](Web-Control-Panel.md)
(Connectivity → SERVICES → SSH Keys) to sign in without the password.

## USB cable

<span class="v11">1.1</span> Turn on **USB File Transfer (MTP)** in the same section and connect the console to
the computer with a USB cable. The console appears like a phone does: open it and copy
games and files to the internal storage or to the SD2 card. No password and no Wi-Fi
needed.

## From outside your home

**Tailscale** (or <span class="v11">1.1</span> **ZeroTier**) puts the console in a private network with your
other devices, so the services above also answer when you are away. See
[Connectivity](Settings-Connectivity.md#tailscale).

## Network folders

The console can also open folders shared by a PC or NAS: **Files** → **Add Network
Location**. nuubOS looks for computers on the network and lists their shared
folders; or type an address such as `192.168.1.10` or `nas.local`. Leave the user
name empty for guest access. Connected folders appear in Files and in the Media app.
