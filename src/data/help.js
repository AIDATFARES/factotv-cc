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
    seoTitle: 'Facto TV: Getting Started with Login, EPG & Order Steps',
    metaDescription: 'Facto TV: set up the best IPTV subscription in minutes, from placing your order and picking Xtream or M3U to the EPG guide and 50,000+ live channels.',
    intro: 'What you need on day one, from picking a plan to watching your first channel.',
    articles: [
      {
        slug: 'how-ordering-works',
        title: 'How an order works',
        body: [
          'Choose your screens and months on the [pricing page](/pricing/) or use the [order form](/order/). Each opens WhatsApp with your choice already typed, so you only press send.',
          'Someone from the team answers in the chat, confirms the price and the payment method, then activates your line. The website never takes money itself.',
        ],
      },
      {
        slug: 'login-types',
        title: 'Xtream Codes, M3U and MAG portal',
        body: [
          'You receive one of three login types. **Xtream Codes** means a server address plus a username and password. An **M3U link** is a playlist address that most players accept. A **MAG portal** is a web address you type into a MAG box.',
          'Xtream Codes is normally the smoothest option, because the app loads channel groups, the TV guide and the VOD library in one go. An M3U link is a handy fallback for desktop players like VLC.',
        ],
      },
      {
        slug: 'epg-guide',
        title: 'What the EPG TV guide does',
        body: [
          'EPG means electronic programme guide: the grid that shows what is on now and what is next on every channel. Facto TV includes it, and it shows up in any app able to read guide data.',
          'Allow a few minutes for it to fill after your first sign-in. If it stays blank, use the refresh option in the player settings, or read the [empty guide fix](/support/troubleshooting/#empty-guide).',
        ],
      },
      {
        slug: 'choosing-a-player',
        title: 'Picking a player app',
        body: [
          'Facto TV plays inside third-party player apps. The best one depends on your device, so the team names one that works well on your model today.',
          'Install it, then follow the [guide for your device](/installation/). The player can go on several devices, and your plan sets how many may stream together.',
        ],
      },
      {
        slug: 'first-sign-in',
        title: 'Signing in for the first time',
        body: [
          'Enter the login exactly as it was sent. It is case-sensitive, and a space at the end triggers an error. The first sync downloads the channel list and the guide, which can take a minute or two.',
          'Afterwards, add the channels you watch most to your favourites so they sit at the top.',
        ],
      },
      {
        slug: 'free-trial-steps',
        title: 'How the free trial runs',
        body: [
          'Complete the [free trial form](/free-trial/) with your device, your player and a few channels to test. It opens WhatsApp with your answers ready to send.',
          'The team replies with a trial login. It is free, and you choose a plan only if you are happy. Our [plan guide](/blog/choose-iptv-plan/) lists what is worth checking.',
        ],
      },
    ],
  },
  {
    id: 'troubleshooting',
    icon: 'wifi',
    title: 'Troubleshooting',
    seoTitle: 'Facto TV: IPTV Troubleshooting for Buffering & Logins',
    metaDescription: 'Facto TV troubleshooting: fast fixes for buffering, a rejected login, a blank TV guide, one dead channel or a crashing app, backed by 24/7 support.',
    intro: 'Fixes for the problems we hear about most. If none of them work, the team is on WhatsApp day and night.',
    articles: [
      {
        slug: 'buffering',
        title: 'Channels freeze or buffer',
        body: [
          'Restart the device and the router, then swap Wi-Fi for a network cable. Pause large downloads, game updates and other streams in the house.',
          'Also confirm you are inside your plan’s screen count: a phone or a second TV left playing still counts. The [buffering guide](/blog/fix-iptv-buffering/) covers every check.',
        ],
      },
      {
        slug: 'login-error',
        title: 'The app refuses my login',
        body: [
          'Retype the details by hand. Look for capital letters, the digit 0 against the letter O, and a missing “http://” or port number in the server address.',
          'If the error stays, send the [team](/contact/) a photo of the screen. We can check your line and send the details again.',
        ],
      },
      {
        slug: 'empty-guide',
        title: 'The TV guide shows nothing',
        body: [
          'Guide data often arrives a few minutes after the first sign-in. Open the player settings, find “Refresh EPG” or “Update guide” and run it once.',
          'Some apps load the guide only with an Xtream Codes login. If you use an M3U link, ask us whether another login type would help.',
        ],
      },
      {
        slug: 'one-channel-down',
        title: 'Just one channel fails',
        body: [
          'Open two or three other channels. If they play, the fault is with that one channel, so send us its exact name and group.',
          'If nothing plays, restart the app and the router and work through the [buffering steps](#buffering).',
        ],
      },
      {
        slug: 'app-crashes',
        title: 'The player keeps closing',
        body: [
          'Clear the app cache in the device settings, restart the device and free some storage. On a Firestick, a full stick is the usual reason.',
          'If it still closes, reinstall the player or ask the team for a different app that suits your device.',
        ],
      },
    ],
  },
  {
    id: 'billing',
    icon: 'plans',
    title: 'Billing and account',
    seoTitle: 'Facto TV: Billing Help for Renewals, Screens & Refunds',
    metaDescription: 'Facto TV billing help for the best IPTV subscription value: renewing, adding a screen and the 5-day refund window, with plans from $35 and no auto-renewal.',
    intro: 'Renewals, upgrades, refunds and keeping your login safe.',
    articles: [
      {
        slug: 'renewing',
        title: 'Renewing your plan',
        body: [
          'A plan never renews by itself, because this website holds no card details. Message the team before your plan ends and choose the next length in the chat or on the [pricing page](/pricing/).',
        ],
      },
      {
        slug: 'upgrading-screens',
        title: 'Adding another screen',
        body: [
          'Need one more screen? Send your current plan to the [team](/contact/) and we will explain how to add it to your line.',
        ],
      },
      {
        slug: 'refunds',
        title: 'Asking for a refund',
        body: [
          'If a technical fault blocks playback and support cannot fix it within 5 days of purchase, you can ask for a refund. The terms are in the [refund policy](/refund-policy/).',
        ],
      },
      {
        slug: 'account-safety',
        title: 'Keeping your login private',
        body: [
          'Your login is meant for your own household. Do not post or share it: shared lines can be suspended, and extra viewers use up your screens.',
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
