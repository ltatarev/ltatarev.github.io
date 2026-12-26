import { appJsonLd, faqJsonLd } from './facts';
import { JsonLd } from './JsonLd';
import { Landing } from './Landing';

// The H1 on the page stays the brand line. The title and description carry the words
// people search for: cozy, logic, mystery, puzzle, Sudoku, iPhone. They also say that
// the puzzle has no numbers, because the App Store name has "Sudoku" in it.
// Kept under 60 characters, where a search result cuts a title.
const TITLE = 'Mystery Nook: Cozy Sudoku — logic mystery puzzle for iPhone';
const SOCIAL_TITLE = 'Mystery Nook — small mysteries for quiet evenings';
const DESCRIPTION =
  'A cozy logic mystery puzzle for iPhone. Place the suspects, one in each row and column, read one clue each and find the culprit. No numbers, no guesses. Free to start.';
const IMAGE = {
  url: '/mystery-nook/og.jpg',
  width: 1200,
  height: 630,
  alt: 'Mystery Nook: a cat in round glasses asleep on a pile of books under a desk lamp',
};

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/mystery-nook/' },
  openGraph: {
    type: 'website',
    siteName: 'Mystery Nook',
    url: '/mystery-nook/',
    title: SOCIAL_TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: SOCIAL_TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
};

export default function MysteryNookPage() {
  return (
    <>
      <JsonLd data={appJsonLd} />
      <JsonLd data={faqJsonLd} />
      <Landing />
    </>
  );
}
