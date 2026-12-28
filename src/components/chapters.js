// The feature tour of the home page, in order. Each feature: title, text, guide page.
export default [
  {
    id: 'games', title: 'Games', bg: '#0d0e10', ink: '#f1f2f4', img: 'start_game.png',
    text: 'Every system starts with settings already tested on the H700. You can change them for one game or for the whole system.',
    items: [
      ['Vulkan', 'Used by default. Buttons respond faster than in 1.0.', 'Playing-Games'],
      ['Standalone emulators', 'PPSSPP for PSP and Flycast for Dreamcast. You can add others.', 'Standalone-Emulators'],
      ['Save states', 'Saved when you quit. Each slot shows a picture and the time.', 'Playing-Games#save-states'],
      ['Filters and bezels', 'CRT and LCD filters, integer scaling, a bezel for each system.', 'Playing-Games#picture'],
      ['RetroAchievements', 'Hardcore Mode included. Unlocks made offline are sent later.', 'Playing-Games#retroachievements'],
      ['Cheats and netplay', 'Netplay works between consoles on the same Wi-Fi.', 'Playing-Games#netplay-local-network'],
    ],
  },
  {
    id: 'more', title: 'Ports and PC streaming', bg: '#b79cf5', ink: '#140d24', img: 'moonlight_pcs.png',
    text: 'Ports appear in the library next to your other games and use the same Quick Menu.',
    items: [
      ['Moonlight and Steam Link', 'Play the games installed on your PC over Wi-Fi.', 'PC-Streaming'],
      ['PortMaster', 'Install ports from the console. 32\u2011bit ports work too.', 'Ports-and-PortMaster'],
      ['PICO-8', 'Runs your own copy, with Splore.', 'Systems-Fantasy-Consoles-and-Engines'],
      ['Other apps', 'Add your own Linux programs to Home.', 'External-Applications'],
    ],
  },
  {
    id: 'tv', title: 'TV', bg: '#4b36a8', ink: '#ffffff', img: 'tv_home_recent.png', size: [1280, 720], wide: true,
    text: 'Connect the HDMI cable and the picture moves to the TV. Unplug it and you are back on the console’s screen.',
    items: [
      ['1080p', 'Home has its own layout for the TV.', 'TV-and-HDMI'],
      ['Controllers', 'Bluetooth and USB, for more than one player.', 'Wi-Fi-and-Bluetooth'],
      ['Screen casting', 'To Chromecast, Miracast and DLNA, with sound.', 'Screen-Casting'],
      ['Headphones', 'Bluetooth or USB-C.', 'Wi-Fi-and-Bluetooth'],
    ],
  },
  {
    id: 'media', title: 'Music, video and books', bg: '#ff9f6b', ink: '#1f0d04', img: 'media_np.png',
    text: 'The media player reads files from the card, from a network share or from Jellyfin.',
    items: [
      ['Music', 'Keeps playing with the screen off, the lid closed or a game open.', 'Media-Player#music'],
      ['Video', 'Films and series, on the console or on the TV.', 'Media-Player#video'],
      ['Jellyfin', 'Sign in to your server and browse it from the console.', 'Media-Player#jellyfin'],
      ['KOReader', 'For e-books and comics.', 'Nightly-Builds'],
    ],
  },
  {
    id: 'battery', title: 'Battery and sleep', bg: '#6fd3b0', ink: '#06170f', img: 'power.png',
    text: 'Press the power button to put the console to sleep. The game is still there when you wake it.',
    items: [
      ['Fast Startup', 'Home is on screen about two seconds after power on.', 'Settings-Power'],
      ['HyperSleep', 'Almost no battery used while the console sleeps.', 'Settings-Power#energy-saving'],
      ['Battery Saver', 'Can turn on by itself when the battery is low.', 'Settings-Power#energy-saving'],
      ['Charge Limit', 'Stops charging at 80, 85, 90 or 95\u00a0%.', 'Settings-Power#battery'],
    ],
  },
  {
    id: 'together', title: 'Profiles, sync and files', bg: '#0d0e10', ink: '#f1f2f4', img: 'user_picker.png',
    text: 'Each profile has its own saves, language, theme and settings.',
    items: [
      ['Syncthing', 'Syncs saves, states and covers between your consoles.', 'Syncthing'],
      ['Web Control Panel', 'Copy games and change settings from a browser.', 'Web-Control-Panel'],
      ['File transfer', 'By USB cable, SMB or SFTP. There is a file manager on the console.', 'Remote-Access'],
      ['Second SD card', 'Reads the games from cards set up for most other firmwares.', 'Storage-SD2-and-Backup'],
      ['Updates', 'Over Wi-Fi. If an update does not start, the old version comes back.', 'Updates'],
      ['Backup', 'Made before every update, or whenever you want.', 'Storage-SD2-and-Backup'],
    ],
  },
  {
    id: 'yours', title: 'Themes and display', bg: '#ffcf4d', ink: '#1d1503', img: 'theme_studio.png', size: [1180, 770], wide: true,
    text: 'Theme Studio is an editor that runs in your browser. Changes show up on the console while you work.',
    items: [
      ['Themes', 'They change colours, fonts, sounds and the layout of Home.', 'Themes'],
      ['Sharing', 'Export a theme as one file and send it to a friend.', 'Themes#sharing-your-theme'],
      ['Text Size and Night Light', 'Three text sizes. Night Light can follow a schedule.', 'Settings-Display-and-Audio'],
      ['Languages', 'nuubOS is translated into 29 languages.', 'Settings-General'],
    ],
  },
];
