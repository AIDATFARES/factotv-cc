import { devices } from './devices';

/**
 * Install guides, one per supported device.
 * Steps stay app-neutral: the Facto TV team says which login type applies
 * (Xtream Codes, M3U playlist or MAG portal) and which player currently
 * runs best on each customer's hardware.
 */

const loginStep = {
  title: 'Type in your Facto TV login',
  body: 'Use the [login type](/support/getting-started/#login-types) the team sent: Xtream Codes (server address, username and password) or an M3U link. Enter every value by hand, because logins are case-sensitive and a stray space after the password is the top cause of a “login failed” message.',
};

const firstLoadStep = {
  title: 'Wait for the first sync, then save favourites',
  body: 'Your first sign-in fetches the channel list and the TV guide, which may take a minute or two. Once it finishes, open a group, play a channel and star the ones you watch most.',
};

const sharedRequirements = [
  'A live Facto TV plan or free trial, and the login the team sent over WhatsApp',
  'A steady internet connection (on a TV, a network cable beats Wi-Fi)',
  'Some free storage space for one player app',
];

const sharedFixes = [
  {
    q: 'The app rejects my login',
    a: 'Type the details instead of pasting them. Watch for capital letters and for a zero that looks like the letter O, and check that the server address starts with “http://” and ends with its port. Still failing? Send a screenshot on the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or stutter',
    a: 'Restart the device and the router, use a cable where possible and pause big downloads on the same network. Also confirm you are within the screens of [your plan](/pricing/). The [buffering guide](/blog/fix-iptv-buffering/) goes through every step.',
  },
  {
    q: 'The TV guide is blank',
    a: 'Guide data can show up a few minutes after the first sign-in. If it stays empty, look for “Refresh EPG” or “Update guide” in the app settings, or read the [troubleshooting page](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'With a Fire TV Stick, nearly any TV that has an HDMI port becomes a Facto TV screen. You download one player from the Amazon Appstore, enter your [login](/support/getting-started/#login-types) once, and your channel list is waiting every time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Go to Find, then Search', body: 'On the Fire TV home screen, highlight Find and pick Search. You can also hold the microphone button on the remote and say the name of the player.' },
      { title: 'Download the player', body: 'Open the app page, press Get or Download and wait until the button turns into Open. Not sure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or shuts itself', a: 'Open Settings → Applications → Manage Installed Applications, pick the player and choose Clear cache, then Force stop. Restart the stick under Settings → My Fire TV → Restart. A stick that is nearly full is the usual culprit, so remove apps you never use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield get their players from Google Play. After you sign in, Facto TV feels like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Start Google Play', body: 'On Google TV, open the Apps tab and pick Search for apps. On older Android TV models, launch the Google Play Store from the apps row.' },
      { title: 'Install the player', body: 'Look for the player our team named (see [getting started](/support/getting-started/#choosing-a-player)), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its first screen', a: 'Go to Settings → Apps, select the player and clear both cache and data. Restart through Settings → System → Restart and sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and offer a store with many IPTV players. Some apps take your Facto TV login right on the TV, others show a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow almost the same route.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Open Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the search icon to find the player our team named.' },
      { title: 'Install it and launch it', body: 'Choose Install, then Open. If the app shows a device ID or MAC address instead of a login form, note it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or computer, enter the code and add your Facto TV M3U link or Xtream details. Other apps accept the login on the TV itself. You can also send the code to the [Facto TV team](/contact/) for a check.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is not in the store', a: 'Store catalogues vary by country and model year. Ask us for another app that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs use webOS and the LG Content Store. Install a player from there and Facto TV streams on the TV without any extra box. The steps look much like those for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Launch the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which a few models label simply Apps.' },
      { title: 'Install the player', body: 'Search for the player we named, choose Install and start it from the home bar when it is ready.' },
      { title: 'Register the TV or sign in', body: 'If the app displays a MAC address or device key, register it on the player’s website along with your Facto TV playlist. Otherwise type the login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture settings and use a network cable if possible. The [buffering guide](/blog/fix-iptv-buffering/) explains why a wired line is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, Facto TV runs inside an App Store player that you control with the Siri Remote, which makes for a tidy living-room setup. Other devices are covered in the [install hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current version of tvOS'],
    steps: [
      { title: 'Open the App Store', body: 'On the home screen, open the App Store and choose Search.' },
      { title: 'Get the player', body: 'Find the player we suggested, select Get and open it once the download ends.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not launch after a tvOS update', a: 'Hold the TV button and pick Restart, or go to Settings → System → Restart. If that does not help, delete and reinstall the app, and [let us know](/contact/) if it keeps happening.' },
    ],
  },
  mag: {
    intro:
      'A MAG box needs no app. It loads Facto TV from a portal that recognises the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#login-types) for you to enter in the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address printed on the sticker under the box (it typically begins with 00:1A:79)'],
    steps: [
      { title: 'Send us the MAC address', body: 'Message the MAC address from the sticker to Facto TV [on WhatsApp](/contact/). We add it to your plan and reply with your portal URL.' },
      { title: 'Go to the portal settings', body: 'On the box, open Settings → System settings → Servers → Portals.' },
      { title: 'Add the portal', body: 'Call Portal 1 “Facto TV”, type the portal URL exactly as we sent it and press OK to save.' },
      { title: 'Restart the box', body: 'Select Restart portal, or unplug the box for ten seconds. The Facto TV channel list loads as it starts.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” shows at start-up', a: 'Compare the MAC address you sent with the sticker, character by character, check the portal URL for typos and restart. The [login types article](/support/getting-started/#login-types) explains portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, Facto TV goes wherever your iPhone or iPad goes: the kitchen, the garden or a hotel abroad. At home it pairs nicely with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Centre and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings → Mobile Data (Cellular) and let the player use data. Live TV burns through a lot of it, and the [buffering guide](/blog/fix-iptv-buffering/) has ideas to cut usage.' },
    ],
  },
  android: {
    intro: 'Google Play is full of IPTV players for Android phones and tablets, so Facto TV can follow you anywhere with a [stable connection](/blog/fix-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel is playing to send it to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen goes dark', a: 'Open Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On Windows you can use a dedicated IPTV player from the Microsoft Store or load the playlist into a media player such as VLC. The [Mac guide](/installation/mac/) follows nearly the same path.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media → Open Network Stream, paste your [M3U link](/support/getting-started/#login-types) and press Play.' },
      loginStep,
      { title: 'Look through the channels', body: 'In VLC, press Ctrl + L to open the full playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only one channel', a: 'Open View → Playlist (Ctrl + L) to see every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch Facto TV in a native Mac App Store player or open the playlist in VLC, the same way as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we recommended from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your Facto TV login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#login-types) and click Open.' },
      loginStep,
      { title: 'Look through the channels', body: 'In VLC, open Window → Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval under System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if you are unsure.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `What player works best on ${d.short}?`,
          a: 'Apps change often, so the [Facto TV team](/contact/) names one that runs well on your exact model right now. Just ask on WhatsApp.',
        },
        {
          q: `Is ${d.short} covered by the same plan as my other devices?`,
          a: 'Yes. Install the player on every device you own. How many of them stream at once depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
