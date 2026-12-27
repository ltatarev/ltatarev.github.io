import Link from 'next/link';
import { EMAIL } from './appstore';
import styles from './legal.module.css';
import { NOOK_SITE } from './Moved';

// The table on the facts and rules pages. It scrolls in its own box on a narrow
// screen, so a long value never pushes the whole page sideways.
export function Table({ head, rows }) {
  return (
    <div className={styles.tblScroll}>
      <table className={styles.tbl}>
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.key}>
              {row.cells.map((cell, i) => (
                <td key={i}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// The chrome shared by the privacy policy, the terms and the how-to-play page. A server
// component: no client JavaScript, so a crawler reads the same HTML a person does.
//
// Props:
//   title    — the <h1>
//   updated  — the "Last updated" date, as text
//   lead     — optional paragraph under the title (a string or JSX)
//   summary  — optional body of the "short version" box (JSX)
//   sections — [{ id, title, body }], body is JSX
//   children — optional extra content after the sections
export function LegalDoc({ title, updated, lead, summary, sections = [], children }) {
  return (
    <div className={styles.legal}>
      <header className={styles.head}>
        <div className={`${styles.wrap} ${styles.headIn}`}>
          <a className={styles.mark} href={`${NOOK_SITE}/`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/mystery-nook/icon.jpg" alt="" width="36" height="36" />
            <span>Mystery Nook</span>
          </a>
          <nav className={styles.headLinks} aria-label="Mystery Nook">
            <a href={`${NOOK_SITE}/how-to-play/`}>How to play</a>
            <Link href="/mystery-nook/privacy-policy/">Privacy</Link>
            <Link href="/mystery-nook/terms-of-service/">Terms</Link>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        <div className={`${styles.wrap} ${styles.doc}`}>
          <h1>{title}</h1>
          {lead ? <p className={styles.lead}>{lead}</p> : null}
          {updated ? <p className={styles.updated}>Last updated {updated}</p> : null}

          {summary ? (
            <div className={styles.short}>
              <h2>The short version</h2>
              {summary}
            </div>
          ) : null}

          {sections.length > 4 ? (
            <nav className={styles.toc} aria-label="On this page">
              <p className={styles.tocTitle}>On this page</p>
              <ol>
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`}>{s.title}</a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          {sections.map((s) => (
            <section key={s.id} className={styles.section} aria-labelledby={s.id}>
              <h2 id={s.id}>{s.title}</h2>
              {s.body}
            </section>
          ))}

          {children}
        </div>
      </main>

      <footer className={styles.foot}>
        <div className={`${styles.wrap} ${styles.footIn}`}>
          <nav className={styles.footLinks} aria-label="Legal and support">
            <Link href="/mystery-nook/privacy-policy/">Privacy</Link>
            <Link href="/mystery-nook/terms-of-service/">Terms</Link>
            <a href={`${NOOK_SITE}/how-to-play/`}>How to play</a>
            <a href={`${NOOK_SITE}/#questions`}>Support</a>
            {/* a plain anchor, not next/link: the desktop is the other design system
                and crossing to it needs a fresh document — lib/routes.js */}
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a href="/">Back to ltatarev.github.io</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </nav>
          <small>© 2026 Lucija Tatarević</small>
        </div>
      </footer>
    </div>
  );
}
