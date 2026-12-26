import { APP_STORE, LIVE } from './appstore';

// The product facts every Mystery Nook page states, in one place. The landing page
// FAQ, the how-to-play page, the JSON-LD and /llms.txt all read from here, so a search
// engine or an AI assistant that compares them finds the same answer each time.
//
// Add a fact only when it is true in the app that ships. Prices are not here on
// purpose (Lu, 2026-12-26): they differ by country, and the Shop shows them.

export const SITE = 'https://ltatarev.github.io';
export const PAGE_URL = `${SITE}/mystery-nook/`;

export const NAME = 'Mystery Nook';
export const STORE_NAME = 'Mystery Nook: Cozy Sudoku';
export const TAGLINE = 'Small mysteries for quiet evenings';
export const DEVELOPER = 'Lucija Tatarević';
export const GITHUB = 'https://github.com/ltatarev';

// Change both when a fact on this page changes.
export const UPDATED = '26 December 2026';
export const UPDATED_ISO = '2026-12-26';

export const SUMMARY =
  'Mystery Nook is a cozy logic mystery puzzle game for iPhone and iPad. Each case is a small board of rooms. You place the suspects, one in each row and each column, with one clue for each suspect. The last free square holds the missing item, and the suspect alone in that room is the culprit. Every case has one answer and never needs a guess. It is free to start, with one-time purchases and no subscription.';

// The rules, in order. The how-to-play page and its HowTo JSON-LD read this list.
export const RULES = [
  {
    name: 'Read one clue for each suspect',
    text: 'Each suspect gives you one clue, for example “Mabel was in the garden.” A clue can name a room, a piece of furniture, a row, a column, or another suspect.',
  },
  {
    name: 'Place one suspect in each row and each column',
    text: 'No two suspects share a row or a column. This is the Sudoku rule. A square with furniture stays empty, unless the furniture is a seat.',
  },
  {
    name: 'Find the last free square',
    text: 'A board with N rows has N − 1 suspects. When all of them are placed, one square is left that is in no suspect’s row or column. That square holds the missing item.',
  },
  {
    name: 'Name the culprit',
    text: 'The suspect who is alone in the room with the missing item took it.',
  },
];

export const FEATURES = [
  'Logic mystery cases with one answer, checked by a solver',
  'One clue for each suspect, in short plain sentences',
  'Five books with 285 cases: cozy mystery, gothic, winter, fairytale and fantasy',
  'Boards from 4×4 to 8×8, from easy to expert, and three short lessons',
  'A new daily case each day, and a book of past cases',
  'Hints that explain the reason for the next step',
  'Three play styles: Guided, Classic and No assists',
  'Paper and Ink themes, and a high-contrast board',
  'Home Screen and Lock Screen widgets',
  'A Notebook with stamps and your solved cases',
  'iCloud sync with no account',
  '12 languages',
  'Works offline',
];

// Rows for /llms.txt and the how-to-play page. `link` is optional.
export const FACTS = [
  { key: 'Product', value: NAME },
  { key: 'App Store name', value: STORE_NAME },
  {
    key: 'What it is',
    value:
      'A cozy logic mystery puzzle game: place suspects on a board of rooms, one in each row and column, and find the culprit',
  },
  { key: 'Genre', value: 'Puzzle. Logic, deduction, cozy mystery' },
  { key: 'Developer', value: DEVELOPER },
  { key: 'Platform', value: 'iPhone and iPad, iOS 17 or later' },
  { key: 'Android', value: 'No Android version' },
  {
    key: 'Status',
    value: LIVE ? 'Available on the App Store' : 'Not released yet. Coming to the App Store',
  },
  {
    key: 'Price',
    value:
      'Free to download. The daily case is always free. The first 25 cases of each free book are free, and the first 5 cases of each paid book',
  },
  {
    key: 'Purchases',
    value:
      'One-time purchases: paid books, library cards, card upgrades and hint packs. No subscription',
  },
  {
    key: 'Library cards',
    value:
      'Three cards. The Reader: no ads, every chapter of the free books open, 1 hint a day. The Bookworm: the same with 2 hints a day, and every past daily case. The Librarian: the same as the Bookworm, and every paid book that is in the Shop on the day you buy the card',
  },
  {
    key: 'Ads',
    value:
      'Only when the player asks: for free hints, or to open the next chapter of a free book after its first 25 cases. No ad interrupts a case. A library card removes all ads',
  },
  { key: 'Numbers', value: 'None. The puzzle uses suspects, rooms and furniture' },
  { key: 'Guessing', value: 'Never needed. Every case has one answer that logic can reach' },
  { key: 'Offline', value: 'Yes. The cases are in the app' },
  {
    key: 'Cases',
    value:
      '285 cases in five books, on boards from 4×4 to 8×8, from easy to expert. Three short lessons teach the rules',
  },
  {
    key: 'Books',
    value:
      'Free books: The Missing Muffin (cozy mystery, 65 cases), Hollow Manor (gothic, 65 cases), The Frost Fair (winter, 55 cases). Paid books: Once Upon a Clue (fairytale, 60 cases), Books & Beasts (fantasy, 40 cases)',
  },
  {
    key: 'Daily case',
    value:
      'One new case each day, free, the same for every player. Past cases: a day that you solved or started stays open, and a Bookworm or Librarian card opens every past day',
  },
  {
    key: 'Hints',
    value:
      'Three steps: which clue next (always free), explain the step, place one suspect. Hints come from the daily case, a finished book, a library card, a short ad or a hint pack. They do not expire',
  },
  {
    key: 'Play styles',
    value: 'Guided, Classic and No assists. Each assist also has its own switch in Settings',
  },
  { key: 'Widgets', value: 'Home Screen and Lock Screen widgets' },
  { key: 'Account', value: 'None. Progress is saved on the device and in the player’s own iCloud' },
  {
    key: 'Languages',
    value:
      '12: English, Chinese (Traditional), Croatian, Dutch, French, German, Italian, Japanese, Korean, Polish, Portuguese (Brazil) and Spanish. The language can be changed in Settings',
  },
  {
    key: 'How to play',
    value: 'The rules, with a worked example',
    link: '/mystery-nook/how-to-play/',
  },
  ...(LIVE ? [{ key: 'Download', value: 'App Store', link: APP_STORE }] : []),
];

// The FAQ on the landing page and its FAQPage JSON-LD. Answers are plain strings so
// the visible text and the structured data are the same words.
export const FAQ = [
  {
    q: 'What is Mystery Nook?',
    a: 'Mystery Nook is a cozy logic mystery puzzle game for iPhone and iPad. Each case is a small board of rooms. You place the suspects with one clue each, find the missing item, and name the culprit.',
  },
  {
    q: 'Is this Sudoku?',
    a: 'It uses the Sudoku rule of one in each row and each column. But you place suspects in rooms, not numbers in boxes, and each case ends with a culprit.',
  },
  {
    q: 'How do you play?',
    a: 'Read one clue for each suspect. Place one suspect in each row and each column. The last free square holds the missing item, and the suspect alone in that room took it.',
  },
  {
    q: 'Do I ever need to guess?',
    a: 'No. A solver checks every case before it goes in a book. Each case has one answer, and logic alone reaches it.',
  },
  {
    q: 'Is Mystery Nook free?',
    a: 'It is free to download. The daily case is always free. The Missing Muffin, Hollow Manor and The Frost Fair are free books: the first 25 cases of each are open, and after that a short ad opens each chapter. Once Upon a Clue and Books & Beasts are paid books, each with 5 free cases. Every purchase is a one-time purchase. There is no subscription.',
  },
  {
    q: 'Will ads interrupt me?',
    a: 'No. An ad plays only after you ask for it and confirm: for free hints, or to open the next chapter of a free book. No ad plays during a case. If you buy a library card, the app shows no ads.',
  },
  {
    q: 'What does a library card give?',
    a: 'A library card is a one-time purchase, and there are three. The Reader removes all ads, opens every chapter of the free books and gives 1 hint a day. The Bookworm does the same with 2 hints a day, and opens every past daily case. The Librarian does all of that and includes every paid book that is in the Shop on the day you buy it. Books that come out later are sold on their own.',
  },
  {
    q: 'Can I play the daily cases I missed?',
    a: 'Yes, in Past cases. A day that you solved or started stays open to you. A Bookworm or Librarian card opens every past day. A past day that you solve later counts as a solved case, but not for your streak.',
  },
  {
    q: 'Is my progress saved on all my devices?',
    a: 'Yes, if iCloud is on. The app saves your progress in your own iCloud account, so it is on your iPhone and your iPad. There is no account to make and no sign-in.',
  },
  {
    q: 'Which languages does it have?',
    a: 'Twelve: English, Chinese (Traditional), Croatian, Dutch, French, German, Italian, Japanese, Korean, Polish, Portuguese (Brazil) and Spanish. You can choose the language in Settings.',
  },
  {
    q: 'Do I need the internet to play?',
    a: 'No. The cases are in the app. You need a connection only for a purchase or for an ad.',
  },
  {
    q: 'Which devices does it run on?',
    a: 'iPhone and iPad, with iOS 17 or later. There is no Android version.',
  },
];

const author = { '@type': 'Person', name: DEVELOPER, url: SITE, sameAs: [GITHUB] };

export const appJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['MobileApplication', 'VideoGame'],
  '@id': `${PAGE_URL}#app`,
  name: NAME,
  alternateName: STORE_NAME,
  description: SUMMARY,
  url: PAGE_URL,
  image: `${PAGE_URL}og.jpg`,
  applicationCategory: 'GameApplication',
  applicationSubCategory: 'Puzzle',
  genre: ['Puzzle', 'Logic', 'Mystery'],
  gamePlatform: 'iOS',
  operatingSystem: 'iOS 17.0 or later',
  inLanguage: 'en',
  ...(LIVE ? { installUrl: APP_STORE, downloadUrl: APP_STORE, sameAs: [APP_STORE] } : {}),
  // The download price. Books are optional one-time purchases on top.
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    availability: LIVE ? 'https://schema.org/InStock' : 'https://schema.org/PreOrder',
  },
  featureList: FEATURES,
  author,
  publisher: author,
  dateModified: UPDATED_ISO,
};

export const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

export const howToJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'How to play Mystery Nook',
  description:
    'The rules of a Mystery Nook case: place the suspects, find the missing item, name the culprit.',
  step: RULES.map((rule, i) => ({
    '@type': 'HowToStep',
    position: i + 1,
    name: rule.name,
    text: rule.text,
  })),
};

// The trail a search result shows under the page title: Mystery Nook > the page.
export function breadcrumbJsonLd(name, path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: NAME, item: PAGE_URL },
      { '@type': 'ListItem', position: 2, name, item: `${PAGE_URL}${path}` },
    ],
  };
}
