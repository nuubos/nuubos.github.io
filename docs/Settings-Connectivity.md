---
versions: '1.0+1.1'
---

# Connectivity

<sub>[Settings](Settings.md) › Connectivity</sub>

> **How to get here:** on Home press **Start**, move down to **Connectivity** on the left, then press the bottom button to enter. Move with the D-pad, change a value with **left/right** or the **bottom button**, go back with the **right button**.

![Connectivity](images/connectivity.png)

Wi-Fi, Bluetooth, and the services that let a computer reach the console. Everything in **SERVICES** is off until you turn it on.

## WI-FI

### Wi-Fi

On or off. Off saves a little battery when you play offline.

### Connect

Shows the network you are on and opens the list of nearby networks, the best signal first. Choose yours and type the password with the on-screen keyboard. Or open the network and choose **Connect with WPS**, then press the WPS button on your router. **Add Hidden Network** adds a network that does not broadcast its name.

### Saved Networks

The networks the console remembers. Open one to see the address it got, set a **manual IP address** (address, gateway, DNS) if your network needs it, or forget it.

The console reconnects by itself to the networks it knows. 2.4 GHz and 5 GHz both work; when your router has both, nuubOS prefers 5 GHz. Full guide: [Wi-Fi and Bluetooth](Wi-Fi-and-Bluetooth.md).

## BLUETOOTH

### Bluetooth

On or off.

### Connect New Device

Put headphones, a speaker, a controller or a keyboard in pairing mode, then choose it in the list.

### My Devices

Connect, disconnect or forget the devices you paired.

Headphones take the sound as soon as they connect (when the audio output is Automatic).

## SCREEN CASTING (your own)

Shown while screen casting is available. See [Screen Casting](Screen-Casting.md).

### Sound on the TV

When you cast the screen, the sound plays on the TV too.

### Casting Latency

**Low** suits playing, **Normal** is in between, **Smooth** copes better with a weak Wi-Fi.

### Miracast Encoder

Casting to Windows PCs and Miracast TVs needs the free OpenH264 video codec from Cisco. Choose this row to download it once; then it shows *Installed*.

## SERVICES

### SSH, SCP and SFTP

Terminal and SFTP access to the console as `root` with the device password. For advanced users. See [Remote Access](Remote-Access.md).

### File Sharing (SMB)

Shows the console's storage as a network folder on Windows, macOS and Linux: the easiest way to copy games and BIOS files. The row shows the address to type.

### Web Administration

The [Web Control Panel](Web-Control-Panel.md) in a browser: add games, change settings, browse the library. The row shows the address, for example `https://192.168.1.42`.

### Tailscale

Reach this console from anywhere through your tailnet (your own private network of devices, [tailscale.com](https://tailscale.com)). The first time, **Download** fetches Tailscale's own app (about 25 MB, from tailscale.com). Then turn it on and choose **Sign In**: scan the code with your phone, or open the address on another device, and sign in to Tailscale. The row then shows the console's tailnet address; SSH, File Sharing and Web Administration, when on, answer at this address too. **Sign Out** and **Remove** take the console out of your tailnet.

### ZeroTier

<span class="v11">1.1</span> The same idea with [ZeroTier](https://www.zerotier.com): reach the console from anywhere through your own private network. Turn it on, choose **Join Network** and type the network's 16-character ID. If the network asks for approval, approve the **Node ID** shown on the page. Pressing twice on a network leaves it.

### USB File Transfer (MTP)

<span class="v11">1.1</span> Connect the console to a computer with a USB cable and copy games and files. See [Remote Access](Remote-Access.md#usb-cable).

### USB Debugging (ADB)

<span class="v11">1.1</span> For developers. Gives a `root` command line to anyone with the cable, with no password. Leave it off if you do not need it.

### Password

The one password of SSH, File Sharing and Web Administration (user `root`). Press the bottom button to show it.

### Regenerate Password

Makes a new random password. Anyone signed in with the old one is signed out. Press twice.

### Syncthing

Opens the page that keeps your saves the same on all your devices. See [Syncthing](Syncthing.md).

> Turn services off when you do not need them: nobody can reach the console then.

---

Settings: [General](Settings-General.md) · [Connectivity](Settings-Connectivity.md) · [Controllers & Input](Settings-Controllers-and-Input.md) · [Gaming](Settings-Gaming.md) · [Library](Settings-Library.md) · [Display & Audio](Settings-Display-and-Audio.md) · [Power](Settings-Power.md) · [System](Settings-System.md)
