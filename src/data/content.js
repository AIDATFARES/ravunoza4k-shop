/** Marketing content blocks. Every claim in this file must stay accurate for Ravunoza4K. */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from many leagues', text: 'League games, cup ties and international breaks, with kick-off times listed in the guide ahead of the whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, NHL and MLB', text: 'Sports networks and game-by-game channels, so your own fixture is easy to find when a dozen are on at once.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sport', text: 'Race weekends, boxing cards and MMA events collect in their own groups and are simple to spot on fight night.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'A deep film library', text: 'Recent releases and older classics on genre shelves, part of a 200,000+ title VOD catalogue with posters and plot notes.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series from the first episode', text: 'Choose a show, then a season, then press play. Resume from the episode you stopped on yesterday.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A dedicated 4K section', text: 'Ultra HD titles and channels sit together, with Full HD versions nearby for slower lines and older sets.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'Domestic and international news channels, from the early bulletin to live breaking coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and regional stations', text: 'Big networks and their local stations, arranged by city and showing the current programme with the next one.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, food and music', text: 'Travel, cookery, wildlife, reality and music channels for the evenings when no big game is on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Children’s channels', text: 'Cartoons and kids’ programmes are grouped apart, and most player apps can hide the groups you do not want.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films for the whole family', text: 'Animated films and family-friendly titles in the on-demand library for a lazy weekend afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'TV from far and near', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful when the home speaks more than one language.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Want to see it first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare plans' },
  { n: 2, title: 'Send us a WhatsApp message', text: 'The button opens a message that is already typed. When payment is agreed, your [Xtream, M3U or MAG details](/support/getting-started/) come back in the same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install, log in, watch', text: 'Open the [setup guide for your device](/installation/), type in the login and the channel list fills in. Stuck? The team is online.', href: '/installation/', cta: 'Browse setup guides' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

/**
 * Real player screenshots (D:/iptv img/tv): app title bar cropped, upscaled
 * to 1920px wide and served without re-compression. Captions describe only
 * what is visible; the channels come from all over the world.
 */
export const screenFilters = [
  { id: 'all', label: 'All' },
  { id: 'sport', label: 'Live sport' },
  { id: 'live', label: 'Live TV & news' },
  { id: 'vod', label: '4K films & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'rvz-netflix-4k-series': [1920, 952], 'rvz-anime-library': [1920, 951], 'rvz-disney-series': [1920, 951],
  'rvz-college-football-live': [1920, 951], 'rvz-nba-summer-league': [1920, 946], 'rvz-mlb-at-bat': [1920, 946],
  'rvz-general-news-hour': [1920, 947], 'rvz-world-news-live': [1920, 950], 'rvz-sports-studio-talk': [1920, 946],
  'rvz-f1-paddock': [1920, 946], 'rvz-ucl-replay-night': [1920, 952], 'rvz-ucl-replay-day': [1920, 950],
  'rvz-hbo-drama': [1920, 918], 'rvz-abc-morning-show': [1920, 980], 'rvz-cbs-saturday-feature': [1920, 971],
  'rvz-tsn-hockey': [1920, 968],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'hockey', cat: 'sport', tag: 'Hockey', image: S('rvz-tsn-hockey'), title: 'A hockey game with the day’s schedule', text: 'An NHL match in the preview window, the sports channel list beside it and the evening programme bar below.' },
  { id: 'series-4k', cat: 'vod', tag: '4K series', image: S('rvz-netflix-4k-series'), title: 'Ultra HD series on poster tiles', text: 'A 4K series category shown as posters with year and rating, next to a long list of other series groups.' },
  { id: 'morning', cat: 'live', tag: 'Networks', image: S('rvz-abc-morning-show'), title: 'Regional stations of a major network', text: 'Local stations by city, a morning show on air and a timeline guide that shows what follows.' },
  { id: 'gridiron', cat: 'sport', tag: 'Football', image: S('rvz-college-football-live'), title: 'Saturday college football', text: 'A live game on a sports network while the group lists the other fixtures and their start times.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('rvz-anime-library'), title: 'Anime shelves with artwork', text: 'Long-running shows and fresh seasons side by side, each tile carrying a rating and a release year.' },
  { id: 'replay-night', cat: 'sport', tag: 'Soccer', image: S('rvz-ucl-replay-night'), title: 'A European club match replay', text: 'A replay channel with the match clock and the score in the corner of the picture.' },
  { id: 'drama', cat: 'live', tag: 'Premium', image: S('rvz-hbo-drama'), title: 'A premium drama channel', text: 'A costume drama in the preview window, with the other channels of that premium group in the list beside it.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('rvz-mlb-at-bat'), title: 'One channel for every ball game', text: 'Baseball channels named after the teams and first pitch, with a batter at the plate in the live window.' },
  { id: 'family-series', cat: 'vod', tag: 'Family', image: S('rvz-disney-series'), title: 'Cartoons and family series', text: 'A family category ordered by date added, with animated and live-action artwork across the grid.' },
  { id: 'paddock', cat: 'sport', tag: 'Motorsport', image: S('rvz-f1-paddock'), title: 'The paddock before the race', text: 'A motorsport group with channels in several languages, showing a paddock interview ahead of the start.' },
  { id: 'bulletin', cat: 'live', tag: 'News', image: S('rvz-general-news-hour'), title: 'General channels at bulletin time', text: 'General-entertainment channels each showing the programme on air, with an evening news bulletin playing.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('rvz-nba-summer-league'), title: 'Basketball with a channel per game', text: 'Each game gets its own channel, and the player shows the last minutes of a summer-league match.' },
  { id: 'world-news', cat: 'live', tag: 'World news', image: S('rvz-world-news-live'), title: 'World news, live', text: 'A news category in which every channel lists its current show beside the live picture.' },
  { id: 'replay-day', cat: 'sport', tag: 'Soccer', image: S('rvz-ucl-replay-day'), title: 'An afternoon match replay', text: 'A second club-football replay channel, caught mid-game with the scoreline across the top.' },
  { id: 'feature', cat: 'live', tag: 'Local TV', image: S('rvz-cbs-saturday-feature'), title: 'A weekend story on a local channel', text: 'A regional station running a Saturday feature from a country shop, with the next shows queued in the guide.' },
  { id: 'studio', cat: 'sport', tag: 'Sports TV', image: S('rvz-sports-studio-talk'), title: 'A numbered sports package', text: 'Premium sports channels listed one by one, with a studio analysis show running in the player.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD films & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'main markets' },
];

export const features = [
  { icon: 'spark', title: 'Up to 4K picture', text: 'Plenty of channels and titles stream in 4K Ultra HD and the others in Full HD. What you see also depends on your device and on [your internet connection](/blog/4k-iptv-picture/).' },
  { icon: 'epg', title: 'An electronic TV guide', text: 'The [EPG](/support/getting-started/#epg-guide) loads in supported apps, so tonight’s schedule is a read, not a channel-flicking session.' },
  { icon: 'devices', title: 'Plays on what you own', text: 'Install a player app on a [device you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login styles', text: 'Xtream Codes, an M3U link or a MAG portal. The [login help article](/support/getting-started/#login-types) shows which suits which app.' },
  { icon: 'grid', title: 'Sorted channel groups', text: 'Sport, news, films, kids and world TV are grouped by type and country, which keeps the [channel line-up](/channels/) easy to browse.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Put the app on as many devices as you like. The [screen count of your plan](/pricing/) is how many can play at the same time.' },
  { icon: 'chat', title: 'Humans on WhatsApp', text: 'Write to the [support team](/support/) at any hour. A person checks your setup and replies with a fix.' },
  { icon: 'gift', title: 'Test it first', text: 'Ask for a [free trial](/free-trial/) and judge the picture on your own TV and your own line before you pay.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Free trial on request', text: 'A [free trial](/free-trial/) lets you try Ravunoza4K on your own screen before you pay anything.' },
  { icon: 'plans', title: 'Prices without surprises', text: '[Every plan](/pricing/) lists its length, its screens and its monthly cost. No contract and no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) applies during the first 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built for viewers in the USA, Canada and Europe, with channels gathered from every part of the world.' },
];
