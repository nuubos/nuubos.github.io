// The feature tour of the home page, in order. Each feature: title, text, guide page.
export default [
  {
    id: 'games', title: 'Games', bg: '#0d0e10', ink: '#f1f2f4', img: 'start_game.png',
    text: 'Pick a game and play. Every system comes already tuned for your console.',
    items: [
      ['Vulkan', 'Buttons respond faster than ever.', 'Playing-Games'],
      ['Standalone emulators', 'PPSSPP for PSP. Flycast for Dreamcast. Or bring your own.', 'Standalone-Emulators'],
      ['Save states', 'Quit any time. Your game is saved, with a picture and the time.', 'Playing-Games#save-states'],
      ['Filters and bezels', 'The look of a CRT or an LCD, in a bezel made for each system.', 'Playing-Games#picture'],
      ['RetroAchievements', 'Hardcore Mode included. Offline too: unlocks are sent later.', 'Playing-Games#retroachievements'],
      ['Cheats and netplay', 'Two consoles, same Wi-Fi, one game.', 'Playing-Games#netplay-local-network'],
    ],
  },
  {
    id: 'more', title: 'Ports and PC streaming', bg: '#b79cf5', ink: '#140d24', img: 'moonlight_pcs.png',
    text: 'PC games on your handheld, right next to all the others.',
    items: [
      ['Moonlight and Steam Link', 'Your PC games, streamed over Wi-Fi.', 'PC-Streaming'],
      ['PortMaster', 'Browse, install, play. 32\u2011bit ports too.', 'Ports-and-PortMaster'],
      ['Native PICO-8', 'Your own copy, with Splore.', 'Systems-Fantasy-Consoles-and-Engines'],
      ['Other apps', 'Your own Linux programs, on Home.', 'External-Applications'],
    ],
  },
  {
    id: 'tv', title: 'TV', bg: '#4b36a8', ink: '#ffffff', img: 'tv_home_recent.png', size: [1280, 720], wide: true,
    text: 'Plug in the HDMI cable and you are on the big screen. Unplug it and you are back in your hands.',
    items: [
      ['1080p', 'A Home made for the TV.', 'TV-and-HDMI'],
      ['Controllers', 'Bluetooth or USB. Bring your friends.', 'Wi-Fi-and-Bluetooth'],
      ['Screen casting', 'Picture and sound to Chromecast, Miracast and DLNA.', 'Screen-Casting'],
      ['Headphones', 'Bluetooth or USB-C.', 'Wi-Fi-and-Bluetooth'],
    ],
  },
  {
    id: 'media', title: 'Music, video and books', bg: '#ff9f6b', ink: '#1f0d04', img: 'media_np.png',
    text: 'Your media, from the card, your network or Jellyfin.',
    items: [
      ['Music', 'Keeps playing with the screen off, the lid closed or a game open.', 'Media-Player#music'],
      ['Video', 'Films and series, in your hands or on the TV.', 'Media-Player#video'],
      ['Jellyfin', 'Sign in once. Your whole server is there.', 'Media-Player#jellyfin'],
      ['KOReader', 'E-books and comics, page by page.', 'KOReader'],
    ],
  },
  {
    id: 'battery', title: 'Battery and sleep', bg: '#6fd3b0', ink: '#06170f', img: 'power.png',
    text: 'Press the power button to stop. Press it again and your game is right where you left it.',
    items: [
      ['Fast Startup', 'From off to Home in about two seconds.', 'Settings-System#fast-startup'],
      ['HyperSleep', 'Almost no battery used while the console sleeps.', 'Settings-Power#hypersleep'],
      ['Battery Saver', 'Turns on by itself when the battery gets low.', 'Settings-Power#automatic-battery-saver'],
      ['Charge Limit', 'Stops at 80\u00a0%, for a battery that lasts more years.', 'Settings-Power#charge-limit'],
    ],
  },
  {
    id: 'together', title: 'Profiles, sync and files', bg: '#0d0e10', ink: '#f1f2f4', img: 'user_picker.png',
    text: 'One console for the whole family. Everyone has their own saves, language and theme.',
    items: [
      ['Syncthing', 'Start on one console. Continue on another.', 'Syncthing'],
      ['Web Control Panel', 'Your console, from any browser.', 'Web-Control-Panel'],
      ['File transfer', 'By USB cable or over the network.', 'Remote-Access'],
      ['Second SD card', 'Coming from another firmware? Put your games card in.', 'Storage-SD2-and-Backup'],
      ['Updates', 'Over Wi-Fi. If one ever fails, the old version comes back.', 'Updates'],
      ['Backup', 'Automatic. Before every update, too.', 'Storage-SD2-and-Backup'],
    ],
  },
  {
    id: 'yours', title: 'Themes and display', bg: '#ffcf4d', ink: '#1d1503', img: 'theme_studio.png', size: [1180, 770], wide: true,
    text: 'Make it yours. Edit in the browser and watch it change on the console.',
    items: [
      ['Themes', 'Colours, fonts, sounds, even the layout of Home.', 'Themes'],
      ['Sharing', 'One file. Send it to a friend.', 'Themes#sharing-your-theme'],
      ['Text Size and Night Light', 'Easier to read, day and night.', 'Settings-Display-and-Audio'],
      ['Languages', 'nuubOS speaks 29 of them.', 'Settings-General'],
    ],
  },
];
