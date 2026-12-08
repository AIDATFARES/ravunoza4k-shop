export const faqCategories = [
  {
    id: 'basics',
    title: 'About Ravunoza4K',
    items: [
      { q: 'What exactly is Ravunoza4K?', a: 'Ravunoza4K is an IPTV provider. Television arrives through your internet line instead of a dish or a cable box, and it plays in a player app on your Smart TV, streaming stick, phone or computer. One login unlocks 50,000+ live channels and 200,000+ VOD films and series. Every device has its own [setup guide](/installation/).' },
      { q: 'Is the name Ravunoza4K, Ravunoza 4K or just Ravunoza?', a: 'All of them lead here. The brand is written Ravunoza4K, but people also type Ravunoza 4K, Ravunoza IPTV, Ravunoza TV or simply Ravunoza into a search box, and every one of those finds this website.' },
      { q: 'What does each plan contain?', a: 'Each plan opens the whole catalogue: 50,000+ live channels, 200,000+ VOD films and series, 4K and Full HD streams and an EPG TV guide. Plans differ only in length and in how many screens may play at once. The [channels page](/channels/) shows how it is organised.' },
      { q: 'Do I need a satellite dish, an aerial or a set-top box?', a: 'None of them. You need an internet connection, a [compatible device](/devices/), a player app and the login we send you.' },
      { q: 'Is there a free trial?', a: 'Yes. Send a [free trial request](/free-trial/) and the team answers on WhatsApp with test access, so you can check the picture on your own TV and line before paying.' },
      { q: 'Where is Ravunoza4K meant to be watched?', a: 'It is built for homes in the USA, Canada and Europe, and its channel list is collected from all over the world. Living somewhere else? [Ask the team](/contact/) and you will get a straight reply.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long are the plans?', a: 'You can take 3, 6 or 12 months, each with 1, 2 or 3 screens. The [pricing page](/pricing/) lists the full price of each plan and what it works out to per month.' },
      { q: 'What is a screen?', a: 'A screen is one device playing at a given moment. You may install the app on as many devices as you like. The plan sets how many of them can stream together.' },
      { q: 'Is a 2-screen plan better value than two separate plans?', a: 'Yes. A 2-screen plan costs 10% less than two 1-screen plans of the same length.' },
      { q: 'Can I add a screen or extend later?', a: 'Usually, yes. [Write to us](/contact/) with your current plan and the team explains how to add a screen or add time.' },
      { q: 'Does my plan renew automatically?', a: 'No. This website stores no card details, so nothing renews by itself. You choose when to renew, and you do it on WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'Which devices can run Ravunoza4K?', a: 'Amazon Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows PCs and Macs. The [devices page](/devices/) has the list.' },
      { q: 'Which player app is the right one?', a: 'That depends on your device. When you order, the team names a player that currently runs well on your model. The [login types article](/support/getting-started/#login-types) explains what each kind of app needs.' },
      { q: 'Can I use it away from home?', a: 'Yes. The login works on any internet connection, at home or on a trip, as long as you stay within the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and logging in',
    items: [
      { q: 'How does my login reach me?', a: 'Once your order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address inside the WhatsApp chat.' },
      { q: 'Is the setup hard?', a: 'No. You install a player, type the login and wait for the first load. Every [setup guide](/installation/) takes a few minutes, and the team can go through it with you live.' },
      { q: 'Is a TV guide part of the service?', a: 'Yes. The EPG is included and appears in apps that support it, showing what is on now and what is next. The [EPG help article](/support/getting-started/#epg-guide) explains how.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and switches your line on inside WhatsApp. The website itself never takes a payment.' },
      { q: 'What if the service does not work for me?', a: 'If a technical fault stops you from watching and the team cannot solve it within 5 days of purchase, you may request a refund. The [refund policy](/refund-policy/) has the details.' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How much bandwidth do I need?', a: 'Count on roughly 10 Mbps for each Full HD stream and 25 Mbps or more for each 4K stream. A network cable beats Wi-Fi. The [4K picture guide](/blog/4k-iptv-picture/) walks through the checks.' },
      { q: 'A single channel will not open. What now?', a: 'Open two other channels to rule out your connection, restart the app, then [send us the channel name](/contact/). The [troubleshooting page](/support/troubleshooting/) has more fixes.' },
      { q: 'When is support available?', a: 'All day and night. People reply to WhatsApp messages 24/7 about setup, playback and your account.' },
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
  { q: 'What should I look at during the trial?', a: 'Open live channels, read the TV guide and watch the picture on your own device and line. Put the channels you follow into the form, and read our [trial checklist](/blog/iptv-free-trial-checklist/) for a full test plan.' },
  { q: 'What happens after the trial?', a: 'Nothing is charged. If you liked it, choose a [plan](/pricing/) and the team switches it on.' },
  { q: 'Can I try it on a MAG box?', a: 'Yes. Pick “MAG portal” in the form and send the MAC address printed under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'What does one credit buy?', a: 'One credit pays for one month on one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who sets the price my clients pay?', a: 'You do. Charge what your market accepts, and use the [profit calculator](/reseller/#calculator) for a quick margin estimate.' },
  { q: 'How do I get a panel?', a: 'Pick a credit pack and send the request on WhatsApp. After the payment is confirmed, the team opens your reseller panel.' },
  { q: 'Can I see the panel before buying?', a: 'Yes. Ask for a demo on WhatsApp and the team shows you how lines are created and renewed.' },
  { q: 'Who helps my customers?', a: 'You are your clients’ first contact. Ravunoza4K helps you, the reseller, on WhatsApp around the clock, and your clients can read the public [setup guides](/installation/).' },
];
