import Link from 'next/link';
import { FACTS, RULES, UPDATED, breadcrumbJsonLd, howToJsonLd } from '../facts';
import { JsonLd } from '../JsonLd';
import { LegalDoc, Table } from '../LegalDoc';
import { MiniBoard } from '../MiniBoard';
import styles from '../legal.module.css';

// The page a search engine or an AI assistant quotes for "how to play". The first
// paragraph answers the question on its own; the rest backs it up with the real rules
// (facts.js) and the real first case (case.js).

const TITLE = 'How to play Mystery Nook: rules of the logic mystery puzzle';
const DESCRIPTION =
  'Place suspects one per row and column, one clue each. The last free square holds the missing item, and the culprit is alone in that room.';

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/mystery-nook/how-to-play/' },
  openGraph: {
    type: 'article',
    url: '/mystery-nook/how-to-play/',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/mystery-nook/og.jpg'],
  },
  // Without this the page gets the root layout's card, which is the portfolio's.
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/mystery-nook/og.jpg'],
  },
};

const LEAD =
  'In Mystery Nook you place each suspect on a board of rooms, one in every row and every column, using one clue for each suspect. When all suspects are placed, one free square is left, and it holds the missing item. The suspect who is alone in that room is the culprit.';

// The same cell treatment moviest/facts uses for a row with an optional link.
const cell = ({ value, link }) => {
  if (!link) return value;
  if (link.startsWith('/')) return <Link href={link}>{value}</Link>;
  return (
    <a href={link} target="_blank" rel="noopener noreferrer">
      {value}
    </a>
  );
};

// The app's own glossary (Settings, How to play, Clue words), in the app's words.
const CLUE_WORDS = [
  ['In a room', 'The suspect is on one of the squares inside that room.'],
  ['Not in a room', 'The suspect is on a square outside that room.'],
  [
    'Beside',
    'The square shares a side with the furniture, in the same room. A square on a diagonal or behind a wall is not beside it.',
  ],
  [
    'Sat on, sat in',
    'The suspect is on the square of a seat, such as an armchair or a bench. A suspect can use that square.',
  ],
  ['Sitting down', 'On a seat: an armchair, a bed or any furniture a suspect can sit on.'],
  ['Same row or column as someone', 'The suspect shares a row or a column with the named suspect.'],
  [
    'Row from the top, column from the left',
    'Rows are counted from the top and columns from the left. The 1st row is the one at the top.',
  ],
  ['Row with no furniture', 'No square of the row holds furniture, not even an armchair or a bed.'],
  [
    'Corner of the house',
    'Only the four corner squares of the whole board, not the corners of a room.',
  ],
  ['Corner of a room', 'A square where two walls of its room meet.'],
  ['Edge of the house', 'Any square in the outer ring of the board.'],
  [
    'Away from every wall',
    'No side of the square is a wall: the squares above, below, left and right are all in the same room.',
  ],
  ['Alone in a room', 'No other suspect is in that room. The missing item may be there.'],
  ['Shared a room with', 'In the same room as the named suspect. Other people may be in it too.'],
  ['The only one', 'Nobody else: no other suspect, and not the missing item either.'],
  [
    'Smallest room, largest room',
    'Count every square of each room, furniture included. No other room has the same size.',
  ],
  [
    'A room with',
    'Some square of the room holds that furniture. The suspect does not have to be beside it.',
  ],
  [
    'A room that shares a wall with',
    'A square of one room is side by side with a square of the other room.',
  ],
  [
    'Missing item',
    'It is never on furniture, not even in an armchair or on a bed. It is always on an empty floor square.',
  ],
];

const sections = [
  {
    id: 'rules',
    title: 'The rules',
    body: (
      <ol className={styles.rules}>
        {RULES.map((rule) => (
          <li key={rule.name}>
            <b>{rule.name}</b>
            <span>{rule.text}</span>
          </li>
        ))}
      </ol>
    ),
  },
  {
    id: 'example',
    title: 'A worked example: A Quiet Tea',
    body: (
      <>
        <p>
          The first case is a 4×4 house with a parlour, a garden, a library and a kitchen. A plant,
          a bookshelf, a piano and a table stand on four squares. There are three suspects, and each
          gives one clue.
        </p>
        <ul>
          <li>“Mabel was in the garden.”</li>
          <li>“Felix was in the kitchen.”</li>
          <li>“Agnes was in one of the four corners of the house.”</li>
        </ul>
        <ol className={styles.steps}>
          <li>
            <MiniBoard kind="clue" />
            <div>
              <h3>Ring the squares a clue allows</h3>
              <p>
                Mabel was in the garden. The garden has four squares, and the plant stands on one of
                them. So Mabel is on one of the three ringed squares.
              </p>
            </div>
          </li>
          <li>
            <MiniBoard kind="place" />
            <div>
              <h3>Place the suspects, one row and one column each</h3>
              <p>
                Start with the clue that fits one square. Three of the four corners hold furniture,
                so Agnes is in the top-left corner: row 1, column 1.
              </p>
              <p>
                Mabel must be in the garden, but not in row 1, because Agnes is there. Only row 2,
                column 3 fits.
              </p>
              <p>
                Felix must be in the kitchen, but not in rows 1 or 2, and not in columns 1 or 3.
                Only row 3, column 4 fits.
              </p>
            </div>
          </li>
          <li>
            <MiniBoard kind="reveal" />
            <div>
              <h3>Find the missing item and the culprit</h3>
              <p>
                One square is left that is outside every suspect’s row and column: row 4, column 2,
                in the parlour. The muffin was there. Agnes is the only suspect in the parlour, so
                Agnes took the muffin.
              </p>
            </div>
          </li>
        </ol>
      </>
    ),
  },
  {
    id: 'clue-words',
    title: 'What the clue words mean',
    body: (
      <dl className={styles.words}>
        {CLUE_WORDS.map(([term, text]) => (
          <div key={term}>
            <dt>{term}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    id: 'play-styles',
    title: 'Play styles',
    body: (
      <>
        <ul>
          <li>
            <b>Guided</b> crosses out rows and columns for you, shows mistakes and rings bold words.
            It also helps more on hard cases.
          </li>
          <li>
            <b>Classic</b> crosses out rows and columns and rings bold words, but shows no mistake
            marks.
          </li>
          <li>
            <b>No assists</b> marks nothing for you, and there is no Hint button.
          </li>
        </ul>
        <p>
          You can change the style at any time in Settings, or choose each assist on its own. You
          also choose which cases Next case serves: <b>Relaxed</b> serves easy and medium cases, and{' '}
          <b>Adventurous</b> serves every case. Hard cases stay open in every book.
        </p>
      </>
    ),
  },
  {
    id: 'hints',
    title: 'Hints',
    body: (
      <>
        <p>A hint has three steps. You choose how far to go.</p>
        <ol>
          <li>
            <b>Which clue next?</b> It points to the next clue to use. This step is always free.
          </li>
          <li>
            <b>Explain the step.</b> It tells you the reason for the next move.
          </li>
          <li>
            <b>Place one suspect.</b> It puts one suspect on the board for you.
          </li>
        </ol>
        <p>
          The second and third steps cost hints. In the three lessons every step is free. You get a
          hint when you solve the daily case on its day, and more when you finish a book. A library
          card gives hints each day. You can also watch a short ad for 2 hints, or buy a pack. Hints
          do not expire.
        </p>
      </>
    ),
  },
  {
    id: 'facts',
    title: 'Facts',
    body: (
      <Table
        head={['', 'Mystery Nook']}
        rows={FACTS.map((f) => ({ key: f.key, cells: [f.key, cell(f)] }))}
      />
    ),
  },
];

export default function HowToPlayPage() {
  return (
    <>
      <JsonLd data={howToJsonLd} />
      <JsonLd data={breadcrumbJsonLd('How to play', 'how-to-play/')} />
      <LegalDoc title="How to play Mystery Nook" updated={UPDATED} lead={LEAD} sections={sections}>
        <p className={styles.next}>
          <Link className={styles.button} href="/mystery-nook/#case">
            Try the first case on the landing page
          </Link>
        </p>
      </LegalDoc>
    </>
  );
}
