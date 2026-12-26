import Link from 'next/link';
import { APP_STORE, EMAIL, LIVE, NOTIFY } from './appstore';
import { PlayableCase } from './Board';
import { FAQ } from './facts';
import { LookSwitch } from './LookSwitch';
import { MiniBoard } from './MiniBoard';
import styles from './landing.module.css';

// Server component: everything here is plain HTML in the static page. The two pieces
// that need script are the playable case (Board.js) and the look switch.

// Before launch the page asks for an email; after launch it shows the App Store badge.
// One place, used in the hero and in the price band.
function Cta() {
  if (LIVE) {
    return (
      <div className={styles.cta}>
        <a className={styles.badge} href={APP_STORE} target="_blank" rel="noopener noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/mystery-nook/app-store-badge.svg"
            alt="Download on the App Store"
            height="52"
          />
        </a>
        <span className={styles.ctaNote}>For iPhone and iPad. Free to start.</span>
      </div>
    );
  }
  return (
    <div className={styles.cta}>
      <a className={styles.btn} href={NOTIFY}>
        Tell me when it opens
      </a>
      <span className={styles.ctaNote}>Coming to iPhone and iPad. Or write to {EMAIL}</span>
    </div>
  );
}

const CAST = [
  {
    id: 'mabel',
    name: 'Mabel',
    role: 'Bookshop owner',
    alt: 'Mabel, a cat in round glasses and a red scarf',
  },
  {
    id: 'felix',
    name: 'Felix',
    role: 'Antiques dealer',
    alt: 'Felix, a fox in a waistcoat and bow tie',
  },
  {
    id: 'agnes',
    name: 'Agnes',
    role: 'Librarian',
    alt: 'Agnes, an owl with a monocle and a green cardigan',
  },
  { id: 'otis', name: 'Otis', role: 'Gardener', alt: 'Otis, a frog in a straw hat' },
  { id: 'barnaby', name: 'Barnaby', role: 'Baker', alt: "Barnaby, a bear in a baker's hat" },
];

// The shelf, left to right, as the app's library has it (src/modules/library/shelf.ts).
// The Frost Fair is the seasonal book, so its stamp is the season and not a number.
// It borrows the owl until its own portrait is painted, as it does in the app.
const BOOKS = [
  {
    id: 'cozy',
    vol: 'Vol. I',
    title: 'The Missing Muffin',
    sub: 'A village casebook',
    art: 'bear',
    cloth: styles.clothTerracotta,
  },
  {
    id: 'gothic',
    vol: 'Vol. II',
    title: 'Hollow Manor',
    sub: 'Candlelit nights',
    art: 'owl',
    cloth: styles.clothPlum,
  },
  {
    id: 'fairytale',
    vol: 'Vol. III',
    title: 'Once Upon a Clue',
    sub: 'Tales retold',
    art: 'frog',
    cloth: styles.clothMoss,
  },
  {
    id: 'winter',
    vol: 'Winter',
    title: 'The Frost Fair',
    sub: 'A winter casebook',
    art: 'owl',
    cloth: styles.clothSlate,
  },
  {
    id: 'fantasy',
    vol: 'Vol. V',
    title: 'Books & Beasts',
    sub: 'A library by night',
    art: 'dragon',
    cloth: styles.clothTerracotta,
  },
];

// Five books do not fit one board on a phone. The rows are one shelf on a wide screen
// (the row is `display: contents` there) and two boards on a narrow one.
const SHELF_ROWS = [BOOKS.slice(0, 3), BOOKS.slice(3)];

function Mark({ eager = false }) {
  return (
    <a className={styles.mark} href="#top">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/mystery-nook/icon.jpg"
        alt=""
        width="36"
        height="36"
        {...(eager ? {} : { loading: 'lazy', decoding: 'async' })}
      />
      <span>Mystery Nook</span>
    </a>
  );
}

export function Landing() {
  return (
    <>
      <a className={styles.skip} href="#case">
        Skip to the case
      </a>

      <header className={styles.hero} id="top">
        <div
          className={styles.heroArt}
          role="img"
          aria-label="A cat in round glasses sleeps on a pile of books under a desk lamp. A cup of tea and a scone are on the table."
        />
        <div className={`${styles.wrap} ${styles.heroIn}`}>
          <nav className={styles.nav} aria-label="Sections">
            <Mark eager />
            <div className={styles.navLinks}>
              <a href="#how">How it works</a>
              <a href="#books">Books</a>
              <a href="#fair">Fair play</a>
              <a href="#price">Price</a>
              <Link href="/mystery-nook/how-to-play/">How to play</Link>
            </div>
          </nav>

          <div className={styles.heroCopy}>
            <h1 className={styles.heroTitle}>Small mysteries for quiet evenings.</h1>
            <p className={styles.lede}>
              A logic puzzle with a story in it. Put each suspect on the board, read one clue each,
              and find who did it. No numbers. No guesses.
            </p>
            <Cta />
            <p className={styles.heroNote}>
              psst. the muffin didn’t vanish on its own.{' '}
              <a href="#case">Solve the first case here.</a>
            </p>
          </div>
        </div>
      </header>

      <main>
        {/* ============ THE PLAYABLE CASE ============ */}
        <section className={styles.caseZone} id="case" aria-labelledby="case-title">
          <div className={styles.wrap}>
            <div className={styles.sheet}>
              <div className={styles.sheetHead}>
                <h2 id="case-title">A Quiet Tea</h2>
                <p className={styles.sheetMeta}>The Missing Muffin, case 1</p>
              </div>
              <p className={styles.sheetIntro}>
                Tea is at four, but the muffin has gone. Mabel, Felix and Agnes were all in the
                house.
              </p>
              <PlayableCase />
            </div>
          </div>
        </section>

        {/* ============ HOW A CASE WORKS ============ */}
        <section className={styles.band} id="how" aria-labelledby="how-title">
          <div className={styles.wrap}>
            <h2 id="how-title" className={styles.hBig}>
              Three moves solve every case.
            </h2>
            <ol className={styles.steps}>
              <li>
                <MiniBoard kind="clue" className={styles.stepMini} />
                <h3>
                  <span className={styles.stepN}>1</span>Read one clue
                </h3>
                <p>
                  Each suspect gives you one clue. Tap a bold word and the board rings the squares
                  it means.
                </p>
              </li>
              <li>
                <MiniBoard kind="place" className={styles.stepMini} />
                <h3>
                  <span className={styles.stepN}>2</span>Place the suspects
                </h3>
                <p>
                  One in each row and each column, the same as Sudoku. Rooms and furniture do the
                  rest.
                </p>
              </li>
              <li>
                <MiniBoard kind="reveal" className={styles.stepMini} />
                <h3>
                  <span className={styles.stepN}>3</span>Name the culprit
                </h3>
                <p>
                  The last free square holds the missing item. The suspect alone in that room took
                  it.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* ============ BOOKS ============ */}
        <section
          className={`${styles.band} ${styles.shelfBand}`}
          id="books"
          aria-labelledby="books-title"
        >
          <div className={`${styles.wrap} ${styles.shelfGrid}`}>
            <div className={styles.shelfCopy}>
              <h2 id="books-title" className={styles.hBig}>
                Each genre is a book. Each case is a short chapter.
              </h2>
              <p>
                Start in the village with a missing muffin. Go down the cellar stairs of Hollow
                Manor on a stormy night. Walk the Frost Fair with gingerbread and cocoa. Read the
                old tales again, with a plain clue under each rhyme. Then sit in a library that
                opens at midnight.
              </p>
              <p>
                Five books hold 285 cases. A case takes a few minutes. A daily case waits for you
                each morning, and the ones you missed are kept in Past cases.
              </p>
            </div>

            <div className={styles.shelf} role="list">
              {SHELF_ROWS.map((row) => (
                <div key={row[0].id} className={styles.shelfRow} role="presentation">
                  {row.map((b) => (
                    <article key={b.id} className={`${styles.book} ${b.cloth}`} role="listitem">
                      <span className={styles.bookVol}>{b.vol}</span>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/mystery-nook/cover-${b.art}.jpg`}
                        alt=""
                        width="120"
                        height="120"
                        loading="lazy"
                        decoding="async"
                      />
                      <h3>{b.title}</h3>
                      <p>{b.sub}</p>
                    </article>
                  ))}
                  <div className={styles.shelfBoard} aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>

          <div className={`${styles.wrap} ${styles.cast}`}>
            <h3 className={styles.castTitle}>The regulars. One of them did it.</h3>
            <ul className={styles.castRow}>
              {CAST.map((p) => (
                <li key={p.id}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/mystery-nook/${p.id}.jpg`}
                    alt={p.alt}
                    width="96"
                    height="96"
                    loading="lazy"
                    decoding="async"
                  />
                  <b>{p.name}</b>
                  <span>{p.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ FAIR PLAY ============ */}
        <section className={styles.night} id="fair" aria-labelledby="fair-title">
          <div className={`${styles.wrap} ${styles.fairGrid}`}>
            <div>
              <h2 id="fair-title" className={styles.hHuge}>
                Every case has one answer. You never need to guess.
              </h2>
              <p className={styles.nightLede}>
                A solver checks each case before it goes in a book. If logic cannot reach the
                answer, the case does not ship.
              </p>
            </div>
            <div className={styles.ladder} aria-label="The hint steps">
              <h3>When you are stuck, a hint gives the reason.</h3>
              <ol>
                <li>
                  <b>Which clue next?</b>
                  <span>Points you to the clue to read. Always free.</span>
                </li>
                <li>
                  <b>Explain the step</b>
                  <span>
                    “Felix stood beside the bookshelf. Only one of those squares is still free.”
                  </span>
                </li>
                <li>
                  <b>Place one suspect</b>
                  <span>Puts one suspect on the board, when you only want to move on.</span>
                </li>
              </ol>
            </div>
          </div>
        </section>

        {/* ============ YOUR WAY ============ */}
        <section className={`${styles.band} ${styles.way}`} id="way" aria-labelledby="way-title">
          <div className={`${styles.wrap} ${styles.wayGrid}`}>
            <LookSwitch>
              <MiniBoard kind="place" large />
            </LookSwitch>
            <div className={styles.wayCopy}>
              <h2 id="way-title" className={styles.hBig}>
                Play it the way your eyes and your evening want.
              </h2>
              <dl className={styles.styleList}>
                <div>
                  <dt>Guided</dt>
                  <dd>
                    Crosses out rows and columns for you, shows mistakes and rings bold words. It
                    also helps more on hard cases.
                  </dd>
                </div>
                <div>
                  <dt>Classic</dt>
                  <dd>Crosses out rows and columns and rings bold words. No mistake marks.</dd>
                </div>
                <div>
                  <dt>No assists</dt>
                  <dd>Nothing is marked for you, and there is no Hint button.</dd>
                </div>
              </dl>
              <p>
                Large text, a clean board with initials, and a timer that is off until you ask for
                it. Widgets for your Home Screen and Lock Screen. In English and 11 more languages.
              </p>
            </div>
          </div>
        </section>

        {/* ============ PRICE ============ */}
        <section
          className={`${styles.band} ${styles.price}`}
          id="price"
          aria-labelledby="price-title"
        >
          <div className={`${styles.wrap} ${styles.priceIn}`}>
            <h2 id="price-title" className={styles.hHuge}>
              Free to start. Pay one time if you want more.
            </h2>
            <ul className={styles.priceFacts}>
              <li>The daily case is free forever. So are the first 25 cases of each free book.</li>
              <li>
                After that, a short ad opens the next chapter. Paid books and library cards are
                one-time purchases. There is no subscription.
              </li>
              <li>An ad plays only when you ask for one. No ad interrupts a case.</li>
              <li>A library card removes every ad and gives you hints each day.</li>
            </ul>
            <Cta />
          </div>
        </section>

        {/* ============ QUESTIONS ============ */}
        <section
          className={`${styles.band} ${styles.questions}`}
          id="questions"
          aria-labelledby="q-title"
        >
          <div className={`${styles.wrap} ${styles.qGrid}`}>
            <h2 id="q-title" className={styles.hBig}>
              Questions
            </h2>
            <div className={styles.qs}>
              {FAQ.map(({ q, a }, i) => (
                <details key={q} open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.foot}>
        <div className={`${styles.wrap} ${styles.footIn}`}>
          <Mark />
          <nav className={styles.footLinks} aria-label="Legal and support">
            <a href="#questions">Support</a>
            <Link href="/mystery-nook/how-to-play/">How to play</Link>
            <Link href="/mystery-nook/privacy-policy/">Privacy</Link>
            <Link href="/mystery-nook/terms-of-service/">Terms</Link>
            {/* a plain anchor, not next/link: the desktop is the other design system
                and crossing to it needs a fresh document — lib/routes.js */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/">Back to ltatarev.github.io</a>
          </nav>
          <small>© 2026 Lucija Tatarević</small>
        </div>
      </footer>
    </>
  );
}
