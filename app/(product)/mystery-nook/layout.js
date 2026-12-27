import { Newsreader, Schibsted_Grotesk } from 'next/font/google';
import { SMART_BANNER } from './appstore';
import './mystery-nook.css';
import styles from './shell.module.css';

// Both faces are on Google Fonts, so they come through next/font and are self-hosted.
// Newsreader is a variable font with an optical-size axis: the same file gives the
// display cut at large sizes and the text cut at small ones, which is why the page
// does not load two Newsreader files. A nested layout can't put a class on <html>, so
// the variables go on a wrapper here and shell.module.css turns them into --display,
// --serif and --sans on the same element. See the note at the top of mystery-nook.css.
const newsreader = Newsreader({
  subsets: ['latin'],
  axes: ['opsz'],
  style: ['normal'],
  variable: '--font-newsreader',
  display: 'swap',
});

const schibsted = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-schibsted',
  display: 'swap',
});

// Pinned to this segment rather than the (product) group so the night palette never
// shares a document with another product's. See app/(product)/layout.js. The colour
// is the night of the nook picture, so the browser bar blends into the hero.
export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#291C2E',
};

// The Smart App Banner iOS Safari draws above every Mystery Nook page. Empty until the
// app is live, so before launch the page sets no banner at all.
//
// `keywords: null` drops the list the root layout sets, which is about the portfolio
// (the developer's name, React Native) and not about this game.
export const metadata = {
  keywords: null,
  ...(SMART_BANNER ? { other: { 'apple-itunes-app': SMART_BANNER } } : {}),
};

export default function MysteryNookLayout({ children }) {
  return (
    <div className={`${newsreader.variable} ${schibsted.variable} ${styles.root}`}>{children}</div>
  );
}
