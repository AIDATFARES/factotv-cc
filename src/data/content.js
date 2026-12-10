/** Marketing content blocks. Every claim in this file must stay accurate for Facto TV. */

/**
 * Content sections (homepage grid + /channels/).
 * No per-section channel counts: only the confirmed totals are published.
 */
export const categoryTabs = [
  { id: 'all', label: 'Everything' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Movies & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football from every league', text: 'League nights, cup ties and international breaks each get a group. The guide lists kick-off times long before the whistle.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NBA, NHL, MLB and NFL games', text: 'Sports networks and one-game channels sit side by side, so tonight’s fixture is quick to find even when a dozen are on.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport and combat sports', text: 'Race weekends, boxing cards and MMA events have their own shelves, ready when the main event starts.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Movies, old and new', text: 'Fresh releases and long-time favourites live in a 200,000+ title VOD library, each with artwork and a short summary.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series from the first episode', text: 'Choose a show, pick a season, press play. Resume exactly where you left off the evening before.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A dedicated 4K corner', text: 'Ultra HD channels and titles are gathered in one place, with Full HD versions next to them for slower lines.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'News around the clock', text: 'Home and international news channels run all day, from the first bulletin to late-night coverage.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Big networks and local stations', text: 'National networks and their regional stations, with the current show and the next one shown in the guide.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Documentaries, cooking and music', text: 'Nature, travel, food and music channels for evenings when there is no big game on.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Channels for children', text: 'Cartoons and kids’ programmes are kept in their own group, and most player apps can hide the adult sections.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Films the whole family can watch', text: 'Animated features and family-friendly movies in the on-demand library, ready for a Sunday afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Television from back home', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia, useful for homes that watch in more than one language.' },
];

export const steps = [
  { n: 1, title: 'Pick a plan', text: 'Choose 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Want to test it first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'Compare plans' },
  { n: 2, title: 'Send us a WhatsApp message', text: 'One tap opens a message that is already written. When payment is agreed, your [Xtream, M3U or MAG login](/support/getting-started/) comes back in the same chat.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Set up and start watching', text: 'Follow the [guide for your device](/installation/), type in the login and the channel list loads. Stuck anywhere? Someone is online to help.', href: '/installation/', cta: 'Read the guides' },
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
  { id: 'vod', label: '4K movies & series' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Size of each processed screenshot. */
const SIZE = {
  'fc-netflix-4k-series': [1920, 952], 'fc-anime-library': [1920, 951], 'fc-disney-series': [1920, 951],
  'fc-college-football-live': [1920, 951], 'fc-nba-summer-league': [1920, 946], 'fc-mlb-at-bat': [1920, 946],
  'fc-general-news-hour': [1920, 947], 'fc-world-news-live': [1920, 950], 'fc-sports-studio-talk': [1920, 946],
  'fc-f1-paddock': [1920, 946], 'fc-ucl-replay-night': [1920, 952], 'fc-ucl-replay-day': [1920, 950],
  'fc-hbo-drama': [1920, 918], 'fc-abc-morning-show': [1920, 980], 'fc-cbs-saturday-feature': [1920, 971],
  'fc-tsn-hockey': [1920, 968],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'hockey', cat: 'sport', tag: 'Hockey', image: S('fc-tsn-hockey'), title: 'Hockey live, schedule underneath', text: 'An NHL game in the preview window, a sports channel list to the left and the evening line-up along the bottom.' },
  { id: 'series-4k', cat: 'vod', tag: '4K series', image: S('fc-netflix-4k-series'), title: 'Ultra HD series on a poster shelf', text: 'Artwork tiles showing year and rating for a 4K series group, with more series categories listed alongside.' },
  { id: 'morning', cat: 'live', tag: 'Networks', image: S('fc-abc-morning-show'), title: 'A network and its local stations', text: 'Stations arranged by city, a breakfast show on air and the timeline guide showing what follows.' },
  { id: 'gridiron', cat: 'sport', tag: 'Football', image: S('fc-college-football-live'), title: 'Saturday college football', text: 'One game live on a sports network while the group lists the other fixtures and when they start.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('fc-anime-library'), title: 'Anime shelf with posters', text: 'Long-running series and newer seasons next to each other, every tile carrying a rating and a year.' },
  { id: 'replay-night', cat: 'sport', tag: 'Soccer', image: S('fc-ucl-replay-night'), title: 'Club football on replay', text: 'A replay channel with the match clock and the score in the corner of the picture.' },
  { id: 'drama', cat: 'live', tag: 'Premium', image: S('fc-hbo-drama'), title: 'Premium drama channels', text: 'A period drama playing in the preview, with the rest of that premium group listed next to it.' },
  { id: 'baseball', cat: 'sport', tag: 'Baseball', image: S('fc-mlb-at-bat'), title: 'A channel for every ball game', text: 'Baseball channels named by team and first pitch, with a batter at the plate in the live window.' },
  { id: 'family-series', cat: 'vod', tag: 'Family', image: S('fc-disney-series'), title: 'Animated and family series', text: 'A family category ordered by date added, with cartoon and live-action artwork across the grid.' },
  { id: 'paddock', cat: 'sport', tag: 'Motorsport', image: S('fc-f1-paddock'), title: 'Race weekend in the paddock', text: 'A motorsport group with channels in several languages, showing a pre-race paddock interview.' },
  { id: 'bulletin', cat: 'live', tag: 'News', image: S('fc-general-news-hour'), title: 'General channels at news time', text: 'A group of general-entertainment channels, each showing its current programme, with the evening bulletin on screen.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('fc-nba-summer-league'), title: 'Basketball, a channel per game', text: 'Each game has its own channel, and the player shows the closing minutes of a summer-league match.' },
  { id: 'world-news', cat: 'live', tag: 'World news', image: S('fc-world-news-live'), title: 'World news, all day', text: 'A news category where every channel lists its current show beside the live picture.' },
  { id: 'replay-day', cat: 'sport', tag: 'Soccer', image: S('fc-ucl-replay-day'), title: 'A match replayed by day', text: 'Another club-football replay channel, caught mid-match with the score across the top.' },
  { id: 'feature', cat: 'live', tag: 'Local TV', image: S('fc-cbs-saturday-feature'), title: 'A weekend story on local TV', text: 'A regional station airing a Saturday feature, with the shows that follow lined up in the guide.' },
  { id: 'studio', cat: 'sport', tag: 'Sports TV', image: S('fc-sports-studio-talk'), title: 'A numbered sports package', text: 'Premium sports channels listed one by one, with a studio analysis show running in the player.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp support' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Up to 4K picture', text: 'Lots of channels and titles stream in 4K Ultra HD, the rest in Full HD. What you see also depends on your device and [your internet line](/blog/fix-iptv-buffering/).' },
  { icon: 'epg', title: 'A real TV guide', text: 'The [EPG guide](/support/getting-started/#epg-guide) loads in supported apps, so you read the evening schedule instead of zapping blindly.' },
  { icon: 'devices', title: 'Uses the gear you have', text: 'Install a player app on a [device you already own](/devices/): Fire TV, Smart TV, Apple TV, MAG box, phone, tablet or computer.' },
  { icon: 'doc', title: 'Three login types', text: 'Xtream Codes, an M3U link or a MAG portal. The [login types article](/support/getting-started/#login-types) shows which suits your app.' },
  { icon: 'grid', title: 'Sorted channel groups', text: 'Sport, news, movies, kids and world TV are grouped by type and country, so the [channel line-up](/channels/) is easy to browse.' },
  { icon: 'screens', title: '1, 2 or 3 screens', text: 'Put the app on as many devices as you like. The [screens in your plan](/pricing/) set how many play at once.' },
  { icon: 'chat', title: 'Humans on WhatsApp', text: 'Write to the [support team](/support/) at any hour. A person checks your setup and replies with a fix.' },
  { icon: 'gift', title: 'Test before you pay', text: 'Ask for a [free trial](/free-trial/) and see how the picture performs on your own TV and connection.' },
];

/** Short reassurances shown with the plans. */
export const promises = [
  { icon: 'gift', title: 'Start with a free trial', text: 'A [free trial](/free-trial/) lets you try Facto TV on your own screen before you pay anything.' },
  { icon: 'plans', title: 'Prices without surprises', text: '[Every plan](/pricing/) states its length, its screens and its monthly cost. No contract and no hidden extras.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot fix it, the [refund policy](/refund-policy/) covers your first 5 days.' },
  { icon: 'globe', title: 'Made for three regions', text: 'Built for viewers in the USA, Canada and Europe, with channels gathered from all over the world.' },
];
