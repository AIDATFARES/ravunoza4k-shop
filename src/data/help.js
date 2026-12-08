/**
 * Support centre: topics and short articles.
 * Each topic has its own page (/support/<id>/); articles are anchored
 * sections (#<slug>) so search results can jump straight to them.
 * Paragraphs support [label](/path/) links and **bold**.
 */
export const helpCategories = [
  {
    id: 'getting-started',
    icon: 'play',
    title: 'Getting started',
    seoTitle: 'Ravunoza4K Help: Order, Login Types & the TV Guide',
    metaDescription: 'Ravunoza4K help for day one: how to order the best IPTV subscription, which login type to use and how the EPG works, with 50,000+ channels waiting.',
    intro: 'Your first day, from picking a plan to the first channel on screen.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose screens and months on the [pricing page](/pricing/) or complete the [order form](/order/). Each opens WhatsApp with your choice typed out, so you only press send.',
          'Someone from the team answers in the chat, confirms the price and how to pay, then activates your line. The website never takes a payment.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U and MAG portal',
        body: [
          'Your access comes in one of three forms. **Xtream Codes** is a server address plus a username and password. An **M3U link** is a playlist address that most players accept. A **MAG portal** is a web address you type into a MAG box.',
          'Xtream Codes is normally the smoothest, since the app loads channel groups, the guide and the VOD library together. An M3U link is a handy fallback for desktop players like VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'What the EPG TV guide does',
        body: [
          'EPG means electronic programme guide: the grid that shows what is on now and what comes next, channel by channel. Ravunoza4K includes it, and it shows in every app that reads guide data.',
          'Right after the first sign-in the guide can take a few minutes to fill. If it stays blank, use the refresh option in the player settings or read the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'Ravunoza4K runs inside third-party player apps. The best one varies with your device, so the team names one that works well on your model today.',
          'Install it, then open the [guide for your device](/installation/). The player can sit on several devices, and your plan decides how many stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the login exactly as sent. It is case-sensitive, and a trailing space triggers an error. The first sync fetches the channel list and the guide, which can take a minute or two.',
          'When it ends, add your most-watched channels to favourites so they sit at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial runs',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and a few channels you want to test. It opens WhatsApp with your answers ready.',
          'The team replies with a trial login. It costs nothing, and you pick a plan only if you are happy. Our [trial checklist](/blog/iptv-free-trial-checklist/) lists what is worth testing.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Ravunoza4K Fixes: Buffering, Login and Guide Problems',
    metaDescription: 'Ravunoza4K fixes for IPTV buffering, a rejected login, an empty TV guide, one dead channel or a crashing app, with 24/7 WhatsApp support behind them.',
    intro: 'Fast fixes for the faults we see most. If they do not work, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels freeze or buffer',
        body: [
          'Restart the device and the router, then swap Wi-Fi for a network cable if you can. Pause large downloads, game updates and other streams in the house.',
          'Also check the screen count of your plan: a phone or a second TV left playing still counts. The [4K picture guide](/blog/4k-iptv-picture/) goes through the line checks in order.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app says the login is wrong',
        body: [
          'Type the details again by hand. Watch for capitals, a zero against the letter O, and a missing “http://” or port number in the server address.',
          'If the error remains, send the [team](/contact/) a photo of the screen. We will check your line and send the details again.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide shows nothing',
        body: [
          'Guide data often lands a few minutes after the first sign-in. Open the player settings, look for “Refresh EPG” or “Update guide” and run it once.',
          'A few apps load the guide only with an Xtream Codes login. If you are on an M3U link, ask us whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Just one channel fails',
        body: [
          'Open two or three other channels. If they play, the fault is that one channel, so send us its exact name and group.',
          'If nothing plays, restart the app and the router and try the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the usual reason.',
          'If it still shuts, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Ravunoza4K Billing: Renewals, Screens and Refunds',
    metaDescription: 'Ravunoza4K billing help for the best IPTV subscription value: renewing, adding a screen and the 5-day refund window. Plans from $35, no auto-renewal.',
    intro: 'Renewals, extra screens, refunds and how to keep your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing a plan',
        body: [
          'Plans do not renew by themselves, because this website holds no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding a screen',
        body: [
          'Need one more screen? Send your current plan to the [team](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault stops playback and support cannot solve it within 5 days of purchase, you can ask for a refund. The terms are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login belongs to your own household. Never post it online or pass it on: shared lines can be suspended, and extra viewers use up your screens.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flat search index for the support-centre search box. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
