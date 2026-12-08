import { devices } from './devices';

/**
 * Setup guides, one per supported device.
 * Steps stay app-neutral: the Ravunoza4K team tells each customer which login
 * type applies (Xtream Codes, M3U playlist or MAG portal) and which player
 * currently runs best on their hardware.
 */

const loginStep = {
  title: 'Type in your Ravunoza4K login',
  body: 'Use the [login type](/support/getting-started/#login-types) the team sent: Xtream Codes (server address, username, password) or an M3U link. Enter each value slowly. Logins are case-sensitive, and a stray space after the password is the top cause of a “login failed” message.',
};

const firstLoadStep = {
  title: 'Wait for the first sync, then set favourites',
  body: 'On first sign-in the app downloads the channel list and the TV guide, which can take a minute or two. After that, open a group, play a channel and star the ones you watch most.',
};

const sharedRequirements = [
  'An active Ravunoza4K plan or free trial, and the login sent by the team on WhatsApp',
  'A steady internet line (on a TV, a network cable beats Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The app says the login is wrong',
    a: 'Type the details rather than pasting them. Check capitals, a zero mistaken for the letter O, and that the server address begins with “http://” and ends with its port. Still failing? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels stutter or pause',
    a: 'Restart the device and the router, use a cable where possible and pause big downloads on the network. Confirm you are inside the screen count of [your plan](/pricing/). The [4K picture guide](/blog/4k-iptv-picture/) lists each line check.',
  },
  {
    q: 'The TV guide is blank',
    a: 'Guide data can arrive a few minutes after the first sign-in. If it stays blank, look for “Refresh EPG” or “Update guide” in the app settings, or read the [troubleshooting page](/support/troubleshooting/#empty-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick makes nearly any TV with an HDMI port a Ravunoza4K screen. You download one player from the Amazon Appstore, enter your [login](/support/getting-started/#login-types) once, and the channel list is ready every time the TV starts.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Open Find, then Search', body: 'On the Fire TV home screen, move to Find and pick Search. You can also hold the microphone button on the remote and say the player’s name.' },
      { title: 'Get the player', body: 'Open the app page, press Get or Download and wait until the button reads Open. Not sure which player to choose? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player lags or shuts itself', a: 'Go to Settings → Applications → Manage Installed Applications, choose the player, then Clear cache and Force stop. Restart the stick under Settings → My Fire TV → Restart. A nearly full stick is the usual cause, so remove apps you never use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and NVIDIA Shield fetch players straight from Google Play. Once you log in, Ravunoza4K feels like a built-in TV app, and the same login also works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Launch Google Play', body: 'On Google TV, open the Apps tab and pick Search for apps. On older Android TV models, start the Google Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player the team named (see [getting started](/support/getting-started/#choosing-a-player)), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app hangs on its opening screen', a: 'Open Settings → Apps, choose the player and clear its cache and data. Restart from Settings → System → Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and have a store full of IPTV players. Some apps take your Ravunoza4K login on the TV; others show a device code that you activate on the player’s website. [LG owners](/installation/lg-tv/) follow nearly the same path.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Enter Apps in Smart Hub', body: 'Press Home on the remote, go to Apps and use the search icon to find the player the team named.' },
      { title: 'Install and start it', body: 'Select Install, then Open. If the app shows a device ID or MAC address rather than a login form, note it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s website on a phone or computer, enter the code and add your Ravunoza4K M3U link or Xtream details. Other apps let you log in on the TV. You can also send the code to the [Ravunoza4K team](/contact/) and we will check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player is missing from the store', a: 'Store catalogues vary by country and model year. Ask us for another app that runs on your set, or plug a [Firestick](/installation/firestick/) into an HDMI port as a quick workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs run webOS and use the LG Content Store. Install a player there and Ravunoza4K plays with no extra box. The steps are close to the ones for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store, which some models label simply Apps.' },
      { title: 'Install the player', body: 'Search for the player we suggested, choose Install and launch it from the home bar when it is ready.' },
      { title: 'Register the TV or log in', body: 'If the app shows a MAC address or device key, register it on the player’s website with your Ravunoza4K playlist. Otherwise type the login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Fast sport looks jerky', a: 'Turn off TruMotion (motion smoothing) in the picture settings and use a network cable if you can. The [4K picture guide](/blog/4k-iptv-picture/) explains why a wired line is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, Ravunoza4K runs in an App Store player that you steer with the Siri Remote, a clean living-room setup. Guides for other devices sit in the [setup hub](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current version of tvOS'],
    steps: [
      { title: 'Open the App Store', body: 'From the home screen open the App Store and choose Search.' },
      { title: 'Download the player', body: 'Find the player we named, select Get and open it when the download ends.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not start after a tvOS update', a: 'Hold the TV button and pick Restart, or use Settings → System → Restart. If that fails, delete and reinstall the app, and [tell us](/contact/) if it keeps happening.' },
    ],
  },
  mag: {
    intro:
      'A MAG box needs no app. It loads Ravunoza4K from a portal that knows the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#login-types) for you to enter in the settings.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the sticker under the box (it usually begins with 00:1A:79)'],
    steps: [
      { title: 'Send the MAC address', body: 'Message the MAC address from the sticker to Ravunoza4K [on WhatsApp](/contact/). We attach it to your plan and reply with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box, go to Settings → System settings → Servers → Portals.' },
      { title: 'Add the portal', body: 'Call Portal 1 “Ravunoza4K”, type the portal URL exactly as sent and press OK to save.' },
      { title: 'Restart the box', body: 'Pick Restart portal, or unplug the box for ten seconds. The Ravunoza4K channel list loads as it starts.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” shows at start-up', a: 'Compare the MAC address you sent with the sticker character by character, check the portal URL for typos and restart. The [login types article](/support/getting-started/#login-types) covers portal logins.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, Ravunoza4K goes with you on iPhone and iPad: to the kitchen, the garden or a hotel abroad. At home it teams up well with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS version'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we named and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: show it on the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Centre and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings → Mobile Data (Cellular) and let the player use data. Live TV uses a lot, and the [4K picture guide](/blog/4k-iptv-picture/) has tips for cutting usage.' },
    ],
  },
  android: {
    intro: 'Google Play offers many IPTV players for Android phones and tablets, so Ravunoza4K comes with you wherever there is a [steady connection](/blog/4k-iptv-picture/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the player we suggested and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon during a channel to send it to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen goes dark', a: 'Open Settings → Apps → your player → Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC you can use a dedicated IPTV player from the Microsoft Store or load the playlist into a media player such as VLC. The [Mac guide](/installation/mac/) follows almost the same steps.',
    requirements: ['A PC running Windows 10 or Windows 11'],
    steps: [
      { title: 'Choose a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as described in the next step. In VLC, choose Media → Open Network Stream, paste your [M3U link](/support/getting-started/#login-types) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to see the whole playlist. A dedicated IPTV player adds groups, favourites and the TV guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays one channel only', a: 'Open View → Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch Ravunoza4K in a native Mac App Store player or open the playlist in VLC, as on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS version'],
    steps: [
      { title: 'Choose a player', body: 'Install the player we suggested from the Mac App Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your Ravunoza4K login. In VLC, choose File → Open Network, paste your [M3U link](/support/getting-started/#login-types) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window → Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS refuses to open the app', a: 'Apps from outside the App Store can need approval under System Settings → Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if unsure.' },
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
      title: `Ravunoza4K on ${d.name}: setup guide`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player should I use on ${d.short}?`,
          a: 'Apps change often, so the [Ravunoza4K team](/contact/) names one that works well on your exact model right now. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Put the player on every device you own. How many can stream together depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
