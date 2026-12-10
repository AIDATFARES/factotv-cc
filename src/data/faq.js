export const faqCategories = [
  {
    id: 'basics',
    title: 'About Facto TV',
    items: [
      { q: 'What exactly is Facto TV?', a: 'Facto TV sells IPTV subscriptions. Rather than a cable box or a dish on the roof, your TV arrives through the internet and plays in a player app on a Smart TV, a streaming stick, a phone or a computer. A single login opens 50,000+ live channels and 200,000+ VOD movies and series, and every device has its own [install guide](/installation/).' },
      { q: 'Should I search for Facto TV or FactoTV?', a: 'Either one finds us. We write the name Facto TV, and many people type it as one word, FactoTV, or search for Facto IPTV. All of those lead to this website.' },
      { q: 'What does each plan include?', a: 'Every plan has the whole catalogue: 50,000+ live channels, 200,000+ VOD movies and series, 4K and Full HD streams and an EPG guide. Plans only differ in length and in how many screens can stream at once. The [channels page](/channels/) shows how it is organised.' },
      { q: 'Do I need an antenna, a dish or a set-top box?', a: 'None of them. You need an internet line, a [supported device](/devices/), a player app and the login we send you.' },
      { q: 'Is there a free trial?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can check the picture on your own TV and connection before paying.' },
      { q: 'Where is Facto TV meant to be used?', a: 'It is built for homes in the USA, Canada and Europe, while the channel list is collected from all over the world. Living somewhere else? [Ask the team](/contact/) and you will get a straight answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long are the plans?', a: 'You can choose 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) lists the full price of every plan together with its cost per month.' },
      { q: 'What is a screen?', a: 'A screen is one device that is streaming right now. You can install the app on as many devices as you want, and your plan sets how many of them may play together.' },
      { q: 'Does a 2-screen plan cost less than two separate plans?', a: 'Yes. A 2-screen plan is priced 10% below two 1-screen plans of the same length.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually, yes. [Message us](/contact/) with your current plan and the team explains how to add a screen or extend it.' },
      { q: 'Does my plan renew on its own?', a: 'No. This website stores no card details, so nothing renews automatically. You choose when to renew, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can I use?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) lists them all.' },
      { q: 'Which player app is the right one?', a: 'That depends on your device. When you order, the team recommends a player that currently runs well on your model, and the [login types article](/support/getting-started/#login-types) explains what each kind of app needs.' },
      { q: 'Does it work when I travel?', a: 'Yes. The login works on any internet connection at home or abroad, as long as you stay within the screens of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and logging in',
    items: [
      { q: 'How does my login reach me?', a: 'Once the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address in your WhatsApp chat.' },
      { q: 'Is the setup hard?', a: 'No. You install a player, enter the login and wait for the first load. Each [install guide](/installation/) takes a few minutes, and the team can talk you through it live.' },
      { q: 'Is a TV guide part of Facto TV?', a: 'Yes. The EPG is included and appears in apps that support it, showing what is on now and what comes next. The [EPG help article](/support/getting-started/#epg-guide) explains how it works.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and switches on your line inside WhatsApp. The website itself never takes payments.' },
      { q: 'What happens if it does not work for me?', a: 'If a technical fault stops you watching and our team cannot solve it within 5 days of purchase, you can request a refund. The [refund policy](/refund-policy/) has the details.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'What internet speed do I need?', a: 'Count on about 10 Mbps for each Full HD stream and 25 Mbps or more for each 4K stream. A network cable beats Wi-Fi for steadiness. The [buffering guide](/blog/fix-iptv-buffering/) walks through every check in order.' },
      { q: 'A single channel will not open. Now what?', a: 'Open two other channels to rule out your connection, restart the app and then [send us the channel name](/contact/). More fixes live on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When can I get help?', a: 'Whenever you need it. WhatsApp messages about setup, playback and your account are answered 24/7.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Does the trial cost anything?', a: 'No. You give no card details and pay nothing. The team sends your test access on WhatsApp.' },
  { q: 'What should I check during the trial?', a: 'Open live channels, look at the TV guide and judge the picture on your own device and connection. List the channels you care about in the form, and read our [plan-choosing guide](/blog/choose-iptv-plan/) for more ideas.' },
  { q: 'What happens when the trial ends?', a: 'You are not charged. If you liked it, pick a [plan](/pricing/) and the team activates it.' },
  { q: 'Can I try it on a MAG box?', a: 'Yes. Choose “MAG portal” in the form and send the MAC address printed under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit pays for one month on one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who sets the prices my clients pay?', a: 'You do. Charge what your market accepts, and use the [profit calculator](/reseller/#calculator) for a quick margin estimate.' },
  { q: 'How do I get a panel?', a: 'Pick a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who looks after my customers?', a: 'You are their first contact. Facto TV supports you, the reseller, on WhatsApp around the clock, and your clients can follow the public [install guides](/installation/).' },
];
